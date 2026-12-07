"use client";

import { useEffect, useState, useCallback } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import ProjectCard3D from "@/components/ProjectCard3D";

interface GitHubUser {
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
}

const LANG_COLORS: Record<string, string> = {
  JavaScript: "#A1A1AA",
  TypeScript: "#8CA7C4",
  Python: "#34D399",
  Java: "#E07850",
  HTML: "#6B6B76",
  CSS: "#5E5E66",
  Shell: "#34D399",
};

const CACHE_KEY_USER = "gh-user-v1";
const CACHE_KEY_REPOS = "gh-repos-v1";
const CACHE_TTL = 10 * 60 * 1000; // 10 min freshness window

const FALLBACK_USER: GitHubUser = {
  public_repos: 19,
  followers: 7,
  following: 5,
  html_url: "https://github.com/amrit-verse",
};

const FALLBACK_REPOS: GitHubRepo[] = [
  {
    name: "CashFlowAI",
    description:
      "Next-Generation Personal Finance Intelligence, Expense Forecasting & Explainable AI Advisory (Next.js 15, FastAPI, Recharts, Framer Motion)",
    html_url: "https://github.com/amrit-verse/CashFlowAI",
    language: "Python",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    name: "amrit-verse",
    description:
      "My GitHub profile repository showcasing my journey, projects, achievements, and passion for technology.",
    html_url: "https://github.com/amrit-verse/amrit-verse",
    language: "Python",
    stargazers_count: 1,
    forks_count: 0,
  },
  {
    name: "ReleaseTrace",
    description: null,
    html_url: "https://github.com/amrit-verse/ReleaseTrace",
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    name: "amritesh-portfolio",
    description:
      "My personal portfolio website featuring projects, technical skills, certifications, and professional experience.",
    html_url: "https://github.com/amrit-verse/amritesh-portfolio",
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    name: "The_Attendence_Predictor",
    description:
      "A simple attendance prediction project built to estimate likely attendance patterns using past data and user input, helping teams or institutions plan better and stay prepared.",
    html_url: "https://github.com/amrit-verse/The_Attendence_Predictor",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    name: "Campus-os",
    description:
      "Campus OS is a lightweight campus platform built to keep student and admin work in one place — from notices and schedules to day-to-day campus tasks. Simple, practical, and made for smoother everyday campus operations.",
    html_url: "https://github.com/amrit-verse/Campus-os",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
  },
];

interface CachedEntry<T> {
  data: T;
  ts: number;
}

function readCache<T>(key: string): CachedEntry<T> | null {
  try {
    if (typeof window === "undefined") return null;
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedEntry<T>;
    if (!parsed || parsed.data === undefined) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(key: string, data: unknown) {
  try {
    if (typeof window === "undefined") return;
    localStorage.setItem(key, JSON.stringify({ data, ts: Date.now() }));
  } catch {
    // fail silently if storage quota exceeded or disabled
  }
}

function calculateTopLanguage(repoList: GitHubRepo[]): string {
  const counts: Record<string, number> = {};
  for (const r of repoList) {
    if (r.language) counts[r.language] = (counts[r.language] || 0) + 1;
  }
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  return sorted[0]?.[0] ?? "—";
}

type SyncStatus = "live" | "offline" | "paused";

export default function GitHubActivity() {
  // Server-safe defaults; localStorage cache & navigator.onLine are read after hydration.
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("live");
  const [topLang, setTopLang] = useState<string>("—");
  const [syncToast, setSyncToast] = useState(false);

  const applyData = useCallback((u: GitHubUser, r: GitHubRepo[]) => {
    setUser(u);
    setRepos(r);
    setTopLang(calculateTopLanguage(r));
  }, []);

  const syncFromGitHub = useCallback(
    async (showToast = false): Promise<boolean> => {
      if (typeof navigator !== "undefined" && !navigator.onLine) {
        setSyncStatus("offline");
        return false;
      }

      setIsRefreshing(true);
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch("https://api.github.com/users/amrit-verse", { cache: "no-store" }),
          fetch("https://api.github.com/users/amrit-verse/repos?sort=updated&per_page=6", {
            cache: "no-store",
          }),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error("GitHub API unavailable");
        }

        const userData: GitHubUser = await userRes.json();
        const reposData: GitHubRepo[] = await reposRes.json();

        applyData(userData, reposData);
        writeCache(CACHE_KEY_USER, userData);
        writeCache(CACHE_KEY_REPOS, reposData);
        setSyncStatus("live");

        if (showToast) {
          setSyncToast(true);
          setTimeout(() => setSyncToast(false), 2500);
        }
        return true;
      } catch {
        const online = typeof navigator === "undefined" ? true : navigator.onLine;
        setSyncStatus(online ? "paused" : "offline");
        return false;
      } finally {
        setIsRefreshing(false);
      }
    },
    [applyData]
  );

  useEffect(() => {
    let isMounted = true;

    async function initGitHub() {
      const cachedUser = readCache<GitHubUser>(CACHE_KEY_USER);
      const cachedRepos = readCache<GitHubRepo[]>(CACHE_KEY_REPOS);
      const hasCached = Boolean(cachedUser && cachedRepos && cachedRepos.data.length > 0);
      const isFresh =
        hasCached &&
        Date.now() - Math.min(cachedUser!.ts, cachedRepos!.ts) < CACHE_TTL;

      if (hasCached) {
        applyData(cachedUser!.data, cachedRepos!.data);
        if (isMounted) setLoading(false);
      }

      const online = typeof navigator === "undefined" ? true : navigator.onLine;
      if (!online) {
        if (!hasCached) {
          applyData(FALLBACK_USER, FALLBACK_REPOS);
        }
        if (isMounted) {
          setSyncStatus("offline");
          setLoading(false);
        }
        return;
      }

      if (isFresh) {
        if (isMounted) setSyncStatus("live");
        return;
      }

      const ok = await syncFromGitHub(false);
      if (!ok && isMounted && !hasCached) {
        applyData(FALLBACK_USER, FALLBACK_REPOS);
      }
      if (isMounted) setLoading(false);
    }

    initGitHub();

    const handleOffline = () => {
      setSyncStatus("offline");
      setUser((prev) => {
        if (prev) return prev;
        const cachedUser = readCache<GitHubUser>(CACHE_KEY_USER);
        return cachedUser?.data ?? FALLBACK_USER;
      });
      setRepos((prev) => {
        if (prev.length > 0) return prev;
        const cachedRepos = readCache<GitHubRepo[]>(CACHE_KEY_REPOS);
        const nextRepos = cachedRepos?.data ?? FALLBACK_REPOS;
        setTopLang(calculateTopLanguage(nextRepos));
        return nextRepos;
      });
      setLoading(false);
    };

    const handleOnline = () => {
      syncFromGitHub(false);
    };

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    return () => {
      isMounted = false;
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, [applyData, syncFromGitHub]);

  const handleManualSync = useCallback(() => {
    syncFromGitHub(true);
  }, [syncFromGitHub]);

  return (
    <section id="github" className="py-14 sm:py-16 md:py-24 px-4 sm:px-8 md:px-12 max-w-[1520px] mx-auto" aria-labelledby="github-title">
      <div>
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-text-secondary mb-3">
                <span className="text-accent-copper font-semibold">04B</span> {"//"} Live Stats
              </span>
              <h2 id="github-title" className="font-display text-3xl md:text-4xl font-medium tracking-tight text-text-primary mb-2">
                GitHub Activity
              </h2>
              <p className="text-text-secondary text-sm max-w-2xl leading-relaxed">
                {syncStatus === "live" ? (
                  <>
                    Live feed connected to{" "}
                    <a href="https://github.com/amrit-verse" target="_blank" rel="noopener noreferrer" className="text-text-primary hover:text-accent-glacier hover:underline font-mono">@amrit-verse</a>.
                  </>
                ) : syncStatus === "offline" ? (
                  <>
                    Offline mode — showing last saved snapshot for{" "}
                    <a href="https://github.com/amrit-verse" target="_blank" rel="noopener noreferrer" className="text-text-primary hover:text-accent-glacier hover:underline font-mono">@amrit-verse</a>.
                  </>
                ) : (
                  <>
                    Live sync paused — showing cached snapshot for{" "}
                    <a href="https://github.com/amrit-verse" target="_blank" rel="noopener noreferrer" className="text-text-primary hover:text-accent-glacier hover:underline font-mono">@amrit-verse</a>.
                  </>
                )}
              </p>
            </div>

            {/* Auto-Updating Live Badge & Manual Refresh Button */}
            <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
              {syncStatus === "live" ? (
                <span
                  data-testid="github-sync-badge"
                  data-sync-status="live"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-bg-glass-card backdrop-blur-md border border-accent-emerald/35 text-[0.6875rem] font-mono text-accent-emerald"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald animate-pulse-dot" />
                  Live Sync
                </span>
              ) : (
                <span
                  data-testid="github-sync-badge"
                  data-sync-status={syncStatus}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-bg-glass-card backdrop-blur-md border border-border-subtle text-[0.6875rem] font-mono text-text-tertiary"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-text-tertiary/70" />
                  {syncStatus === "offline" ? "Offline · Cached" : "Sync Paused · Cached"}
                </span>
              )}
              <button
                type="button"
                onClick={handleManualSync}
                disabled={isRefreshing || syncStatus === "offline"}
                title={syncStatus === "offline" ? "Reconnect to refresh live GitHub data" : "Refresh latest GitHub repositories"}
                className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono rounded-lg bg-bg-secondary border border-border-subtle hover:border-accent-bronze text-text-primary transition-all disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed shadow-sm"
                aria-label="Refresh latest GitHub repositories"
              >
                <svg
                  className={`w-3.5 h-3.5 text-accent-bronze ${isRefreshing ? "animate-spin" : ""}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
                </svg>
                <span>{isRefreshing ? "Syncing..." : syncStatus === "offline" ? "Offline" : "Sync Now"}</span>
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Loading Skeleton */}
        {loading && (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="glass-card p-5 animate-pulse border border-border-subtle bg-bg-card rounded-2xl">
                  <div className="h-8 w-16 bg-bg-secondary rounded mb-2" />
                  <div className="h-4 w-24 bg-bg-secondary rounded" />
                </div>
              ))}
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="glass-card p-5 animate-pulse border border-border-subtle bg-bg-card rounded-2xl">
                  <div className="h-5 w-32 bg-bg-secondary rounded mb-3" />
                  <div className="h-4 w-full bg-bg-secondary rounded" />
                  <div className="h-4 w-2/3 bg-bg-secondary rounded mt-2" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Loaded / Cached State (always renders previous/cached or fallback snapshot) */}
        {!loading && user && (
          <>
            <ScrollReveal>
              <div className="grid grid-cols-1 min-[480px]:grid-cols-3 gap-3 sm:gap-4 mb-8">
                {[
                  {
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-accent-bronze" aria-hidden="true">
                        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                      </svg>
                    ),
                    value: user.public_repos,
                    label: "Public Repositories",
                  },
                  {
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-accent-bronze" aria-hidden="true">
                        <polyline points="16 18 22 12 16 6" />
                        <polyline points="8 6 2 12 8 18" />
                      </svg>
                    ),
                    value: topLang,
                    label: "Primary Language",
                  },
                  {
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-accent-bronze" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="2" y1="12" x2="22" y2="12" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                    ),
                    value: (() => {
                      const langs = new Set(repos.map((r) => r.language).filter(Boolean));
                      return langs.size;
                    })(),
                    label: "Distinct Languages",
                  },
                ].map((stat) => (
                  <ProjectCard3D key={stat.label} intensity={3}>
                  <div className="corner-hud glass-card p-4 sm:p-5 text-center transition-all rounded-xl">
                    <div className="w-10 h-10 mx-auto mb-2.5 rounded-lg border border-border-subtle bg-bg-secondary/80 flex items-center justify-center text-accent-bronze">{stat.icon}</div>
                    <div className="text-xl sm:text-2xl font-bold font-display text-text-primary tracking-tight">{stat.value}</div>
                    <div className="text-xs font-mono text-text-secondary mt-1 uppercase tracking-wider">{stat.label}</div>
                  </div>
                  </ProjectCard3D>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {repos.map((repo) => (
                  <ProjectCard3D key={repo.name} intensity={3}>
                  <a
                    key={repo.name}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="corner-hud glass-card p-5 block group transition-colors rounded-xl"
                  >
                    <div className="flex items-start justify-between mb-2 min-w-0">
                      <h4 className="text-sm sm:text-base font-semibold font-display text-text-primary group-hover:text-accent-bronze transition-colors truncate pr-2 flex-1 min-w-0">
                        {repo.name}
                      </h4>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-text-tertiary group-hover:text-accent-bronze transition-colors shrink-0" aria-hidden="true">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </div>
                    <p className="text-xs sm:text-sm text-text-secondary line-clamp-2 mb-3 min-h-[2.5rem] leading-relaxed">
                      {repo.description || "Personal repository / open-source utility."}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-text-secondary font-mono">
                      {repo.language && (
                        <span className="flex items-center gap-1.5">
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: LANG_COLORS[repo.language] || "#71717A" }}
                            aria-hidden="true"
                          />
                          {repo.language}
                        </span>
                      )}
                      {repo.stargazers_count > 0 && (
                        <span className="flex items-center gap-1 text-accent-bronze">
                          <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-accent-bronze" aria-hidden="true">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                          </svg>
                          {repo.stargazers_count}
                        </span>
                      )}
                      {repo.forks_count > 0 && (
                        <span className="flex items-center gap-1">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 text-text-secondary" aria-hidden="true">
                            <circle cx="12" cy="18" r="3" />
                            <circle cx="6" cy="6" r="3" />
                            <circle cx="18" cy="6" r="3" />
                            <path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9" />
                            <line x1="12" y1="12" x2="12" y2="15" />
                          </svg>
                          {repo.forks_count}
                        </span>
                      )}
                    </div>
                  </a>
                  </ProjectCard3D>
                ))}
              </div>
            </ScrollReveal>
          </>
        )}
      </div>

      {/* Sync Toast Feedback */}
      <div
        className={`toast ${syncToast ? "toast-visible" : ""}`}
        role="status"
        aria-live="polite"
      >
        <span className="w-2 h-2 rounded-full bg-accent-bronze" />
        <span>Live repository data synchronized with GitHub!</span>
      </div>
    </section>
  );
}
