"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { SITE_CONFIG } from "@/lib/config";
import Magnetic from "@/components/Magnetic";

const TICKER_ITEMS = [
  "NODE.JS",
  "SPRING BOOT",
  "NEXT.JS",
  "TYPESCRIPT",
  "PYTHON",
  "DEBIAN 13",
  "LINUX INTERNALS",
  "KVM / QEMU",
  "POSTGRESQL",
  "DOCKER",
  "SIEM & SECURITY",
];

const HERO_PROMPTS = [
  "Why ReleaseTrace?",
  "8.88 CGPA & stack",
  "Summarize Debian lab",
];

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const [aiQuery, setAiQuery] = useState("");
  const [aiFocused, setAiFocused] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleAiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = aiQuery.trim();
    if (trimmed) {
      window.dispatchEvent(
        new CustomEvent("open-chatbot-with-prompt", { detail: trimmed })
      );
      setAiQuery("");
    } else {
      window.dispatchEvent(new Event("open-chatbot"));
    }
  };

  const scrollToAbout = () => {
    const el = document.getElementById("about");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#141517] text-[#F1EEE8] pt-24 pb-0"
    >
      {/* ── Full-Bleed Atmospheric Portrait Backdrop ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      >
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            transform: `translate3d(0, ${Math.min(scrollY * 0.18, 120)}px, 0) scale(${
              1 + Math.min(scrollY * 0.0002, 0.08)
            })`,
            transition: "transform 0.08s linear",
          }}
        >
          <div className="relative w-full h-full">
            <Image
              src="/hero-bg.jpg"
              alt="Amritesh Mishra"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[50%_22%] opacity-55 contrast-[1.04]"
            />
          </div>
        </div>
        {/* Editorial Vignette & Gradient Scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 42%, rgba(16,18,22,0.22) 0%, rgba(16,18,22,0.58) 62%, rgba(16,18,22,0.88) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-40"
          style={{
            background:
              "linear-gradient(to bottom, rgba(16,18,22,0.78) 0%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-60"
          style={{
            background:
              "linear-gradient(to top, #141517 18%, rgba(16,18,22,0.82) 60%, transparent 100%)",
          }}
        />
      </div>

      {/* ── Top Editorial Intro Copy (Instant 3-Second Pitch) ── */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 pt-4 md:pt-8 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div className="max-w-md">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#C5A46D] mb-2.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Software &amp; Systems Engineer</span>
          </div>
          <p className="text-base md:text-lg text-[#F4F1EA]/95 leading-relaxed font-normal">
            Building scalable backend platforms, AI-ready tooling, and Linux security systems.
          </p>

          {/* Dennis-style Left Edge Spinning Globe Pill (in-flow so it never overlaps text) */}
          <div className="hidden lg:inline-flex items-center -ml-6 md:-ml-12 mt-5 bg-[#1C1D20]/90 backdrop-blur-md border border-white/12 border-l-0 rounded-r-full pl-8 pr-5 py-3 gap-5 shadow-2xl">
            <div className="text-xs leading-snug text-[#F4F1EA]/90 font-sans">
              <span className="block text-[#949DA8]">Located in</span>
              <span className="block font-medium text-white">India · Anna Univ.</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-[#343A40]/60 border border-white/15 flex items-center justify-center overflow-hidden [perspective:200px]">
              <div className="globe-wireframe relative w-5 h-5 rounded-full border border-[#F4F1EA]/75 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-x border-[#F4F1EA]/60 scale-x-50" />
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-[#F4F1EA]/60" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 md:text-right pt-1">
          <div className="hidden sm:block font-mono text-xs text-[#949DA8] space-y-0.5">
            <div>B.E. Computer Science · 8.88 CGPA</div>
            <div className="text-[#F4F1EA]/85">Available for Engineering Roles</div>
          </div>
        </div>
      </div>

      {/* ── Dennis-style Oversized Parallax Display Name ── */}
      <div className="relative z-10 w-full overflow-hidden py-4 md:py-6 select-none pointer-events-none">
        <div
          className="whitespace-nowrap flex items-center"
          style={{
            transform: `translate3d(${-scrollY * 0.25}px, 0, 0)`,
          }}
        >
          <h1 className="shrink-0 font-display font-medium tracking-[-0.03em] text-[12vw] md:text-[9vw] leading-[0.95] text-[#F4F1EA] whitespace-nowrap text-nowrap pr-10 drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
            Amritesh Mishra <span className="text-[#C5A46D]">—</span>
          </h1>
          <span
            aria-hidden="true"
            className="shrink-0 font-display font-medium tracking-[-0.03em] text-[12vw] md:text-[9vw] leading-[0.95] text-[#F1EEE8]/30 whitespace-nowrap text-nowrap pr-10"
          >
            Amritesh Mishra —
          </span>
        </div>
      </div>

      {/* ── Dhiraj-style Bottom Action Dock + Inline AI Bar + Tech Marquee ── */}
      <div className="relative z-20 w-full">
        <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 pb-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Left: Social Links & Explore */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <Magnetic strength={0.25}>
                <a
                  href={SITE_CONFIG.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-white/15 bg-white/5 hover:bg-white/15 text-[#F1EEE8] transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                </a>
              </Magnetic>

              <Magnetic strength={0.25}>
                <a
                  href={SITE_CONFIG.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-white/15 bg-white/5 hover:bg-white/15 text-[#F1EEE8] transition-colors"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </Magnetic>

              <Magnetic strength={0.25}>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  aria-label="Email"
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-white/15 bg-white/5 hover:bg-white/15 text-[#F1EEE8] transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </a>
              </Magnetic>

              <Magnetic strength={0.25}>
                <a
                  href={SITE_CONFIG.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download Résumé"
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-white/15 bg-white/5 hover:bg-white/15 text-[#F1EEE8] transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                </a>
              </Magnetic>
            </div>

            <span className="h-4 w-px bg-white/20 mx-1" />

            <Magnetic strength={0.25}>
              <button
                type="button"
                onClick={scrollToAbout}
                className="font-mono text-xs uppercase tracking-[0.2em] text-[#F1EEE8]/85 hover:text-[#9C8058] transition-colors flex items-center gap-2 cursor-pointer py-1.5 px-2"
              >
                <span>Explore</span>
                <span className="animate-bounce">↓</span>
              </button>
            </Magnetic>
          </div>

          {/* Right: Dhiraj-style Inline AI Prompt Bar with Signal Beacon & Quick Prompts */}
          <div className="relative w-full md:w-[390px]">
            {aiFocused && (
              <div className="absolute bottom-full mb-2.5 right-0 left-0 flex flex-wrap justify-end gap-1.5 animate-fade-in">
                {HERO_PROMPTS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      window.dispatchEvent(
                        new CustomEvent("open-chatbot-with-prompt", { detail: chip })
                      );
                      setAiFocused(false);
                    }}
                    className="px-3 py-1 rounded-full bg-[#181C24]/95 border border-[#C5A46D]/40 hover:border-[#C5A46D] text-[11px] font-mono text-[#F4F1EA] shadow-lg backdrop-blur-md cursor-pointer transition-colors"
                  >
                    {chip} ↗
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={handleAiSubmit}
              className="flex items-center gap-2.5 w-full px-4 py-2.5 rounded-full bg-white/[0.07] hover:bg-white/[0.1] backdrop-blur-xl border border-white/15 focus-within:border-[#C5A46D]/80 transition-all shadow-xl"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inset-0 rounded-full bg-[#C5A46D] animate-ping opacity-75" />
                <span className="relative rounded-full h-2 w-2 bg-[#C5A46D]" />
              </span>
              <input
                type="text"
                value={aiQuery}
                onFocus={() => setAiFocused(true)}
                onBlur={() => setTimeout(() => setAiFocused(false), 150)}
                onChange={(e) => setAiQuery(e.target.value)}
                placeholder="Ask Amrit AI anything..."
                aria-label="Ask Amrit AI anything"
                className="w-full bg-transparent text-sm text-[#F4F1EA] placeholder:text-[#949DA8] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send to Amrit AI"
                className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center bg-[#C5A46D]/20 text-[#C5A46D] hover:bg-[#C5A46D] hover:text-[#0B0E14] transition-colors cursor-pointer text-xs font-bold"
              >
                ↗
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Infinite Tech Ticker (Dhiraj signature) */}
        <div className="w-full border-t border-white/10 bg-black/45 backdrop-blur-sm py-3 overflow-hidden">
          <div className="animate-marquee">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-6 px-4 font-mono text-[11px] uppercase tracking-[0.25em] text-[#949DA8]"
              >
                <span>{item}</span>
                <span className="text-[#C5A46D]/60">·</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
