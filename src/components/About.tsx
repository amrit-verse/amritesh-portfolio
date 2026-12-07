"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SITE_CONFIG } from "@/lib/config";
import Magnetic from "@/components/Magnetic";
import { ScrollReveal } from "@/components/ScrollReveal";

type PerspectiveKey = "recruiter" | "backend" | "systems";

const PERSPECTIVES: Record<
  PerspectiveKey,
  {
    label: string;
    headline: string;
    points: string[];
  }
> = {
  recruiter: {
    label: "30s Recruiter Proof",
    headline: "Shipping production code & maintaining top academic standing.",
    points: [
      "B.E. CSE (2025–2029) at Anna University with 8.88 CGPA.",
      "9+ shipped projects across Next.js, Node.js, Spring Boot & Python — verified by 101+ Vitest/Playwright tests on ReleaseTrace.",
      "Team Leader (Team Sudo) for Smart India Hackathon 2026 & ByteXL HacXLerate 2026 builder.",
    ],
  },
  backend: {
    label: "Backend & AI Stack",
    headline: "Event-driven APIs, deterministic guardrails, and typed schemas.",
    points: [
      "ReleaseTrace: HMAC-SHA256 webhook ingestion, Inngest background jobs, Hindsight Cloud memory, and Groq + Zod validation.",
      "Relational & NoSQL modeling with PostgreSQL, Prisma 6, MySQL InnoDB transactions, and MongoDB aggregation pipelines.",
      "Production auth & payments via Auth.js v5 RBAC, Bearer JWT, and Razorpay HMAC signature verification.",
    ],
  },
  systems: {
    label: "Linux & Security Lab",
    headline: "Understanding operating systems, packets, and threat surfaces.",
    points: [
      "Daily Debian 13 (Linux 6.12) workstation running isolated QEMU/KVM virbr0 test environments.",
      "ThreatDesk DRP: deterministic scoring rules + Python regression gate eliminating domain allowlist false positives.",
      "Active security practitioner on TryHackMe and passive unidirectional traffic researcher (DIODESCAN · SIH26145).",
    ],
  },
};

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
  const [perspective, setPerspective] = useState<PerspectiveKey>("recruiter");
  const activeLens = PERSPECTIVES[perspective];

  return (
    <section
      id="about"
      className="relative py-16 sm:py-24 md:py-32 px-4 sm:px-8 md:px-12 max-w-[1520px] mx-auto"
    >
      <ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.95fr] gap-10 lg:gap-20 items-start">
          {/* Left: Bold Editorial Statement + Instant Perspective Switcher */}
          <div>
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-text-secondary mb-5">
              <span className="text-accent-copper font-semibold">01</span> {"//"} In 5 Seconds
            </span>
            <h2 className="font-display text-2xl sm:text-4xl md:text-[2.75rem] font-medium leading-[1.15] tracking-tight text-text-primary mb-6 sm:mb-8">
              Understanding systems from the kernel up. Building software that is{" "}
              <span className="text-text-secondary">
                fast, verifiable, and built to last.
              </span>
            </h2>

            {/* Perspective Switcher Pills with sliding layoutId spring */}
            <div
              role="tablist"
              aria-label="Choose overview lens"
              className="inline-flex flex-wrap gap-1 sm:gap-1.5 p-1 sm:p-1.5 rounded-2xl bg-bg-secondary border border-border-subtle/70 mb-5 sm:mb-6"
            >
              {(Object.keys(PERSPECTIVES) as PerspectiveKey[]).map((key) => {
                const isActive = perspective === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setPerspective(key)}
                    className={`relative px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl font-mono text-[11px] sm:text-xs transition-colors cursor-pointer ${
                      isActive
                        ? "text-bg-primary font-medium"
                        : "text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="perspective-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-text-primary shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{PERSPECTIVES[key].label}</span>
                  </button>
                );
              })}
            </div>

            {/* AnimatePresence Crossfade Frosted Glass Readout */}
            <div className="glass-card rounded-2xl p-5 sm:p-6 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={perspective}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                >
                  <div className="font-display text-base font-medium text-text-primary mb-3">
                    {activeLens.headline}
                  </div>
                  <ul className="space-y-2 text-sm text-text-secondary leading-relaxed">
                    {activeLens.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-accent-glacier mt-2 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Concise Bio + Dennis Magnetic Circle CTA */}
          <div className="flex flex-col items-start gap-7 sm:gap-8 lg:pt-10">
            <p className="text-base md:text-lg text-text-secondary leading-relaxed">
              I&apos;m Amritesh Mishra, a Computer Science Engineering student from
              Nepal studying in Chennai. I design full-stack applications,
              tamper-evident release engines, and Linux security labs.
            </p>

            <div className="flex flex-wrap items-center gap-5 sm:gap-6">
              <Magnetic strength={0.45}>
                <a
                  href={SITE_CONFIG.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-fill-circle w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-text-primary text-bg-primary hover:text-white flex flex-col items-center justify-center text-center p-3 sm:p-4 transition-colors shadow-xl"
                >
                  <span className="font-display text-sm font-medium">
                    View Résumé
                  </span>
                  <span className="font-mono text-[10px] opacity-70 mt-1">
                    PDF ↗
                  </span>
                </a>
              </Magnetic>

              <Magnetic strength={0.3}>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.dispatchEvent(new Event("open-chatbot"))}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-border-subtle hover:border-accent-copper font-mono text-xs uppercase tracking-[0.16em] text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
                >
                  <span>Ask Amrit AI</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald" aria-hidden="true" />
                </motion.button>
              </Magnetic>
            </div>
          </div>
        </div>
      </ScrollReveal>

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
