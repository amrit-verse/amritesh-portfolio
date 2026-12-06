"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Magnetic from "@/components/Magnetic";
import { ScrollReveal } from "@/components/ScrollReveal";
import { PROJECTS_DATA, type ProjectItem } from "@/lib/projects-data";

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const [filter, setFilter] = useState<"all" | "fullstack" | "systems" | "backend">("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleSelectProject = (e: Event) => {
      const custom = e as CustomEvent<string>;
      const found = PROJECTS_DATA.find((p) => p.number === custom.detail);
      if (found) {
        setSelectedProject(found);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("select-project", handleSelectProject);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("select-project", handleSelectProject);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  const filtered = PROJECTS_DATA.filter((p) =>
    filter === "all" ? true : p.category === filter
  );
  const displayed = showAll ? filtered : filtered.slice(0, 5);

  return (
    <section
      id="projects"
      className="relative py-20 md:py-28 px-6 md:px-12 max-w-[1440px] mx-auto"
    >
      <ScrollReveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-accent-bronze mb-3">
              02 {"//"} Recent Work
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-text-primary">
              Selected Engineering Builds
            </h2>
          </div>

          {showAll && (
            <div className="flex flex-wrap gap-2">
              {[
                { key: "all", label: `All (${PROJECTS_DATA.length})` },
                { key: "fullstack", label: "Full Stack" },
                { key: "systems", label: "Systems & Security" },
                { key: "backend", label: "Backend & APIs" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key as typeof filter)}
                  className={`px-3.5 py-1.5 rounded-full font-mono text-xs transition-colors cursor-pointer border ${
                    filter === tab.key
                      ? "bg-text-primary text-bg-primary border-transparent"
                      : "bg-transparent text-text-secondary border-border-subtle hover:border-border-hover"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </ScrollReveal>

      {/* ── Dennis Snellenberg Style Hairline Project List ── */}
      <div
        ref={listRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredProject(null)}
        className="relative border-t border-border-subtle/70"
      >
        {displayed.map((project) => (
          <div
            key={project.number}
            onMouseEnter={() => setHoveredProject(project)}
            onClick={() => setSelectedProject(project)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedProject(project);
              }
            }}
            className="group border-b border-border-subtle/70 py-8 md:py-11 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer transition-colors hover:bg-bg-secondary/35 px-2 md:px-4"
          >
            {/* Left: Number + Title */}
            <div className="flex items-baseline gap-4 md:gap-7 transition-transform duration-300 ease-out group-hover:translate-x-2.5">
              <span className="font-mono text-xs text-accent-bronze">
                {project.number}
              </span>
              <div>
                <h3 className="font-display text-2xl sm:text-3xl md:text-[2.65rem] font-medium tracking-tight text-text-primary group-hover:text-accent-bronze transition-colors">
                  {project.name}
                </h3>
                <p className="text-sm text-text-secondary mt-1.5 md:hidden">
                  {project.tagline}
                </p>
              </div>
            </div>

            {/* Right: Role/Category + Stack Preview */}
            <div className="flex items-center justify-between md:justify-end gap-4 transition-transform duration-300 ease-out group-hover:-translate-x-2.5 pl-8 md:pl-0">
              <div className="text-left md:text-right">
                <div className="text-sm md:text-base text-text-primary font-normal">
                  {project.badge} · {project.year}
                </div>
                <div className="font-mono text-xs text-text-tertiary mt-0.5">
                  {project.techPreview.slice(0, 3).join(" · ")}
                </div>
              </div>
              <span
                aria-hidden="true"
                className="w-9 h-9 rounded-full border border-border-subtle flex items-center justify-center text-xs text-text-secondary group-hover:border-accent-bronze group-hover:bg-accent-bronze group-hover:text-white transition-all shrink-0"
              >
                ↗
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* ── Dennis-style Floating 16:10 Visual Blueprint Preview Card ── */}
      {hoveredProject && (
        <div
          aria-hidden="true"
          className="hidden lg:flex fixed z-30 pointer-events-none w-[360px] rounded-2xl p-5 flex-col justify-between shadow-[0_28px_70px_rgba(0,0,0,0.65)] border border-white/15 text-[#F4F1EA] transition-opacity duration-150"
          style={{
            backgroundColor: hoveredProject.accentBg,
            left: `${cursorPos.x}px`,
            top: `${cursorPos.y}px`,
            transform: "translate(-50%, -56%)",
          }}
        >
          {/* Mini Browser/Terminal Chrome */}
          <div className="flex items-center justify-between pb-3 mb-3.5 border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-white/25" />
              <span className="w-2 h-2 rounded-full bg-white/25" />
              <span className="ml-1.5 font-mono text-[10px] text-[#949DA8] truncate max-w-[175px]">
                {hoveredProject.previewDomain}
              </span>
            </div>
            <span
              className="px-2 py-0.5 rounded-full font-mono text-[9px] uppercase tracking-wider border"
              style={{
                borderColor: `${hoveredProject.accentColor}50`,
                color: hoveredProject.accentColor,
                backgroundColor: `${hoveredProject.accentColor}18`,
              }}
            >
              {hoveredProject.badge}
            </span>
          </div>

          {/* 3-Node Live Pipeline Schematic + Centered View Circle */}
          <div className="relative rounded-xl bg-black/30 border border-white/10 p-3.5 mb-3.5">
            <div className="grid grid-cols-3 gap-2">
              {hoveredProject.previewNodes.map((node, i) => (
                <div
                  key={node}
                  className="rounded-lg bg-white/[0.04] border border-white/10 p-2"
                >
                  <div
                    className="font-mono text-[8px] uppercase tracking-wider mb-1"
                    style={{ color: hoveredProject.accentColor }}
                  >
                    0{i + 1}
                  </div>
                  <div className="font-mono text-[10px] text-white leading-tight line-clamp-2">
                    {node}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-2">
              <p className="text-[11px] text-[#B8C0CA] line-clamp-2 leading-snug">
                {hoveredProject.tagline}
              </p>
              <span
                className="shrink-0 w-11 h-11 rounded-full font-mono text-[10px] font-medium flex items-center justify-center text-[#0B0E14] shadow-lg"
                style={{ backgroundColor: hoveredProject.accentColor }}
              >
                View
              </span>
            </div>
          </div>

          {/* Bottom Tech Stack */}
          <div className="flex flex-wrap gap-1.5">
            {hoveredProject.techPreview.slice(0, 3).map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded-full bg-white/[0.08] font-mono text-[10px] text-[#F4F1EA]/85"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* ── Dennis-style "More Work" Magnetic Pill Button ── */}
      <div className="mt-14 flex justify-center">
        <Magnetic strength={0.3}>
          <button
            type="button"
            onClick={() => {
              setShowAll((prev) => !prev);
              setFilter("all");
            }}
            className="btn-fill-circle inline-flex items-center gap-3 px-8 py-4 rounded-full border border-border-subtle bg-bg-card hover:text-white text-text-primary font-display text-base font-medium transition-colors cursor-pointer shadow-sm"
          >
            <span>{showAll ? "Show featured only" : "More work"}</span>
            <span className="font-mono text-xs opacity-65">
              {showAll ? "↑" : PROJECTS_DATA.length}
            </span>
          </button>
        </Magnetic>
      </div>

      {/* ── Case Study Deep-Dive Modal ── */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl bg-bg-card border border-border-subtle p-6 sm:p-10 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-border-subtle/70">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-accent-bronze mb-2">
                  {selectedProject.number} {"//"} {selectedProject.badge}
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-text-primary"
                >
                  {selectedProject.name}
                </h3>
                <p className="text-sm text-text-secondary mt-1">
                  {selectedProject.showOffStat}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="w-9 h-9 rounded-full border border-border-subtle flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-accent-bronze transition-colors cursor-pointer shrink-0"
              >
                ✕
              </button>
            </div>

            <div className="py-6 space-y-6 text-sm leading-relaxed">
              {/* Data Flow Blueprint */}
              <div className="p-4 rounded-xl bg-bg-secondary border border-border-subtle/70">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-bronze mb-2">
                  System Architecture Flow
                </div>
                <div className="font-mono text-xs text-text-primary overflow-x-auto whitespace-nowrap py-1">
                  {selectedProject.dataFlow}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-tertiary mb-2">
                  Overview
                </h4>
                <p className="text-text-secondary">{selectedProject.overview}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 rounded-xl bg-bg-secondary/60 border border-border-subtle/50">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-bronze mb-2">
                    Why I Built It
                  </h4>
                  <p className="text-text-secondary">{selectedProject.whyIBuiltIt}</p>
                </div>
                <div className="p-4 rounded-xl bg-bg-secondary/60 border border-border-subtle/50">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-bronze mb-2">
                    Hardest Engineering Hurdle
                  </h4>
                  <p className="text-text-secondary">{selectedProject.hardestPart}</p>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-tertiary mb-2">
                  Key Features
                </h4>
                <ul className="space-y-1.5 text-text-secondary">
                  {selectedProject.keyFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span className="text-accent-bronze mt-0.5">✦</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-tertiary mb-2.5">
                  Full Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.fullTech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-bg-tertiary font-mono text-xs text-text-primary border border-border-subtle/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-border-subtle/70 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full bg-text-primary text-bg-primary font-mono text-xs hover:opacity-90 transition-opacity"
                  >
                    View Source on GitHub ↗
                  </a>
                )}
                {selectedProject.liveDemo && (
                  <a
                    href={selectedProject.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full border border-accent-bronze text-accent-bronze font-mono text-xs hover:bg-accent-bronze hover:text-white transition-colors"
                  >
                    Open Live Demo ↗
                  </a>
                )}
              </div>

              <Link
                href={`/work/${selectedProject.slug}`}
                onClick={() => setSelectedProject(null)}
                className="font-mono text-xs text-text-secondary hover:text-accent-bronze transition-colors"
              >
                Full Case Study Page →
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
