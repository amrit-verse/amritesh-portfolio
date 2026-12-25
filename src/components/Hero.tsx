"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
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
  const [aiQuery, setAiQuery] = useState("");
  const [aiFocused, setAiFocused] = useState(false);

  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const nameParallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let ticking = false;
    const updateParallax = () => {
      const y = window.scrollY;
      if (y <= window.innerHeight * 1.2) {
        if (bgParallaxRef.current) {
          const offset = Math.min(y * 0.14, 110);
          bgParallaxRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
        }
        if (nameParallaxRef.current) {
          nameParallaxRef.current.style.transform = `translate3d(${-y * 0.2}px, 0, 0)`;
        }
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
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
      className="relative min-h-[100dvh] w-full flex flex-col justify-between overflow-hidden bg-[#060607] text-[#F8F8FA] pt-16 sm:pt-20 md:pt-24 [@media(max-height:540px)]:pt-14 pb-0"
    >
      {/* ── Full-Bleed Scenic Portrait Backdrop (Himalayas) ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      >
        <div
          ref={bgParallaxRef}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src="/hero-himalaya.jpg"
            alt="Amritesh Mishra — Software & Systems Engineer from Nepal on a snow-capped Himalayan ridge"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[28%_72%] sm:object-[29%_74%] md:object-[30%_76%] lg:object-[31%_78%] 2xl:object-[32%_80%] scale-[1.05] origin-[68%_56%] brightness-[0.84] contrast-[1.04]"
          />
        </div>

        {/* Directional Dark Scrims: keeps left face clearly visible while ensuring right & bottom copy stay crisp */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(6,6,7,0.16) 0%, rgba(6,6,7,0.34) 48%, rgba(6,6,7,0.72) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-28 sm:h-40"
          style={{
            background:
              "linear-gradient(to bottom, rgba(6,6,7,0.68) 0%, transparent 100%)",
          }}
        />
        <div
          className="hidden md:block absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 46% 48% at 88% 20%, rgba(6,6,7,0.44) 0%, rgba(6,6,7,0.14) 48%, transparent 76%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[56%] sm:h-[46%]"
          style={{
            background:
              "linear-gradient(to top, #060607 16%, rgba(6,6,7,0.84) 56%, transparent 100%)",
          }}
        />
      </div>

      {/* ── Top Right-Aligned Editorial Copy (Desktop & Tablet >= 768px, hidden on ultra-short landscape height) ── */}
      <div className="relative z-10 max-w-[1520px] w-full mx-auto px-4 sm:px-8 md:px-12 pt-3 sm:pt-8 [@media(max-height:480px)]:hidden hidden md:flex justify-end">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 240, damping: 24 }}
          className="max-w-md text-right"
        >
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#E4E4E7] bg-[#0B0B0E]/68 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shadow-[0_0_8px_rgba(52,211,153,0.75)] animate-pulse" />
            <span>Software &amp; Systems Engineer</span>
          </div>
          <p className="text-base lg:text-lg text-[#F8F8FA] leading-relaxed font-normal [text-shadow:0_2px_14px_rgba(0,0,0,0.75)]">
            Building scalable backend platforms, AI-ready tooling, and Linux security systems.
          </p>
          <div className="mt-2.5 font-mono text-xs text-[#E4E4E7]/90 [text-shadow:0_2px_10px_rgba(0,0,0,0.85)]">
            B.E. Computer Science · 8.88 CGPA · India
          </div>
        </motion.div>
      </div>

      {/* ── Bottom Stack: Mobile Pitch (leaves top 50% portrait clear) + Oversized Name + Action Dock + Ticker ── */}
      <div className="relative z-20 w-full mt-auto">
        {/* Mobile-only Pitch above Name */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 240, damping: 24 }}
          className="md:hidden [@media(max-height:420px)]:hidden px-4 sm:px-6 pb-2.5 sm:pb-3 max-w-md"
        >
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#E4E4E7] bg-[#0B0B0E]/65 backdrop-blur-md px-3 py-1 rounded-full border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shadow-[0_0_6px_rgba(52,211,153,0.7)] animate-pulse" />
            <span>Software &amp; Systems Engineer</span>
          </div>
          <p className="text-xs sm:text-sm text-[#F8F8FA]/95 leading-snug font-normal drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            Building scalable backend platforms, AI-ready tooling &amp; Linux security systems · 8.88 CGPA.
          </p>
        </motion.div>

        {/* Parallax Display Name — ratio-aware scale prevents crowding on short laptop/landscape viewports */}
        <div className="w-full overflow-hidden pb-2.5 sm:pb-5 pl-3.5 sm:pl-6 md:pl-8 lg:pl-12 select-none pointer-events-none">
          <div
            ref={nameParallaxRef}
            className="whitespace-nowrap flex items-center will-change-transform"
          >
            <h1 className="shrink-0 font-display font-medium tracking-[-0.03em] text-[clamp(2rem,min(8.4vw,12.5dvh),8.25rem)] leading-[0.96] text-[#F8F8FA] whitespace-nowrap text-nowrap pr-6 sm:pr-12 drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)]">
              Amritesh Mishra <span className="text-[#60A5FA]">—</span>
            </h1>
            <span
              aria-hidden="true"
              className="shrink-0 font-display font-medium tracking-[-0.03em] text-[clamp(2rem,min(8.4vw,12.5dvh),8.25rem)] leading-[0.96] text-[#F8F8FA]/30 whitespace-nowrap text-nowrap pr-6 sm:pr-12"
            >
              Amritesh Mishra —
            </span>
          </div>
        </div>

        {/* Bottom Action Dock */}
        <div className="max-w-[1520px] w-full mx-auto px-4 sm:px-8 md:px-12 pb-3 sm:pb-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5 sm:gap-4">
          {/* Left: Social Links & Explore */}
          <div className="flex items-center justify-between sm:justify-start gap-2.5 sm:gap-3 flex-nowrap">
            <div className="flex items-center gap-1.5">
              <Magnetic strength={0.25}>
                <motion.a
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  href={SITE_CONFIG.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-white/15 bg-white/[0.08] backdrop-blur-md hover:bg-white/20 text-[#F8F8FA] transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                </motion.a>
              </Magnetic>

              <Magnetic strength={0.25}>
                <motion.a
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  href={SITE_CONFIG.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-white/15 bg-white/[0.08] backdrop-blur-md hover:bg-white/20 text-[#F8F8FA] transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </motion.a>
              </Magnetic>

              <Magnetic strength={0.25}>
                <motion.a
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  href={`mailto:${SITE_CONFIG.email}`}
                  aria-label="Email"
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-white/15 bg-white/[0.08] backdrop-blur-md hover:bg-white/20 text-[#F8F8FA] transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </motion.a>
              </Magnetic>

              <Magnetic strength={0.25}>
                <motion.a
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  href={SITE_CONFIG.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download Résumé"
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-white/15 bg-white/[0.08] backdrop-blur-md hover:bg-white/20 text-[#F8F8FA] transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                </motion.a>
              </Magnetic>
            </div>

            <span className="hidden sm:inline-block h-4 w-px bg-white/20 mx-1" />

            <Magnetic strength={0.25}>
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={scrollToAbout}
                className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#F8F8FA]/90 hover:text-white transition-colors flex items-center gap-2 cursor-pointer py-1.5 px-2"
              >
                <span>Explore</span>
                <span className="animate-bounce">↓</span>
              </motion.button>
            </Magnetic>
          </div>

          {/* Right: Inline AI Prompt Bar with Signal Beacon & Animated Quick Prompts */}
          <div className="relative w-full md:w-[340px] lg:w-[400px]">
            <AnimatePresence>
              {aiFocused && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 360, damping: 26 }}
                  className="absolute bottom-full mb-2.5 right-0 left-0 flex flex-wrap justify-end gap-1.5"
                >
                  {HERO_PROMPTS.map((chip) => (
                    <motion.button
                      key={chip}
                      type="button"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.95 }}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        window.dispatchEvent(
                          new CustomEvent("open-chatbot-with-prompt", { detail: chip })
                        );
                        setAiFocused(false);
                      }}
                      className="px-3 py-1 rounded-full bg-[#0D0D10]/85 backdrop-blur-xl border border-white/25 hover:border-white/70 text-[11px] font-mono text-[#F8F8FA] shadow-lg cursor-pointer transition-colors"
                    >
                      {chip} ↗
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <form
              onSubmit={handleAiSubmit}
              className="flex items-center gap-2.5 w-full px-4 py-2 sm:py-2.5 rounded-full bg-[#0D0D10]/70 hover:bg-[#17171B]/80 backdrop-blur-xl border border-white/20 focus-within:border-[#60A5FA]/70 transition-colors shadow-[0_18px_40px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)]"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inset-0 rounded-full bg-[#CE5E52] animate-ping opacity-75" />
                <span className="relative rounded-full h-2 w-2 bg-[#CE5E52]" />
              </span>
              <input
                type="text"
                value={aiQuery}
                onFocus={() => setAiFocused(true)}
                onBlur={() => setTimeout(() => setAiFocused(false), 150)}
                onChange={(e) => setAiQuery(e.target.value)}
                placeholder="Ask Amrit AI anything..."
                aria-label="Ask Amrit AI anything"
                className="w-full bg-transparent text-base sm:text-sm text-[#F8F8FA] placeholder:text-[#A1A1AA] focus:outline-none"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                aria-label="Send to Amrit AI"
                className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center bg-white/15 text-[#FFFFFF] hover:bg-[#CE5E52] hover:text-[#060607] transition-colors cursor-pointer text-xs font-bold"
              >
                ↗
              </motion.button>
            </form>
          </div>
        </div>

        {/* Bottom Infinite Tech Ticker (zero backdrop-blur for 120fps scroll) */}
        <div
          className="w-full border-t border-white/10 bg-[#060607]/90 py-2.5 sm:py-3 overflow-hidden pb-[calc(0.625rem+env(safe-area-inset-bottom))]"
          style={{ contain: "layout paint" }}
        >
          <div className="animate-marquee">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-6 px-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#A1A1AA]"
              >
                <span>{item}</span>
                <span className="text-[#CE5E52]/75">·</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
