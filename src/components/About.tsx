"use client";

import { useState } from "react";
import { SITE_CONFIG } from "@/lib/config";
import Magnetic from "@/components/Magnetic";
import { ScrollReveal } from "@/components/ScrollReveal";

const QUICK_STATS = [
  {
    label: "Academic Standing",
    value: "8.88 CGPA",
    detail: "B.E. CSE · Anna University",
  },
  {
    label: "Systems Built",
    value: "9+ Projects",
    detail: "Full-Stack, SIEM & Audit Engines",
  },
  {
    label: "Daily Environment",
    value: "Debian 13",
    detail: "Linux 6.12 · KVM / QEMU Lab",
  },
];

export default function About() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="about"
      className="relative py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto"
    >
      <ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.9fr] gap-12 lg:gap-20 items-start">
          {/* Left: Bold Editorial Statement */}
          <div>
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-accent-bronze mb-5">
              01 // In 5 Seconds
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-medium leading-[1.15] tracking-tight text-text-primary">
              Understanding systems from the kernel up. Building software that is{" "}
              <span className="text-text-secondary">
                fast, verifiable, and built to last.
              </span>
            </h2>
          </div>

          {/* Right: Concise Bio + Dennis Magnetic Circle CTA */}
          <div className="flex flex-col items-start gap-8">
            <p className="text-base md:text-lg text-text-secondary leading-relaxed">
              I&apos;m Amritesh Mishra, a Computer Science Engineering student from
              Nepal studying in Chennai. I design full-stack applications,
              tamper-evident release engines, and Linux security labs.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <Magnetic strength={0.45}>
                <a
                  href={SITE_CONFIG.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-fill-circle w-36 h-36 rounded-full bg-text-primary text-bg-primary hover:text-white flex flex-col items-center justify-center text-center p-4 transition-colors shadow-xl"
                >
                  <span className="font-display text-sm font-medium">
                    View Résumé
                  </span>
                  <span className="font-mono text-[10px] opacity-70 mt-1">
                    PDF ↗
                  </span>
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary hover:text-accent-bronze transition-colors cursor-pointer py-2"
              >
                {expanded ? "Hide full story ↑" : "Read full story ↓"}
              </button>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Expandable Deeper Story (only if visitor wants more) */}
      {expanded && (
        <div className="mt-10 pt-8 border-t border-border-subtle/60 grid grid-cols-1 md:grid-cols-2 gap-8 text-sm md:text-base text-text-secondary leading-relaxed animate-fade-in">
          <p>
            My journey began in Nepal at fourteen, taking apart hardware and
            spending hours inside the Linux terminal to understand how operating
            systems orchestrate processes, filesystems, and networks.
          </p>
          <p>
            Today I pair that systems-level curiosity with modern backend and
            security engineering—building dual-store audit platforms like{" "}
            <strong className="text-text-primary font-medium">ReleaseTrace</strong>,
            deterministic detection rules in{" "}
            <strong className="text-text-primary font-medium">ThreatDesk</strong>,
            and production web apps for real communities.
          </p>
        </div>
      )}

      {/* Clean 3-Stat Hairline Strip */}
      <ScrollReveal delay={120}>
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 border-y border-border-subtle/70 divide-y sm:divide-y-0 sm:divide-x divide-border-subtle/70">
          {QUICK_STATS.map((stat) => (
            <div key={stat.label} className="py-7 sm:px-8 first:sm:pl-0 last:sm:pr-0">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-tertiary mb-2">
                {stat.label}
              </div>
              <div className="font-display text-2xl md:text-3xl font-semibold text-text-primary tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs text-text-secondary mt-1">{stat.detail}</div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
