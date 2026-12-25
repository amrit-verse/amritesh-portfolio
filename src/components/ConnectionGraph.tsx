'use client';

import { useState, useId } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ScrollReveal } from '@/components/ScrollReveal';
import ProjectCard3D from '@/components/ProjectCard3D';
import { useExperience } from '@/components/ExperienceContext';

interface GraphNode {
  id: string;
  label: string;
  category: 'language' | 'system' | 'build' | 'proof';
  x: number;
  y: number;
  description: string;
  details: string;
  jumpLink?: string;
  jumpLabel?: string;
}

interface GraphLink {
  source: string;
  target: string;
}

const NODES: GraphNode[] = [
  // Column 1: Languages & Core Foundations (x: 120)
  {
    id: 'ts',
    label: 'TypeScript',
    category: 'language',
    x: 120,
    y: 90,
    description: 'Strict contracts, Zod schemas & Prisma ORM models',
    details: 'Primary full-stack language driving ReleaseTrace, TeLSA CMS, and Entertain Lawyers migrations.',
    jumpLink: '#skills',
    jumpLabel: 'View Tech Stack ↑',
  },
  {
    id: 'py',
    label: 'Python 3.13',
    category: 'language',
    x: 120,
    y: 215,
    description: 'Deterministic DRP rules & flow feature extraction',
    details: 'Powers ThreatDesk risk scoring, logistic regression risk gating, and DIODESCAN packet classification.',
    jumpLink: '#skills',
    jumpLabel: 'View Tech Stack ↑',
  },
  {
    id: 'java',
    label: 'Java · SQL',
    category: 'language',
    x: 120,
    y: 340,
    description: 'Spring Boot REST & ACID database transactions',
    details: 'Drives JPA/Hibernate inventory locking in Library Management and CS core coursework.',
    jumpLink: '/work/library-management-system',
    jumpLabel: 'Inspect Library CMS →',
  },

  // Column 2: Systems, Workstation & Runtime (x: 410)
  {
    id: 'debian',
    label: 'Debian 13',
    category: 'system',
    x: 410,
    y: 85,
    description: 'AMD Ryzen 7 7735U · 16 GB DDR4 daily driver',
    details: 'Runs Debian GNU/Linux 13 (Trixie) on Linux 6.12 LTS with systemd automation and versioned dotfiles.',
    jumpLink: '#highlights',
    jumpLabel: 'View $ fastfetch Specs ↓',
  },
  {
    id: 'qemu',
    label: 'QEMU / KVM',
    category: 'system',
    x: 410,
    y: 215,
    description: 'virbr0 NAT lab (192.168.122.0/24)',
    details: 'Isolated Debian guest VMs for defensive Nmap 7.95 auditing and Wireshark packet inspection away from host OS.',
    jumpLink: '#focus',
    jumpLabel: 'View Systems Lab ↓',
  },
  {
    id: 'docker',
    label: 'Postgres · Docker',
    category: 'system',
    x: 410,
    y: 340,
    description: 'Containerized DBs, Prisma 6 & Redis/B2 S3',
    details: 'Hosts PostgreSQL, MySQL InnoDB, MongoDB aggregations, and isolated service containers across platforms.',
    jumpLink: '#focus',
    jumpLabel: 'View Systems Lab ↓',
  },

  // Column 3: Verified Engineering Builds (x: 715)
  {
    id: 'releasetrace',
    label: 'ReleaseTrace',
    category: 'build',
    x: 715,
    y: 70,
    description: 'Dual-store release intelligence engine (101 tests)',
    details: 'HMAC-SHA256 webhooks, Inngest jobs, Hindsight Cloud recall, and Groq + Zod synthesis with human control.',
    jumpLink: '/work/releasetrace',
    jumpLabel: 'Open Case Study →',
  },
  {
    id: 'threatdesk',
    label: 'ThreatDesk DRP',
    category: 'build',
    x: 715,
    y: 170,
    description: 'Brand impersonation & typosquatting detection',
    details: 'Negative-scoring defensive asset rules + precomputed Python regression evaluator (HacXLerate 2026).',
    jumpLink: '/work/threatdesk',
    jumpLabel: 'Open Case Study →',
  },
  {
    id: 'telsa',
    label: 'TeLSA · Lawyers',
    category: 'build',
    x: 715,
    y: 270,
    description: 'Live production CMS portals & WordPress ETL',
    details: 'Next.js 16, Auth.js v5 RBAC, Prisma 6, Backblaze B2 S3 storage & Upstash Redis caching in production.',
    jumpLink: '/work/telsa',
    jumpLabel: 'Open Case Study →',
  },
  {
    id: 'diodescan',
    label: 'DIODESCAN',
    category: 'build',
    x: 715,
    y: 370,
    description: 'Passive unidirectional IP threat classifier',
    details: 'Inspects one-way hardware data diode streams using timing variance & statistical flow vectors (SIH26145).',
    jumpLink: '/work/diodescan',
    jumpLabel: 'Open Case Study →',
  },

  // Column 4: Credentials & Verified Outcomes (x: 990)
  {
    id: 'sih',
    label: 'SIH 2026 · NTRO',
    category: 'proof',
    x: 990,
    y: 105,
    description: 'Team Leader (Team Sudo) — Challenge SIH26145',
    details: 'Led team architecture design for passive unidirectional anomaly detection under NTRO problem constraints.',
    jumpLink: '#highlights',
    jumpLabel: 'View Honors ↓',
  },
  {
    id: 'security',
    label: 'TryHackMe · Lab',
    category: 'proof',
    x: 990,
    y: 225,
    description: 'Hands-on pentest labs & DRP challenge proof',
    details: 'Verified TryHackMe & HackerRank practice combined with HacXLerate 2026 Digital Risk Protection build.',
    jumpLink: '#highlights',
    jumpLabel: 'View Profiles ↓',
  },
  {
    id: 'cgpa',
    label: '8.88 CGPA',
    category: 'proof',
    x: 990,
    y: 345,
    description: 'B.E. CSE (2025–2029) · Anna University',
    details: '8.88 / 10.00 cumulative GPA across core computer science, Java DBMS/SQL, and systems fundamentals.',
    jumpLink: '#education',
    jumpLabel: 'View Academic Record ↓',
  },
];

const LINKS: GraphLink[] = [
  { source: 'ts', target: 'releasetrace' },
  { source: 'ts', target: 'telsa' },
  { source: 'py', target: 'threatdesk' },
  { source: 'py', target: 'diodescan' },
  { source: 'java', target: 'docker' },
  { source: 'java', target: 'cgpa' },
  { source: 'debian', target: 'qemu' },
  { source: 'debian', target: 'docker' },
  { source: 'qemu', target: 'threatdesk' },
  { source: 'qemu', target: 'diodescan' },
  { source: 'qemu', target: 'security' },
  { source: 'docker', target: 'releasetrace' },
  { source: 'docker', target: 'telsa' },
  { source: 'threatdesk', target: 'security' },
  { source: 'diodescan', target: 'sih' },
];

export default function ConnectionGraph() {
  const { theme, renderMode } = useExperience();
  const [selectedId, setSelectedId] = useState<string>('releasetrace');
  const [viewMode, setViewMode] = useState<'graph' | 'list'>('graph');
  const [filterCategory, setFilterCategory] = useState<'all' | 'language' | 'system' | 'build' | 'proof'>('all');
  const gradientId = useId();

  const selectedNode = NODES.find((n) => n.id === selectedId) || NODES[0];

  const incomingNodes = LINKS.filter((l) => l.target === selectedId)
    .map((l) => NODES.find((n) => n.id === l.source))
    .filter((n): n is GraphNode => Boolean(n));

  const outgoingNodes = LINKS.filter((l) => l.source === selectedId)
    .map((l) => NODES.find((n) => n.id === l.target))
    .filter((n): n is GraphNode => Boolean(n));

  const connectedNodeIds = new Set<string>([
    ...incomingNodes.map((n) => n.id),
    ...outgoingNodes.map((n) => n.id),
  ]);

  const isDark = theme === 'dark';
  const getCategoryColor = (cat: GraphNode['category']) => {
    switch (cat) {
      case 'language':
        return isDark ? '#60A5FA' : '#1D4ED8'; // Sapphire Cobalt
      case 'system':
        return isDark ? '#E4E4E7' : '#27272A'; // Neutral Platinum / Charcoal
      case 'build':
        return isDark ? '#CE5E52' : '#8B2C22'; // Kiln Red Brick
      case 'proof':
        return isDark ? '#34D399' : '#059669'; // Emerald
    }
  };

  const getCategoryLabel = (cat: GraphNode['category']) => {
    switch (cat) {
      case 'language':
        return 'Language & Foundation';
      case 'system':
        return 'Systems & Infrastructure';
      case 'build':
        return 'Engineering Build';
      case 'proof':
        return 'Verified Proof';
    }
  };

  return (
    <section id="graph" className="scroll-mt-24 py-10 sm:py-14 bg-transparent transition-colors" aria-label="Interactive Systems Connection Graph">
      <div className="w-full">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6 sm:mb-8">
            <div>
              <p className="section-number text-text-secondary">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-glacier" />
                <span className="text-accent-copper font-semibold">03B</span> {"//"} ARCHITECTURE CONNECTION GRAPH
              </p>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-text-primary tracking-tight mb-2">
                How Foundations, Systems &amp; Builds Interconnect
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary max-w-xl leading-relaxed">
                Select any node to trace verified dependencies from programming languages and Debian/KVM labs to shipped software and credentials.
              </p>
            </div>

            {/* View Mode Toggle */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-xl glass-card p-1 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setViewMode('graph')}
                  className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                    viewMode === 'graph'
                      ? 'bg-text-primary text-bg-primary font-semibold shadow-sm'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                  aria-pressed={viewMode === 'graph'}
                >
                  Graph View
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-text-primary text-bg-primary font-semibold shadow-sm'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                  aria-pressed={viewMode === 'list'}
                >
                  List View
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Category Filters Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-4 no-scrollbar text-xs font-mono">
          {(['all', 'language', 'system', 'build', 'proof'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl border transition-all shrink-0 capitalize cursor-pointer ${
                filterCategory === cat
                  ? 'border-text-primary bg-text-primary text-bg-primary font-semibold shadow-sm'
                  : 'glass-card text-text-secondary hover:text-text-primary'
              }`}
            >
              {cat === 'all' ? 'All Interconnections' : `${cat}s`}
            </button>
          ))}
        </div>

        {/* Visual Graph View */}
        {viewMode === 'graph' ? (
          <div className={`corner-hud glass-card p-3 sm:p-6 relative overflow-hidden rounded-2xl mb-6 transition-all ${
            renderMode === '3d'
              ? isDark
                ? 'shadow-[0_24px_60px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.12)]'
                : 'shadow-[0_20px_50px_rgba(9,9,11,0.10),inset_0_1px_0_rgba(255,255,255,0.9)]'
              : ''
          }`}>
            <div className="sm:hidden flex items-center justify-between gap-2 text-[10px] font-mono text-text-tertiary pb-2 mb-1 border-b border-border-subtle/50">
              <span className="whitespace-nowrap">← Swipe diagram</span>
              <span className="whitespace-nowrap">Tap List View</span>
            </div>
            <div className="w-full overflow-x-auto no-scrollbar">
              <svg
                viewBox="0 0 1110 430"
                className="w-full min-w-[660px] h-auto select-none"
                role="img"
                aria-label="Interactive graph of technologies, systems, builds, and credentials"
              >
              <defs>
                <linearGradient id={`${gradientId}-line`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={isDark ? '#60A5FA' : '#1D4ED8'} stopOpacity="0.95" />
                  <stop offset="55%" stopColor={isDark ? '#CE5E52' : '#8B2C22'} stopOpacity="0.95" />
                  <stop offset="100%" stopColor={isDark ? '#34D399' : '#059669'} stopOpacity="0.95" />
                </linearGradient>
              </defs>

              {/* Background Reference Grid & Column Guidelines */}
              <g opacity={isDark ? 0.16 : 0.24}>
                <line x1="265" y1="20" x2="265" y2="410" stroke={isDark ? '#27272A' : '#CBD0DA'} strokeDasharray="4 4" />
                <line x1="560" y1="20" x2="560" y2="410" stroke={isDark ? '#27272A' : '#CBD0DA'} strokeDasharray="4 4" />
                <line x1="855" y1="20" x2="855" y2="410" stroke={isDark ? '#27272A' : '#CBD0DA'} strokeDasharray="4 4" />
              </g>

              {/* Column Category Headers */}
              <g opacity="0.78" className="font-mono text-[9px] uppercase tracking-wider" fill={isDark ? '#A1A1AA' : '#484852'}>
                <text x="120" y="24" textAnchor="middle">01 // FOUNDATIONS</text>
                <text x="410" y="24" textAnchor="middle">02 // SYSTEMS &amp; LAB</text>
                <text x="715" y="24" textAnchor="middle">03 // PLATFORMS</text>
                <text x="990" y="24" textAnchor="middle">04 // VERIFIED PROOF</text>
              </g>

              {/* Graph Edges */}
              {LINKS.map((link) => {
                const sourceNode = NODES.find((n) => n.id === link.source);
                const targetNode = NODES.find((n) => n.id === link.target);
                if (!sourceNode || !targetNode) return null;

                const isConnected =
                  link.source === selectedId || link.target === selectedId;

                const isFiltered =
                  filterCategory === 'all' ||
                  sourceNode.category === filterCategory ||
                  targetNode.category === filterCategory;

                return (
                  <path
                    key={`${link.source}-${link.target}`}
                    d={`M ${sourceNode.x} ${sourceNode.y} C ${sourceNode.x + (targetNode.x - sourceNode.x) * 0.45} ${sourceNode.y}, ${targetNode.x - (targetNode.x - sourceNode.x) * 0.45} ${targetNode.y}, ${targetNode.x} ${targetNode.y}`}
                    fill="none"
                    stroke={
                      isConnected
                        ? `url(#${gradientId}-line)`
                        : isDark ? '#27272A' : '#C8CCD6'
                    }
                    strokeWidth={isConnected ? 2.5 : 1.2}
                    strokeDasharray={isConnected ? undefined : '3 3'}
                    opacity={!isFiltered ? 0.08 : isConnected ? 1 : 0.45}
                    className={isConnected ? 'graph-edge-active transition-all duration-300' : 'transition-all duration-300'}
                  />
                );
              })}

              {/* Graph Nodes */}
              {NODES.map((node) => {
                const isSelected = node.id === selectedId;
                const isConnected = connectedNodeIds.has(node.id);
                const isFiltered = filterCategory === 'all' || node.category === filterCategory;

                const baseColor = getCategoryColor(node.category);

                return (
                  <g
                    key={node.id}
                    tabIndex={0}
                    role="button"
                    aria-label={`${node.label} (${getCategoryLabel(node.category)})`}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(node.id);
                      }
                    }}
                    className="graph-node cursor-pointer focus:outline-none transition-all duration-300"
                    opacity={!isFiltered ? 0.15 : 1}
                  >
                    {/* Active highlight aura */}
                    {isSelected && (
                      <>
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={33}
                          fill={baseColor}
                          opacity={0.14}
                          className="animate-pulse"
                        />
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={27}
                          fill="none"
                          stroke={baseColor}
                          strokeOpacity={0.5}
                          strokeWidth={1}
                        />
                      </>
                    )}

                    {/* Node Background */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? 21 : isConnected ? 18 : 16}
                      fill={isDark ? '#121216' : '#FFFFFF'}
                      stroke={
                        isSelected
                          ? baseColor
                          : isConnected
                          ? baseColor
                          : isDark ? '#2E2E36' : '#CBD0DA'
                      }
                      strokeOpacity={isSelected ? 1 : isConnected ? 0.65 : 1}
                      strokeWidth={isSelected ? 2.5 : isConnected ? 1.8 : 1.5}
                      className="transition-all duration-300"
                    />

                    {/* Node Core Dot */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? 6 : 4}
                      fill={baseColor}
                    />

                    {/* Node Label Pill Background */}
                    <rect
                      x={node.x - 58}
                      y={node.y + 24}
                      width={116}
                      height={19}
                      rx={9.5}
                      fill={isDark ? '#09090B' : '#FFFFFF'}
                      fillOpacity={0.9}
                      stroke={isSelected ? baseColor : isDark ? '#27272A' : '#E4E4E7'}
                      strokeOpacity={isSelected ? 0.55 : 1}
                      strokeWidth={0.75}
                      className="pointer-events-none"
                    />

                    {/* Node Label */}
                    <text
                      x={node.x}
                      y={node.y + 37}
                      textAnchor="middle"
                      fill={isSelected ? (isDark ? '#F8F8FA' : '#09090B') : isConnected ? (isDark ? '#E4E4E7' : '#18181B') : (isDark ? '#A1A1AA' : '#484852')}
                      fontSize="10"
                      fontFamily="var(--font-mono)"
                      fontWeight={isSelected ? '700' : '500'}
                      className="pointer-events-none transition-colors"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
              </svg>
            </div>
          </div>
        ) : (
          /* Accessible List View Fallback */
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            {NODES.filter((n) => filterCategory === 'all' || n.category === filterCategory).map((node) => (
              <motion.button
                key={node.id}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedId(node.id)}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer glass-card ${
                  selectedId === node.id
                    ? 'border-text-primary ring-1 ring-text-primary/25'
                    : 'border-border-subtle hover:border-border-hover'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-text-primary truncate">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: getCategoryColor(node.category) }} />
                    {node.label}
                  </span>
                  <span className="text-[10px] font-mono text-text-secondary shrink-0">{getCategoryLabel(node.category).split(' ')[0]}</span>
                </div>
                <p className="text-xs text-text-secondary font-mono line-clamp-2">{node.description}</p>
              </motion.button>
            ))}
          </div>
        )}

        {/* Selected Node Telemetry HUD Card with Smooth AnimatePresence Crossfade */}
        <ProjectCard3D intensity={3}>
        <div className="corner-hud glass-card p-5 sm:p-6 rounded-2xl overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedNode.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border-subtle">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase px-2 py-0.5 rounded bg-bg-secondary border border-border-subtle text-text-primary">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: getCategoryColor(selectedNode.category) }} />
                      {getCategoryLabel(selectedNode.category)}
                    </span>
                    <span className="text-xs font-mono text-text-secondary">
                      {connectedNodeIds.size} {connectedNodeIds.size === 1 ? 'link' : 'links'}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-text-primary">
                    {selectedNode.label}
                  </h3>
                </div>

                {selectedNode.jumpLink && selectedNode.jumpLabel && (
                  <a
                    href={selectedNode.jumpLink}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-bg-secondary/90 border border-border-subtle text-xs font-mono text-text-primary hover:border-accent-copper transition-colors self-start md:self-auto shadow-sm"
                  >
                    <span>{selectedNode.jumpLabel}</span>
                  </a>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-4 py-4 text-xs font-mono border-b border-border-subtle/70">
                <div>
                  <p className="text-text-tertiary uppercase mb-1">Core Role</p>
                  <p className="text-text-primary leading-relaxed">{selectedNode.description}</p>
                </div>
                <div>
                  <p className="text-text-tertiary uppercase mb-1">Verified System Integration</p>
                  <p className="text-text-secondary leading-relaxed">{selectedNode.details}</p>
                </div>
              </div>

              {/* Interactive Upstream / Downstream Dependency Chips */}
              <div className="grid sm:grid-cols-2 gap-4 pt-4 text-xs font-mono">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-text-tertiary mb-2">
                    Built On / Fed By ({incomingNodes.length})
                  </p>
                  {incomingNodes.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {incomingNodes.map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => setSelectedId(n.id)}
                          className="px-2.5 py-1 rounded-lg bg-bg-secondary/90 border border-border-subtle hover:border-text-primary text-text-primary transition-colors cursor-pointer"
                        >
                          ← {n.label}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <span className="text-text-tertiary">Foundational layer</span>
                  )}
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-text-tertiary mb-2">
                    Powers / Feeds Into ({outgoingNodes.length})
                  </p>
                  {outgoingNodes.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {outgoingNodes.map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => setSelectedId(n.id)}
                          className="px-2.5 py-1 rounded-lg bg-bg-secondary/90 border border-border-subtle hover:border-text-primary text-text-primary transition-colors cursor-pointer"
                        >
                          {n.label} →
                        </button>
                      ))}
                    </div>
                  ) : (
                    <span className="text-text-tertiary">Verified terminal proof</span>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        </ProjectCard3D>
      </div>
    </section>
  );
}
