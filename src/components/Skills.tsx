"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ScrollReveal } from "@/components/ScrollReveal";
import ConnectionGraph from "@/components/ConnectionGraph";
import CurrentFocus from "@/components/CurrentFocus";
import Magnetic from "@/components/Magnetic";

const SKILL_GROUPS = [
  {
    index: "01",
    title: "Languages & Core",
    subtitle: "Primary engineering foundations",
    items: ["TypeScript", "JavaScript", "Python", "Java", "SQL", "Bash"],
  },
  {
    index: "02",
    title: "Backend & Platforms",
    subtitle: "APIs, ORMs & full-stack systems",
    items: [
      "Node.js",
      "Express",
      "Next.js",
      "React",
      "Spring Boot",
      "Prisma",
      "PostgreSQL",
      "MongoDB",
      "MySQL",
    ],
  },
  {
    index: "03",
    title: "Systems & Security",
    subtitle: "Linux, virtualization & detection",
    items: [
      "Debian 13",
      "Linux Internals",
      "KVM / QEMU",
      "Docker",
      "Git",
      "Network Security",
      "SIEM Rules",
      "Auth.js / JWT",
    ],
  },
];

export default function Skills() {
  const [exploreDeep, setExploreDeep] = useState(false);

  return (
    <section
      id="skills"
      className="relative py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-12 max-w-[1520px] mx-auto"
    >
      <ScrollReveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-text-secondary mb-3">
              <span className="text-accent-copper font-semibold">03</span> {"//"} Tech Stack
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-text-primary">
              Tools &amp; Architecture
            </h2>
          </div>
          <p className="text-sm text-text-secondary max-w-md">
            Core languages, backend frameworks, and Linux virtualization tools I
            use to ship reliable systems.
          </p>
        </div>
      </ScrollReveal>

      {/* Clean Responsive Frosted Glass Bento with spring lift */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
        {SKILL_GROUPS.map((group, idx) => {
          const dotClass =
            idx === 0
              ? "bg-accent-glacier"
              : idx === 1
              ? "bg-accent-copper"
              : "bg-accent-emerald";
          return (
          <ScrollReveal key={group.title} delay={idx * 80}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="glass-card h-full rounded-2xl p-7"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-text-secondary">
                  <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} aria-hidden="true" />
                  {group.index}
                </span>
                <span className="font-mono text-[11px] text-text-tertiary">
                  {group.items.length} tools
                </span>
              </div>
              <h3 className="font-display text-xl font-medium text-text-primary mb-1">
                {group.title}
              </h3>
              <p className="text-xs text-text-secondary mb-6">{group.subtitle}</p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-full bg-bg-secondary/90 border border-border-subtle font-mono text-xs text-text-primary hover:border-border-hover transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </ScrollReveal>
          );
        })}
      </div>

      {/* Progressive Disclosure: Explore Interactive Graph & Systems Lab */}
      <div className="mt-12 flex justify-center">
        <Magnetic strength={0.25}>
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setExploreDeep((prev) => !prev)}
            className="glass-card inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs font-mono uppercase tracking-[0.18em] text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
          >
            <span>
              {exploreDeep
                ? "Collapse Architecture Graph & Systems Lab"
                : "Explore Architecture Graph & Systems Lab"}
            </span>
            <motion.span
              animate={{ rotate: exploreDeep ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="inline-block"
              aria-hidden="true"
            >
              ↓
            </motion.span>
          </motion.button>
        </Magnetic>
      </div>

      <AnimatePresence>
        {exploreDeep && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="mt-12 space-y-12"
          >
            <ConnectionGraph />
            <CurrentFocus />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
