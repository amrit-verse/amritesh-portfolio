"use client";

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/lib/config";
import Magnetic from "@/components/Magnetic";

export default function Footer() {
  const [istTime, setIstTime] = useState("—");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("IST");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(SITE_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      id="contact"
      className="relative mt-12 sm:mt-16 bg-bg-secondary/90 backdrop-blur-2xl text-text-primary border-t border-border-subtle rounded-t-[28px] sm:rounded-t-[44px] md:rounded-t-[76px] pt-16 sm:pt-24 pb-24 sm:pb-28 px-4 sm:px-8 md:px-12 overflow-hidden shadow-[var(--shadow-card)]"
    >
      <div className="max-w-[1520px] mx-auto">
        {/* Top Headline */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8 pb-12 sm:pb-16">
          <div>
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-text-secondary mb-4">
              <span className="text-accent-copper font-semibold">05</span> {"//"} Get In Touch
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight leading-[1.02]">
              Let&apos;s build{" "}
              <span className="text-text-secondary block sm:inline">
                together.
              </span>
            </h2>
          </div>

          <p className="text-sm md:text-base text-text-secondary max-w-sm">
            Open to backend, full-stack, and systems engineering roles, internships,
            and technical collaborations.
          </p>
        </div>

        {/* Dennis-style Horizontal Rule + Floating Magnetic Circle */}
        <div className="relative border-t border-border-subtle pt-10 sm:pt-12 pb-12 sm:pb-16">
          <div className="md:absolute md:right-12 md:-top-18 mb-7 md:mb-0">
            <Magnetic strength={0.45}>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="btn-fill-circle w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-text-primary text-bg-primary hover:text-white flex flex-col items-center justify-center text-center p-3 sm:p-4 shadow-2xl shadow-black/20"
              >
                <span className="font-display text-sm font-medium">
                  Get in touch
                </span>
                <span className="font-mono text-[10px] opacity-80 mt-1">
                  Email ↗
                </span>
              </a>
            </Magnetic>
          </div>

          {/* Direct Contact Pills */}
          <div className="flex flex-wrap items-center gap-3.5">
            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={copyEmail}
                className="px-6 py-3.5 rounded-full glass-card text-sm font-mono text-text-primary transition-colors cursor-pointer"
              >
                {copied ? "Copied email ✓" : SITE_CONFIG.email}
              </button>
            </Magnetic>

            <Magnetic strength={0.2}>
              <a
                href={SITE_CONFIG.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full glass-card text-sm font-mono text-text-primary transition-colors inline-block"
              >
                Résumé (PDF) ↗
              </a>
            </Magnetic>

            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("open-chatbot"))}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full glass-card hover:border-accent-copper text-sm font-mono text-text-primary transition-colors cursor-pointer"
              >
                <span>Ask Amrit AI</span>
                <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald" aria-hidden="true" />
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs font-mono text-text-secondary">
          <div className="flex flex-wrap items-center gap-6">
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-text-tertiary mb-1">
                Version
              </span>
              <span className="text-text-primary">2026 © Code by Amrit</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-text-tertiary mb-1">
                Local Time
              </span>
              <span className="text-text-primary">{istTime}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={SITE_CONFIG.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text-primary transition-colors"
            >
              GitHub
            </a>
            <a
              href={SITE_CONFIG.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text-primary transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={SITE_CONFIG.links.tryhackme}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text-primary transition-colors"
            >
              TryHackMe
            </a>
            <a
              href={SITE_CONFIG.links.hackerrank}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text-primary transition-colors"
            >
              HackerRank
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
