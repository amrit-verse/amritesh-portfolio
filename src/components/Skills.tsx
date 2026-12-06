"use client";

import { useState } from "react";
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
      className="relative py-20 md:py-28 px-6 md:px-12 max-w-[1440px] mx-auto"
    >
      <ScrollReveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-accent-bronze mb-3">
              03 // Tech Stack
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

      {/* Dhiraj-style Clean 3-Column Bento */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SKILL_GROUPS.map((group, idx) => (
          <ScrollReveal key={group.title} delay={idx * 80}>
            <div className="h-full rounded-2xl bg-bg-card/80 border border-border-subtle/80 p-7 hover:border-border-hover transition-colors">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-accent-bronze">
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
                    className="px-3 py-1.5 rounded-full bg-bg-secondary border border-border-subtle/60 font-mono text-xs text-text-primary hover:border-accent-bronze/60 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Progressive Disclosure: Explore Interactive Graph & Systems Lab */}
      <div className="mt-12 flex justify-center">
        <Magnetic strength={0.25}>
          <button
            type="button"
            onClick={() => setExploreDeep((prev) => !prev)}
            className="px-6 py-3 rounded-full border border-border-subtle bg-bg-card hover:border-accent-bronze text-xs font-mono uppercase tracking-[0.18em] text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
          >
            {exploreDeep
              ? "Collapse Architecture Graph & Systems Lab ↑"
              : "Explore Architecture Graph & Systems Lab ↓"}
          </button>
        </Magnetic>
      </div>

      {exploreDeep && (
        <div className="mt-12 space-y-12 animate-fade-in">
          <ConnectionGraph />
          <CurrentFocus />
        </div>
      )}
    </section>
  );
}
