import { SITE_CONFIG } from "@/lib/config";
import { ScrollReveal } from "@/components/ScrollReveal";

const HONORS = [
  {
    tag: "SIH 2026 · NTRO",
    title: "Team Leader — Team Sudo",
    detail:
      "Led DIODESCAN (SIH26145), designing a zero-footprint passive threat classifier for unidirectional IP data diodes.",
    badge: "Leadership",
  },
  {
    tag: "ByteXL HacXLerate 2026",
    title: "ThreatDesk DRP Architect",
    detail:
      "Built deterministic scoring rules + logistic-regression gating eliminating brand asset false positives.",
    badge: "Security",
  },
  {
    tag: "Verified Profiles",
    title: "TryHackMe & HackerRank",
    detail:
      "Active hands-on security labs, penetration testing paths, and algorithmic Java/Python certifications.",
    links: [
      { label: "TryHackMe ↗", href: SITE_CONFIG.links.tryhackme },
      { label: "HackerRank ↗", href: SITE_CONFIG.links.hackerrank },
    ],
    badge: "Credentials",
  },
];

const FASTFETCH_ROWS = [
  { key: "OS", value: "Debian GNU/Linux 13 (trixie)" },
  { key: "Hardware", value: "AMD Ryzen 7 7735U · 16 GB DDR4" },
  { key: "Kernel", value: "Linux 6.12 LTS x86_64" },
  { key: "Virtualization", value: "QEMU / KVM · virbr0 (192.168.122.0/24)" },
  { key: "Primary Stack", value: "TypeScript, Next.js 16, Node, Spring Boot, Python 3.13" },
  { key: "Databases", value: "PostgreSQL (Prisma 6), MySQL InnoDB, MongoDB" },
  { key: "Focus", value: "Backend Architecture · Release AI · DRP Security" },
];

export default function HighlightsAndOffscreen() {
  return (
    <section
      id="highlights"
      className="relative py-14 sm:py-16 md:py-24 px-4 sm:px-8 md:px-12 max-w-[1520px] mx-auto border-t border-border-subtle/70"
    >
      {/* Honors & Proofs */}
      <ScrollReveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-text-secondary mb-3">
              <span className="text-accent-copper font-semibold">03B</span> {"//"} Recognition &amp; Proofs
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-text-primary">
              Hackathons &amp; Verified Practice
            </h2>
          </div>
          <p className="text-sm text-text-secondary max-w-md">
            Leadership in national cybersecurity challenges and verifiable daily
            engineering practice.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 mb-12 sm:mb-16">
        {HONORS.map((item, i) => (
          <ScrollReveal key={item.title} delay={i * 75}>
            <div className="glass-card h-full p-5 sm:p-7 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[11px] text-accent-glacier">
                    {item.tag}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-bg-secondary border border-border-subtle font-mono text-[10px] text-text-secondary">
                    {item.badge}
                  </span>
                </div>
                <h3 className="font-display text-lg font-medium text-text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {item.detail}
                </p>
              </div>

              {item.links && (
                <div className="pt-4 mt-5 border-t border-border-subtle/60 flex flex-wrap gap-4">
                  {item.links.map((lnk) => (
                    <a
                      key={lnk.href}
                      href={lnk.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-text-primary hover:text-accent-copper transition-colors"
                    >
                      {lnk.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Off Screen & Workstation fastfetch */}
      <ScrollReveal delay={100}>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-5 sm:gap-6">
          {/* Beyond the Keyboard */}
          <div className="glass-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between">
            <div>
              <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-text-secondary mb-3">
                <span className="text-accent-glacier">Off Screen</span> {"//"} Beyond the Keyboard
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-medium text-text-primary mb-4">
                From Nepal to systems engineering in Chennai.
              </h3>
              <p className="text-sm md:text-base text-text-secondary leading-relaxed mb-4">
                My path started in Nepal at fourteen—taking apart desktop
                hardware, breaking Linux installs at midnight, and learning how
                processes, filesystems, and packets behave underneath abstractions.
              </p>
              <p className="text-sm text-text-secondary leading-relaxed">
                Outside coursework, I spend evenings refining developer tools,
                competing in security challenges, and automating tedious academic
                workflows for my peers.
              </p>
            </div>
            <div className="pt-5 mt-6 border-t border-border-subtle/60 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-text-tertiary">
              <span>Rautahat &amp; Kathmandu → Chennai</span>
              <span className="text-accent-copper">Curiosity-Driven</span>
            </div>
          </div>

          {/* Authentic Terminal $ fastfetch Card */}
          <div className="p-5 sm:p-7 rounded-2xl bg-[#0B0B0E]/92 backdrop-blur-xl text-[#F8F8FA] border border-white/15 shadow-[0_24px_50px_-14px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.1)] flex flex-col justify-between font-mono">
            <div>
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-accent-copper/85 shrink-0" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#60A5FA]/85 shrink-0" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#34D399]/85 shrink-0" />
                  <span className="ml-2 text-xs text-[#A1A1AA] truncate">
                    amrit@debian13:~
                  </span>
                </div>
                <span className="text-[11px] text-[#60A5FA] shrink-0">$ fastfetch</span>
              </div>

              <div className="space-y-2.5 text-xs sm:text-[13px]">
                {FASTFETCH_ROWS.map((row) => (
                  <div
                    key={row.key}
                    className="grid grid-cols-1 min-[380px]:grid-cols-[105px_1fr] sm:grid-cols-[145px_1fr] gap-0.5 min-[380px]:gap-3 items-baseline"
                  >
                    <span className="text-[#60A5FA]">{row.key}:</span>
                    <span className="text-[#F8F8FA]/90 break-words">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 mt-6 border-t border-white/10 flex items-center justify-between text-[11px] text-[#71717A]">
              <span>Static Verified Hardware &amp; OS Specs</span>
              <span className="text-[#34D399]">● Ready</span>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
