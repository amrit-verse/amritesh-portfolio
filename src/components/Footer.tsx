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
      className="relative mt-16 bg-[#141517] text-[#F1EEE8] rounded-t-[40px] md:rounded-t-[76px] pt-24 pb-12 px-6 md:px-12 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Top Headline */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-16">
          <div>
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-[#9C8058] mb-4">
              05 // Get In Touch
            </span>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-medium tracking-tight leading-[1.02]">
              Let&apos;s build{" "}
              <span className="text-[#929BA4] block sm:inline">
                together.
              </span>
            </h2>
          </div>

          <p className="text-sm md:text-base text-[#929BA4] max-w-sm">
            Open to backend, full-stack, and systems engineering roles, internships,
            and technical collaborations.
          </p>
        </div>

        {/* Dennis-style Horizontal Rule + Floating Magnetic Circle */}
        <div className="relative border-t border-white/15 pt-12 pb-16">
          <div className="md:absolute md:right-12 md:-top-18 mb-8 md:mb-0">
            <Magnetic strength={0.45}>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="btn-fill-circle w-36 h-36 rounded-full bg-[#9C8058] text-white flex flex-col items-center justify-center text-center p-4 shadow-2xl"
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
                className="px-6 py-3.5 rounded-full border border-white/20 hover:border-[#9C8058] text-sm font-mono text-[#F1EEE8] transition-colors cursor-pointer"
              >
                {copied ? "Copied email ✓" : SITE_CONFIG.email}
              </button>
            </Magnetic>

            <Magnetic strength={0.2}>
              <a
                href={SITE_CONFIG.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full border border-white/20 hover:border-[#9C8058] text-sm font-mono text-[#F1EEE8] transition-colors inline-block"
              >
                Résumé (PDF) ↗
              </a>
            </Magnetic>

            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("open-chatbot"))}
                className="px-6 py-3.5 rounded-full border border-[#9C8058]/40 bg-[#9C8058]/10 hover:bg-[#9C8058] text-sm font-mono text-[#F1EEE8] transition-colors cursor-pointer"
              >
                Ask Amrit AI ✦
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs font-mono text-[#929BA4]">
          <div className="flex flex-wrap items-center gap-6">
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-[#65707D] mb-1">
                Version
              </span>
              <span className="text-[#F1EEE8]">2026 © Code by Amrit</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-[#65707D] mb-1">
                Local Time
              </span>
              <span className="text-[#F1EEE8]">{istTime}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={SITE_CONFIG.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={SITE_CONFIG.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={SITE_CONFIG.links.tryhackme}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              TryHackMe
            </a>
            <a
              href={SITE_CONFIG.links.hackerrank}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              HackerRank
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
