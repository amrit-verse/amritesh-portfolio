import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS_DATA } from "@/lib/projects-data";
import { SITE_CONFIG, SITE_URL } from "@/lib/config";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import CommandPalette from "@/components/CommandPalette";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS_DATA.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS_DATA.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.name} — Case Study | Amritesh Mishra`,
    description: `${project.tagline}. ${project.showOffStat}. Engineered by Amritesh Mishra.`,
    alternates: {
      canonical: `${SITE_URL}/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} — Amritesh Mishra`,
      description: project.overview,
      url: `${SITE_URL}/work/${project.slug}`,
      images: [`${SITE_URL}/og-image.png`],
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const index = PROJECTS_DATA.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS_DATA[index];
  const nextProject = PROJECTS_DATA[(index + 1) % PROJECTS_DATA.length];

  return (
    <>
      <div className="fixed inset-0 z-[-1] dot-matrix pointer-events-none" />
      <header>
        <Navbar />
      </header>

      <main
        id="main-content"
        className="pt-32 pb-20 px-6 md:px-12 max-w-[1200px] mx-auto"
      >
        {/* Top Breadcrumb */}
        <div className="mb-10 flex items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-text-secondary hover:text-accent-bronze transition-colors"
          >
            <span>←</span>
            <span>Back to All Work</span>
          </Link>
          <span className="font-mono text-xs text-text-tertiary">
            {project.number} · {project.year}
          </span>
        </div>

        {/* Title Header */}
        <div className="pb-10 border-b border-border-subtle/80">
          <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-accent-bronze mb-4">
            {project.badge} · {SITE_CONFIG.name}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-text-primary leading-[1.06] mb-5">
            {project.name}
          </h1>
          <p className="text-lg md:text-xl text-text-secondary max-w-3xl leading-relaxed">
            {project.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-text-primary text-bg-primary font-mono text-xs uppercase tracking-wider hover:opacity-90 transition-opacity"
              >
                Open Live Site ↗
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full border border-border-subtle hover:border-accent-bronze text-text-primary font-mono text-xs uppercase tracking-wider transition-colors"
              >
                View Source Code ↗
              </a>
            )}
          </div>
        </div>

        {/* Visual Architecture Mockup Canvas */}
        <div
          className="my-12 rounded-3xl p-8 md:p-12 border border-white/15 text-[#F4F1EA] shadow-2xl overflow-hidden"
          style={{ backgroundColor: project.accentBg }}
        >
          <div className="flex items-center justify-between pb-6 mb-8 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
              <span className="ml-3 font-mono text-xs text-[#949DA8]">
                {project.previewDomain}
              </span>
            </div>
            <span
              className="px-3 py-1 rounded-full font-mono text-[11px] border"
              style={{
                borderColor: `${project.accentColor}55`,
                color: project.accentColor,
                backgroundColor: `${project.accentColor}15`,
              }}
            >
              {project.badge}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {project.previewNodes.map((node, idx) => (
              <div
                key={node}
                className="rounded-2xl p-5 bg-white/[0.04] border border-white/10"
              >
                <div
                  className="font-mono text-[10px] uppercase tracking-[0.2em] mb-2"
                  style={{ color: project.accentColor }}
                >
                  Stage 0{idx + 1}
                </div>
                <div className="font-display text-lg font-medium text-white">
                  {node}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-black/30 border border-white/10 font-mono text-xs text-[#EAE5DC] overflow-x-auto whitespace-nowrap">
            {project.dataFlow}
          </div>
        </div>

        {/* Editorial Case Study Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="p-7 rounded-2xl bg-bg-card border border-border-subtle/80">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent-bronze mb-3">
              Overview &amp; Problem
            </h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              {project.overview}
            </p>
            <p className="text-text-secondary leading-relaxed">
              {project.whyIBuiltIt}
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-bg-card border border-border-subtle/80">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent-bronze mb-3">
              Architecture &amp; Hardest Hurdle
            </h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              {project.architecture}
            </p>
            <div className="p-4 rounded-xl bg-bg-secondary border border-border-subtle/60">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-tertiary mb-1">
                Engineering Hurdle
              </div>
              <p className="text-sm text-text-primary leading-relaxed">
                {project.hardestPart}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-16 border-b border-border-subtle/70">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-text-tertiary mb-4">
              Key Capabilities
            </h2>
            <ul className="space-y-3 text-sm text-text-secondary">
              {project.keyFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <span className="text-accent-bronze mt-0.5">✦</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-text-tertiary mb-4">
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.fullTech.map((t) => (
                <span
                  key={t}
                  className="px-3.5 py-1.5 rounded-full bg-bg-card border border-border-subtle font-mono text-xs text-text-primary"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Dennis-style Next Project Teaser */}
        <div className="pt-14 text-center">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-text-tertiary block mb-3">
            Next Case Study
          </span>
          <Link
            href={`/work/${nextProject.slug}`}
            className="group inline-flex flex-col items-center gap-2"
          >
            <span className="font-display text-3xl sm:text-5xl font-medium tracking-tight text-text-primary group-hover:text-accent-bronze transition-colors">
              {nextProject.name} →
            </span>
            <span className="font-mono text-xs text-text-secondary">
              {nextProject.badge} · {nextProject.techPreview.slice(0, 3).join(" · ")}
            </span>
          </Link>
        </div>
      </main>

      <Footer />
      <Chatbot />
      <CommandPalette />
    </>
  );
}
