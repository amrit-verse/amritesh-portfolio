"use client";

import { useState, useEffect, useRef } from "react";
import Magnetic from "@/components/Magnetic";
import { ScrollReveal } from "@/components/ScrollReveal";

interface Project {
  number: string;
  name: string;
  tagline: string;
  badge?: string;
  category: "backend" | "fullstack" | "systems";
  accentBg: string;
  techPreview: string[];
  fullTech: string[];
  showOffStat: string;
  overview: string;
  whyIBuiltIt: string;
  keyFeatures: string[];
  architecture: string;
  dataFlow: string;
  hardestPart: string;
  github?: string;
  liveDemo?: string;
}

const PROJECTS: Project[] = [
  {
    number: "01",
    name: "ReleaseTrace",
    tagline: "Release intelligence platform with memory, evidence & human control",
    badge: "Flagship Platform",
    category: "fullstack",
    accentBg: "#1A1E24",
    techPreview: ["Next.js 15.1", "TypeScript", "Hindsight Memory", "Inngest"],
    fullTech: [
      "Next.js 15.1",
      "TypeScript",
      "Prisma 6",
      "Neon PostgreSQL",
      "Inngest",
      "Groq",
      "Hindsight Cloud",
      "Zod",
      "Vitest + Playwright",
    ],
    showOffStat: "HMAC-SHA256 Telemetry · Persistent Memory · 101 Tests",
    overview:
      "A release intelligence agent that ingests HMAC-SHA256-signed deployment webhooks, recalls past release incidents from Hindsight Cloud memory, diffs environment configurations, and synthesizes a risk assessment with a Groq LLM — validated by Zod and gated behind human confirmation.",
    whyIBuiltIt:
      "Deployments fail the same way twice because nothing remembers the last incident. I wanted an agent that recalls prior release behavior before judging a new one, and refuses to guess when evidence is thin.",
    keyFeatures: [
      "Signed webhook ingestion (HMAC-SHA256) for deployment telemetry",
      "Persistent incident memory via Hindsight Cloud for cross-release recall",
      "Environment diffing with deterministic risk rules and abstention paths",
      "Groq LLM synthesis with Zod schema validation and human confirmation gate",
      "Event-driven background jobs on Inngest; 101 Vitest + Playwright tests",
    ],
    architecture:
      "Next.js 15.1 App Router with Prisma 6 on Neon PostgreSQL. Inngest handles event-driven evaluation; Groq produces the final report only after deterministic rules pass.",
    dataFlow:
      "CI/CD Webhook ──> HMAC Validator ──> Inngest Jobs ──> Hindsight Memory ──> Diff Engine ──> Groq + Zod ──> Human Gate",
    hardestPart:
      "Designing the abstention path: the agent must say 'insufficient evidence' instead of inventing a risk verdict when memory recall returns weak matches.",
    github: "https://github.com/amrit-verse/ReleaseTrace",
    liveDemo: "https://release-trace-red.vercel.app/dashboard",
  },
  {
    number: "02",
    name: "ThreatDesk",
    tagline: "Enterprise Digital Risk Protection (DRP) for brand & impersonation monitoring",
    badge: "HacXLerate 2026",
    category: "systems",
    accentBg: "#1E1B18",
    techPreview: ["Python 3.13", "PostgreSQL", "Deterministic Rules", "ML Gate"],
    fullTech: [
      "Python 3.13",
      "PostgreSQL",
      "Deterministic Scoring Engine",
      "Logistic Regression Evaluator",
      "Automated Evidence Capture",
    ],
    showOffStat: "ByteXL HacXLerate 2026 (Challenge 3) · Deterministic + ML",
    overview:
      "A Digital Risk Protection (DRP) platform built to detect brand impersonation, typosquatting domains, rogue mobile apps, and unauthorized social profiles without brittle black-box heuristics.",
    whyIBuiltIt:
      "Built for ByteXL HacXLerate 2026 (Challenge 3). Existing platforms rely on slow manual queues or AI calls that hallucinate false positives on legitimate corporate domains.",
    keyFeatures: [
      "Deterministic detection rules with negative scoring for verified defensive assets",
      "Zero-code-execution Python logistic regression evaluator with precomputed weights",
      "Strict pre-inference official brand asset exclusion gate",
      "Automated headless Chrome screenshot and evidentiary capture pipeline",
    ],
    architecture:
      "Modular Python backend with PostgreSQL persistence. Evaluates endpoint streams through deterministic scoring chains and a mathematical logistic regression evaluator.",
    dataFlow:
      "Monitored Endpoints ──> Deterministic Scoring ──> ML Risk Gate ──> Evidence Ledger ──> PostgreSQL",
    hardestPart:
      "Eliminating false positives on legitimate defensive domain registrations via negative-scoring rules and rigorous official asset allowlisting.",
  },
  {
    number: "03",
    name: "Terai Law Students Association (TeLSA)",
    tagline: "Official organizational portal & editorial publishing CMS",
    badge: "Production CMS",
    category: "fullstack",
    accentBg: "#161D1C",
    techPreview: ["Next.js 16", "Prisma", "PostgreSQL", "Auth.js"],
    fullTech: [
      "Next.js 16",
      "React 19",
      "Prisma ORM",
      "PostgreSQL",
      "Auth.js (v5)",
      "Tailwind CSS",
      "Cloudinary",
    ],
    showOffStat: "Live at terailawassociation.org.np · Role-Based Portal",
    overview:
      "A full-stack web portal built for a real law students association, replacing chaotic WhatsApp groups with a unified hub for member profiles, event notices, and student legal publications.",
    whyIBuiltIt:
      "The student association was tracking members on spreadsheets and sharing article drafts over chat. They needed a single portal for submissions, review, and publishing.",
    keyFeatures: [
      "Role-based permissions (Super Admin, Admin, Member, Guest)",
      "Content management for events, notices, and student publications",
      "Study material and legal research sections",
      "Member directory replacing spreadsheet rosters",
    ],
    architecture:
      "Next.js App Router backed by PostgreSQL via Prisma ORM, Cloudinary asset processing, and Auth.js v5 RBAC.",
    dataFlow:
      "Client Browser ──> Next.js App Router ──> Auth.js RBAC ──> Prisma ORM ──> PostgreSQL + Cloudinary",
    hardestPart:
      "Enforcing role-based authorization cleanly inside Next.js Server Actions so non-admin members cannot alter publication states.",
    github: "https://github.com/amrit-verse/telsa-website",
    liveDemo: "https://terailawassociation.org.np",
  },
  {
    number: "04",
    name: "Entertain Lawyers",
    tagline: "Legal education directory & WordPress to Next.js migration",
    badge: "CMS Migration",
    category: "fullstack",
    accentBg: "#1D1B22",
    techPreview: ["Next.js 16", "Prisma 6", "PostgreSQL", "Backblaze B2"],
    fullTech: [
      "Next.js 16",
      "React 19",
      "Prisma 6",
      "PostgreSQL",
      "Auth.js (v5)",
      "Backblaze B2 (S3)",
      "Upstash Redis",
      "Cheerio",
    ],
    showOffStat: "WordPress ETL Migration · Backblaze B2 · Upstash Redis",
    overview:
      "A structured legal resource repository and full-scale architectural migration from a legacy WordPress site to a typed Next.js 16, PostgreSQL, and Backblaze B2 cloud storage architecture.",
    whyIBuiltIt:
      "The legacy WordPress platform suffered from database bloat, slow loads, and fragile plugins. I built automated ETL scripts to migrate course taxonomies into a clean relational schema.",
    keyFeatures: [
      "Automated ETL migration scripts extracting and sanitizing legacy WordPress data",
      "Hierarchical study taxonomy for legal semesters and subjects",
      "Backblaze B2 cloud storage via AWS S3 SDK for document downloads",
      "Upstash Redis rate-limiting and caching for high-traffic endpoints",
    ],
    architecture:
      "Next.js 16 App Router backed by PostgreSQL via Prisma 6, Cheerio ETL staging, and Backblaze B2 S3 storage.",
    dataFlow:
      "Legacy WordPress ──> Custom ETL Script ──> Prisma 6 Models ──> PostgreSQL + Backblaze B2",
    hardestPart:
      "Reconciling inconsistent WordPress category hierarchies and repairing malformed HTML during ETL staging without breaking relational links.",
    github: "https://github.com/entertain-lawyers/site",
    liveDemo: "https://entertainlawyers.vercel.app",
  },
  {
    number: "05",
    name: "DIODESCAN (SIH 2026)",
    tagline: "Passive AI cyber threat detection for unidirectional IP traffic",
    badge: "Hackathon",
    category: "systems",
    accentBg: "#1B1E1B",
    techPreview: ["Python", "Traffic Analysis", "Flow Extraction", "ML"],
    fullTech: [
      "Python",
      "Network Flow Analysis",
      "Statistical Feature Extraction",
      "Machine Learning Models",
    ],
    showOffStat: "Team Leader (Team Sudo) · SIH26145 · NTRO Challenge",
    overview:
      "A passive network monitoring architecture submitted for Smart India Hackathon 2026 (Problem Statement SIH26145) by Team Sudo, where I served as Team Leader.",
    whyIBuiltIt:
      "Unidirectional data diodes physically allow traffic in only one direction, making active scanning impossible. We designed a passive pipeline to inspect passing packet flows silently.",
    keyFeatures: [
      "Passive one-way flow observation with zero network footprint",
      "Flow-level statistical feature extraction (timing variance, size distributions)",
      "AI/ML threat classification for anomalous and encrypted patterns",
      "Threat severity confidence scoring and forensic reporting",
    ],
    architecture:
      "Observes one-way network traffic inside an isolated monitoring environment, extracts flow-level vectors, and classifies anomalies.",
    dataFlow:
      "Unidirectional Traffic ──> Passive Flow Extraction ──> Feature Vector ──> ML Classifier ──> Evidence Report",
    hardestPart:
      "Extracting behavioral indicators from unidirectional streams where return ACKs and two-way handshakes cannot be observed.",
  },
  {
    number: "06",
    name: "Library Management System",
    tagline: "Academic inventory platform with strict role separation",
    badge: "Backend",
    category: "backend",
    accentBg: "#1F1A17",
    techPreview: ["Spring Boot", "Java", "MySQL", "REST API"],
    fullTech: ["Spring Boot", "Java", "MySQL", "JPA / Hibernate", "Docker", "REST API"],
    showOffStat: "ACID Transactions · Spring Boot · Session Auth",
    overview:
      "A Java backend handling book inventory, automated loan tracking, and strict authorization boundaries between college librarians and students.",
    whyIBuiltIt:
      "My primary deep-dive into enterprise backend engineering with Java and Spring Boot, focusing on strict database consistency.",
    keyFeatures: [
      "Role-based permissions separating librarian CRUD actions from student searches",
      "Automated checkout tracking and return timestamp auditing",
      "Fast catalog search across title, author, and ISBN",
      "Session-based authentication with role-scoped dashboards",
    ],
    architecture:
      "Spring Boot application communicating with normalized MySQL via JPA/Hibernate, containerized with Docker.",
    dataFlow:
      "Client Request ──> Session Auth Filter ──> Spring REST Controller ──> JPA Transactions ──> MySQL",
    hardestPart:
      "Preventing concurrent checkout race conditions on the last physical copy using database transactions and inventory constraints.",
    github: "https://github.com/amrit-verse/Library-Management-System",
  },
  {
    number: "07",
    name: "EduTrack (Attendance Predictor)",
    tagline: "Timetable intelligence & 75% statutory detention calculator",
    badge: "Web App",
    category: "systems",
    accentBg: "#171C21",
    techPreview: ["JavaScript", "Timetable Engine", "OD Simulator", "Offline"],
    fullTech: [
      "JavaScript",
      "HTML5",
      "CSS3",
      "Timetable Algorithm",
      "Leave/OD Simulator",
      "Local Storage",
    ],
    showOffStat: "Instant Client-Side Engine · Zero Network Calls",
    overview:
      "An academic attendance intelligence tool that parses college timetables and semester dates to calculate safe bunk margins, On-Duty (OD) buffers, and recovery feasibility.",
    whyIBuiltIt:
      "Anna University detains students below 75% attendance. The official portal only shows past percentages, leaving students guessing their safe margin.",
    keyFeatures: [
      "Automatic class timetable parser calculating remaining hours per subject",
      "Statutory 75% detention prediction with safe absence buffer",
      "On-Duty (OD) simulator testing absences before applying",
      "Instant client-side computation with zero network calls",
    ],
    architecture:
      "Pure client-side computational engine in modular JavaScript computing calendar matrices and lab block hours in memory.",
    dataFlow:
      "Timetable Matrix ──> Client Memory Engine ──> 75% Detention Algorithm ──> Buffer Trajectory",
    hardestPart:
      "Handling odd/even 3-hour lab blocks, unexpected institutional holidays, and computing the exact mathematical inflection point.",
    github: "https://github.com/amrit-verse/The_Attendence_Predictor",
  },
  {
    number: "08",
    name: "Smart Expense Tracker",
    tagline: "Personal finance analytics with MongoDB aggregations",
    badge: "API & Analytics",
    category: "backend",
    accentBg: "#161E19",
    techPreview: ["Node.js", "Express", "MongoDB", "Chart.js"],
    fullTech: [
      "Node.js",
      "Express.js",
      "MongoDB Aggregations",
      "JWT Bearer Auth",
      "Chart.js",
      "REST API",
    ],
    showOffStat: "Server-Side Aggregation Pipelines · Bearer JWT",
    overview:
      "A personal finance API and dashboard calculating real-time spending breakdowns using MongoDB aggregation pipelines rather than client-side loops.",
    whyIBuiltIt:
      "Built to master how financial apps run analytical queries over thousands of receipts without exhausting backend memory.",
    keyFeatures: [
      "Multi-stage MongoDB aggregation pipelines for weekly/monthly category sums",
      "JWT authentication via Bearer-token middleware",
      "Dynamic Chart.js trajectory visualizations",
      "Transaction CRUD with category-wise summaries",
    ],
    architecture:
      "Express backend exposing REST endpoints backed by MongoDB ($group, $match, $project) aggregation pipelines.",
    dataFlow:
      "Express REST ──> Bearer JWT Middleware ──> MongoDB Aggregations ──> Chart.js View",
    hardestPart:
      "Structuring aggregation pipelines to execute on indexed date fields instead of full-collection scans.",
    github: "https://github.com/amrit-verse/smart-expense-tracker",
    liveDemo: "https://smart-expense-tracker-d4wt.onrender.com",
  },
  {
    number: "09",
    name: "ShopEase",
    tagline: "Modular e-commerce store with HMAC payment verification",
    badge: "Full Stack",
    category: "fullstack",
    accentBg: "#1E191B",
    techPreview: ["React + TS", "Express", "MongoDB", "Razorpay"],
    fullTech: [
      "React (Vite)",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Razorpay API",
    ],
    showOffStat: "Razorpay HMAC Signature Verification · Cart State Machine",
    overview:
      "A full-featured digital storefront with category browsing, persistent cart state, and end-to-end Razorpay payment checkout verification.",
    whyIBuiltIt:
      "Built to understand how payment gateways and shopping carts behave when network calls drop mid-checkout.",
    keyFeatures: [
      "Dynamic product catalog with filtering and search",
      "Persistent shopping cart across browser reloads",
      "Razorpay checkout with HMAC-SHA256 signature verification",
      "Seller inventory management dashboard",
    ],
    architecture:
      "TypeScript React (Vite) frontend talking to an Express REST API with MongoDB persistence and Razorpay webhooks.",
    dataFlow:
      "React Cart ──> Express API ──> Razorpay Checkout ──> HMAC Verification ──> Idempotent Write ──> MongoDB",
    hardestPart:
      "Handling payment idempotency so closed tabs after payment still fulfill the order once without duplicates.",
    github: "https://github.com/amrit-verse/shopease",
    liveDemo: "https://shopease-iota-nine.vercel.app",
  },
];

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const [filter, setFilter] = useState<"all" | "fullstack" | "systems" | "backend">("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleSelectProject = (e: Event) => {
      const custom = e as CustomEvent<string>;
      const found = PROJECTS.find((p) => p.number === custom.detail);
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

  const filtered = PROJECTS.filter((p) =>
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
              02 // Recent Work
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-text-primary">
              Selected Engineering Builds
            </h2>
          </div>

          {showAll && (
            <div className="flex flex-wrap gap-2">
              {[
                { key: "all", label: `All (${PROJECTS.length})` },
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
                  {project.badge || "Engineering Build"}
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

      {/* ── Dennis-style Floating Cursor Preview Card (Desktop only) ── */}
      {hoveredProject && (
        <div
          aria-hidden="true"
          className="hidden lg:flex fixed z-30 pointer-events-none w-80 rounded-2xl p-6 flex-col justify-between shadow-2xl border border-white/15 text-[#F1EEE8] transition-opacity duration-200"
          style={{
            backgroundColor: hoveredProject.accentBg,
            left: `${cursorPos.x}px`,
            top: `${cursorPos.y}px`,
            transform: "translate(-50%, -55%)",
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C8058]">
              {hoveredProject.number} {"//"} {hoveredProject.badge}
            </span>
            <span className="w-12 h-12 rounded-full bg-[#9C8058] text-white font-mono text-[11px] flex items-center justify-center shadow-lg">
              View
            </span>
          </div>

          <div className="my-4">
            <p className="text-sm leading-relaxed text-[#F1EEE8]/90 line-clamp-3">
              {hoveredProject.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {hoveredProject.techPreview.slice(0, 3).map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded-full bg-white/10 font-mono text-[10px] text-[#F1EEE8]/85"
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
              {showAll ? "↑" : PROJECTS.length}
            </span>
          </button>
        </Magnetic>
      </div>

      {/* ── Case Study Deep-Dive Modal (Only when clicked) ── */}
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

            <div className="pt-5 border-t border-border-subtle/70 flex flex-wrap items-center gap-3">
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
          </div>
        </div>
      )}
    </section>
  );
}
