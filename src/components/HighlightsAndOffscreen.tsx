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
  { key: "Kernel", value: "Linux 6.12 LTS x86_64" },
  { key: "Virtualization", value: "QEMU / KVM · virbr0 NAT Lab" },
  { key: "Primary Stack", value: "TypeScript, Next.js, Node, Spring Boot, Python" },
  { key: "Databases", value: "PostgreSQL (Prisma), MySQL InnoDB, MongoDB" },
  { key: "Focus", value: "Backend Architecture · Release AI · DRP Security" },
];

export default function HighlightsAndOffscreen() {
  return (
    <section
      id="highlights"
      className="relative py-16 md:py-24 px-6 md:px-12 max-w-[1440px] mx-auto border-t border-border-subtle/70"
    >
      {/* Honors & Proofs */}
      <ScrollReveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-accent-bronze mb-3">
              03B {"//"} Recognition &amp; Proofs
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {HONORS.map((item, i) => (
          <ScrollReveal key={item.title} delay={i * 75}>
            <div className="h-full p-7 rounded-2xl bg-bg-card/85 border border-border-subtle/80 hover:border-border-hover transition-colors flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[11px] text-accent-bronze">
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
                      className="font-mono text-xs text-accent-bronze hover:text-text-primary transition-colors"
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
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-6">
          {/* Beyond the Keyboard */}
          <div className="p-8 rounded-2xl bg-bg-card/85 border border-border-subtle/80 flex flex-col justify-between">
            <div>
              <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-accent-bronze mb-3">
                Off Screen {"//"} Beyond the Keyboard
              </span>
              <h3 className="font-display text-2xl font-medium text-text-primary mb-4">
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
            <div className="pt-5 mt-6 border-t border-border-subtle/60 flex items-center justify-between font-mono text-xs text-text-tertiary">
              <span>Rautahat &amp; Kathmandu → Chennai</span>
              <span className="text-accent-bronze">Curiosity-Driven</span>
            </div>
          </div>

          {/* Authentic Terminal $ fastfetch Card */}
          <div className="p-7 rounded-2xl bg-[#11141B] text-[#F4F1EA] border border-white/10 shadow-xl flex flex-col justify-between font-mono">
            <div>
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                  <span className="ml-2 text-xs text-[#949DA8]">
                    amrit@debian13:~
                  </span>
                </div>
                <span className="text-[11px] text-[#C5A46D]">$ fastfetch</span>
              </div>

              <div className="space-y-2.5 text-xs sm:text-[13px]">
                {FASTFETCH_ROWS.map((row) => (
                  <div
                    key={row.key}
                    className="grid grid-cols-[120px_1fr] sm:grid-cols-[145px_1fr] gap-3 items-baseline"
                  >
                    <span className="text-[#C5A46D]">{row.key}:</span>
                    <span className="text-[#EAE5DC]/90">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 mt-6 border-t border-white/10 flex items-center justify-between text-[11px] text-[#677280]">
              <span>Static Verified Hardware &amp; OS Specs</span>
              <span className="text-emerald-400">● Ready</span>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
