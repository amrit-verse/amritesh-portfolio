"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { SITE_CONFIG } from "@/lib/config";
import { useExperience } from "@/components/ExperienceContext";
import Magnetic from "@/components/Magnetic";

const NAV_LINKS = [
  { id: "projects", label: "Work" },
  { id: "about", label: "About" },
  { id: "skills", label: "Stack" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useExperience();
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolledPastHero(y > 420);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = ["hero", "about", "projects", "skills", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(id === "hero" ? "/" : `/#${id}`);
    }
  };

  const isOnHomeHero = pathname === "/" && !scrolledPastHero;
  const pillSurface = isOnHomeHero
    ? "bg-white/[0.08] text-[#F4F1EA] border-white/15"
    : "bg-bg-glass text-text-primary border-border-subtle/80 shadow-sm";

  return (
    <>
      {/* ── Top Scroll Progress Hairline ── */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 h-[2px] z-50 bg-gradient-to-r from-[#C5A46D] to-[#E6CA9A] transition-[width] duration-75 pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* ── Top Bar (Dennis-style "© Code by Amrit" + Minimal Links) ── */}
      <nav
        aria-label="Primary navigation"
        className="fixed top-0 left-0 right-0 z-40 px-6 md:px-10 py-6 flex items-center justify-between pointer-events-none"
      >
        {/* Left: © Code by Amrit */}
        <Magnetic strength={0.25} className="pointer-events-auto">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("hero");
            }}
            className={`credit-swap inline-flex items-center gap-1.5 text-sm font-medium tracking-tight px-3.5 py-2 rounded-full backdrop-blur-xl border hover:border-[#C5A46D]/60 transition-colors ${pillSurface}`}
          >
            <span className="credit-copyright inline-block font-mono text-xs text-[#C5A46D]">
              ©
            </span>
            <span className="relative overflow-hidden inline-flex w-[102px] h-5 items-center">
              <span className="credit-text-track inline-flex items-center whitespace-nowrap gap-6">
                <span>Code by Amrit</span>
                <span className="opacity-70">Amritesh Mishra</span>
              </span>
            </span>
          </a>
        </Magnetic>

        {/* Right: Clean Desktop Links + Controls */}
        <div className="pointer-events-auto flex items-center gap-2 md:gap-4">
          <div
            className={`hidden md:flex items-center gap-1 px-2 py-1 rounded-full backdrop-blur-xl border transition-colors ${pillSurface}`}
          >
            {NAV_LINKS.map((item) => (
              <Magnetic key={item.id} strength={0.2}>
                <button
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`relative px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors cursor-pointer ${
                    activeSection === item.id
                      ? "opacity-100"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#C5A46D]" />
                  )}
                </button>
              </Magnetic>
            ))}
          </div>

          {/* Theme Toggle */}
          <Magnetic strength={0.25}>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-xl border hover:border-[#C5A46D] transition-colors cursor-pointer ${pillSurface}`}
            >
              {theme === "light" ? (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5" />
                  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
              )}
            </button>
          </Magnetic>

          {/* Resume Pill (Desktop) */}
          <Magnetic strength={0.2} className="hidden sm:inline-block">
            <a
              href={SITE_CONFIG.resume}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn-fill-circle inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider hover:text-white border border-transparent transition-colors shadow-sm ${
                isOnHomeHero
                  ? "bg-[#F4F1EA] text-[#141619]"
                  : "bg-text-primary text-bg-primary"
              }`}
            >
              <span>Résumé</span>
              <span aria-hidden="true">↗</span>
            </a>
          </Magnetic>

          {/* Dennis-style Floating Hamburger Menu Button */}
          <Magnetic strength={0.3}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className={`md:hidden w-10 h-10 rounded-full flex flex-col items-center justify-center gap-1.5 border backdrop-blur-xl transition-colors cursor-pointer ${
                menuOpen
                  ? "bg-accent-bronze border-accent-bronze text-white"
                  : pillSurface
              }`}
            >
              <span
                className={`w-4 h-[1.5px] bg-current transition-transform duration-300 ${
                  menuOpen ? "rotate-45 translate-y-[3.5px]" : ""
                }`}
              />
              <span
                className={`w-4 h-[1.5px] bg-current transition-transform duration-300 ${
                  menuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
                }`}
              />
            </button>
          </Magnetic>
        </div>
      </nav>

      {/* ── Dhiraj-style Scroll-Triggered Bottom Floating Pill Dock ── */}
      <div
        className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hidden md:flex ${
          scrolledPastHero
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-6 scale-95 pointer-events-none"
        }`}
      >
        <div className="flex items-center gap-2 px-3 py-2 rounded-[2rem] bg-bg-glass backdrop-blur-2xl border border-border-subtle/80 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
          <button
            type="button"
            onClick={() => scrollTo("hero")}
            className="font-display font-bold text-sm tracking-tight text-text-primary px-3 py-1.5 cursor-pointer hover:text-accent-bronze transition-colors"
          >
            Amrit.
          </button>

          <div className="h-4 w-px bg-border-subtle/60" />

          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                activeSection === item.id
                  ? "bg-text-primary text-bg-primary"
                  : "text-text-secondary hover:text-text-primary hover:bg-bg-tertiary/60"
              }`}
            >
              {item.label}
            </button>
          ))}

          <div className="h-4 w-px bg-border-subtle/60" />

          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-sic-mundus"))}
            title="Command Palette (⌘K)"
            className="px-2.5 py-1.5 rounded-full text-xs font-mono text-text-secondary hover:text-text-primary hover:bg-bg-tertiary/60 transition-colors cursor-pointer"
          >
            ⌘K
          </button>

          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-chatbot"))}
            className="px-3 py-1.5 rounded-full text-xs font-mono bg-accent-bronze/15 text-accent-bronze border border-accent-bronze/30 hover:bg-accent-bronze hover:text-white transition-colors cursor-pointer"
          >
            Ask AI
          </button>
        </div>
      </div>

      {/* ── Dennis-style Slide-In Full-Height Navigation Drawer (Mobile) ── */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-500 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        />
        <aside
          aria-label="Mobile Navigation"
          className={`absolute top-0 right-0 h-full w-full max-w-sm bg-[#141517] text-[#F1EEE8] p-10 flex flex-col justify-between transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-8">
              <span className="font-mono text-xs uppercase tracking-widest text-[#929BA4]">
                Navigation
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="text-xs font-mono uppercase tracking-wider text-[#929BA4] hover:text-white cursor-pointer"
              >
                Close ✕
              </button>
            </div>

            <ul className="space-y-4">
              {[{ id: "hero", label: "Home" }, ...NAV_LINKS].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className="group flex items-center gap-3 text-3xl font-display font-medium tracking-tight hover:text-[#9C8058] transition-colors cursor-pointer"
                  >
                    <span
                      className={`w-2 h-2 rounded-full bg-[#9C8058] transition-transform ${
                        activeSection === item.id ? "scale-100" : "scale-0 group-hover:scale-100"
                      }`}
                    />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 border-t border-white/10 pt-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-[#929BA4]">
                Quick Actions
              </span>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  window.dispatchEvent(new Event("open-chatbot"));
                }}
                className="text-xs font-mono text-[#9C8058] hover:underline cursor-pointer"
              >
                Ask Amrit AI →
              </button>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-[#929BA4]">
              <a href={SITE_CONFIG.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                GitHub
              </a>
              <a href={SITE_CONFIG.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                LinkedIn
              </a>
              <a href={SITE_CONFIG.resume} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Résumé PDF
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
