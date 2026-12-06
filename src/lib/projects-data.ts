export interface ProjectItem {
  number: string;
  slug: string;
  name: string;
  tagline: string;
  badge: string;
  year: string;
  category: "backend" | "fullstack" | "systems";
  accentBg: string;
  accentColor: string;
  previewDomain: string;
  previewNodes: string[];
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

export const PROJECTS_DATA: ProjectItem[] = [
  {
    number: "01",
    slug: "releasetrace",
    name: "ReleaseTrace",
    tagline: "Release intelligence platform with memory, evidence & human control",
    badge: "Flagship Platform",
    year: "2026",
    category: "fullstack",
    accentBg: "#151922",
    accentColor: "#C5A46D",
    previewDomain: "release-trace-red.vercel.app",
    previewNodes: ["HMAC Webhook", "Hindsight Recall", "Groq + Zod Gate"],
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
    slug: "threatdesk",
    name: "ThreatDesk",
    tagline: "Enterprise Digital Risk Protection (DRP) for brand & impersonation monitoring",
    badge: "HacXLerate 2026",
    year: "2026",
    category: "systems",
    accentBg: "#1D1916",
    accentColor: "#D99B52",
    previewDomain: "drp-engine // python-3.13",
    previewNodes: ["Rule Scoring", "Regression Gate", "Chrome Evidence"],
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
    slug: "telsa",
    name: "Terai Law Students Association (TeLSA)",
    tagline: "Official organizational portal & editorial publishing CMS",
    badge: "Production CMS",
    year: "2025",
    category: "fullstack",
    accentBg: "#141D1B",
    accentColor: "#6EC4A7",
    previewDomain: "terailawassociation.org.np",
    previewNodes: ["Auth.js RBAC", "Editorial CMS", "Prisma + Postgres"],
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
    slug: "entertain-lawyers",
    name: "Entertain Lawyers",
    tagline: "Legal education directory & WordPress to Next.js migration",
    badge: "CMS Migration",
    year: "2025",
    category: "fullstack",
    accentBg: "#191722",
    accentColor: "#A994DF",
    previewDomain: "entertainlawyers.com",
    previewNodes: ["Cheerio ETL", "Prisma 6 Taxonomy", "Backblaze B2 S3"],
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
    liveDemo: "https://entertainlawyers.com",
  },
  {
    number: "05",
    slug: "diodescan",
    name: "DIODESCAN (SIH 2026)",
    tagline: "Passive AI cyber threat detection for unidirectional IP traffic",
    badge: "Hackathon Lead",
    year: "2026",
    category: "systems",
    accentBg: "#161D17",
    accentColor: "#78C984",
    previewDomain: "sih26145 // team-sudo",
    previewNodes: ["One-Way Tap", "Flow Extractor", "ML Classifier"],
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
    slug: "library-management-system",
    name: "Library Management System",
    tagline: "Academic inventory platform with strict role separation",
    badge: "Backend",
    year: "2025",
    category: "backend",
    accentBg: "#1E1815",
    accentColor: "#D6936B",
    previewDomain: "spring-boot // mysql-innodb",
    previewNodes: ["Session Filter", "REST Controller", "JPA InnoDB"],
    techPreview: ["Spring Boot", "Java", "MySQL", "REST API"],
    fullTech: [
      "Spring Boot",
      "Java",
      "MySQL",
      "JPA / Hibernate",
      "Docker",
      "REST API",
    ],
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
    slug: "edutrack",
    name: "EduTrack (Attendance Predictor)",
    tagline: "Timetable intelligence & 75% statutory detention calculator",
    badge: "Web App",
    year: "2025",
    category: "systems",
    accentBg: "#151B22",
    accentColor: "#6BA8DF",
    previewDomain: "offline-engine // zero-network",
    previewNodes: ["Timetable Matrix", "75% Solver", "OD Simulator"],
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
    slug: "smart-expense-tracker",
    name: "Smart Expense Tracker",
    tagline: "Personal finance analytics with MongoDB aggregations",
    badge: "API & Analytics",
    year: "2025",
    category: "backend",
    accentBg: "#151D19",
    accentColor: "#7AC89B",
    previewDomain: "smart-expense-tracker.onrender.com",
    previewNodes: ["Bearer JWT", "Mongo $group", "Chart.js Analytics"],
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
    slug: "shopease",
    name: "ShopEase",
    tagline: "Modular e-commerce store with HMAC payment verification",
    badge: "Full Stack",
    year: "2025",
    category: "fullstack",
    accentBg: "#1E181C",
    accentColor: "#DE86A9",
    previewDomain: "shopease-iota-nine.vercel.app",
    previewNodes: ["Cart State", "Razorpay Checkout", "HMAC Webhook"],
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
