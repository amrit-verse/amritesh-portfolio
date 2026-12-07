import { ScrollReveal } from '@/components/ScrollReveal';
import ProjectCard3D from '@/components/ProjectCard3D';

const focusCards = [
  {
    title: 'Backend & Database Systems',
    tag: 'APIs · Schemas',
    points: [
      'Type-safe services in Next.js 16, Node.js/Express, Python 3.13, and Spring Boot.',
      'PostgreSQL (Prisma 6), MySQL InnoDB ACID transactions, MongoDB aggregations & Backblaze B2 S3.'
    ],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 22h14a2 2 0 0 0 2-2V7.5L14.5 2H6a2 2 0 0 0-2 2v4" />
        <polyline points="14 2 14 8 20 8" />
        <path d="M2 15h10" />
        <path d="M2 18h10" />
      </svg>
    ),
  },
  {
    title: 'Debian 13 Workstation',
    tag: 'Ryzen 7 · Linux 6.12',
    points: [
      'Debian GNU/Linux 13 (Trixie) daily driver on AMD Ryzen 7 7735U with 16 GB DDR4.',
      'Custom systemd units, Bash workflow automation, process inspection & Git dotfiles.'
    ],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="4 17 10 11 4 5" />
        <line x1="12" y1="19" x2="20" y2="19" />
      </svg>
    ),
  },
  {
    title: 'QEMU/KVM Security Lab',
    tag: 'virbr0 · 192.168.122.0/24',
    points: [
      'Isolated Debian 13 guest VMs on QEMU/KVM virbr0 NAT bridge kept separate from host OS.',
      'Defensive port auditing with Nmap 7.95 & Wireshark packet dissection in virtual testbeds.'
    ],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: 'Release AI & Risk Defense',
    tag: 'ReleaseTrace · DRP',
    points: [
      'ReleaseTrace: HMAC webhooks, Hindsight Cloud memory & Groq + Zod gate (101 passing tests).',
      'ThreatDesk & DIODESCAN: deterministic DRP rules, ML gating & passive diode flow inspection.'
    ],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
      </svg>
    ),
  },
];

export default function CurrentFocus() {
  return (
    <section
      id="focus"
      className="scroll-mt-24 py-10 sm:py-14 rounded-3xl glass-card border border-border-subtle"
      aria-label="Systems Lab and Environment"
    >
      <div className="w-full px-5 sm:px-8 lg:px-10">
        <ScrollReveal>
          <div className="mb-8 sm:mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="section-number mb-2 flex items-center gap-2 text-xs font-mono tracking-wider text-text-secondary">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald" />
                <span className="text-accent-copper font-semibold">03C</span> {"//"} SYSTEMS LAB &amp; WORKSTATION
              </p>
              <h2 className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-text-primary">
                Environment, Virtual Lab &amp; Core Pillars
              </h2>
            </div>
            <p className="text-text-secondary text-xs sm:text-sm max-w-md leading-relaxed">
              Verified hardware, isolated hypervisor networking, and production stack behind my engineering work.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 reveal-stagger">
          {focusCards.map((card, index) => {
            const roleAccent =
              index === 0 || index === 1
                ? "text-accent-glacier"
                : index === 2
                ? "text-accent-emerald"
                : "text-accent-copper";
            const bulletAccent =
              index === 0 || index === 1
                ? "bg-accent-glacier"
                : index === 2
                ? "bg-accent-emerald"
                : "bg-accent-copper";
            return (
            <ScrollReveal key={card.title} delay={index * 80}>
              <ProjectCard3D intensity={4} className="h-full">
              <div className="corner-hud glass-card h-full p-5 sm:p-6 rounded-2xl transition-colors flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className={`w-10 h-10 rounded-lg border border-border-subtle bg-bg-secondary/90 ${roleAccent} flex items-center justify-center shrink-0`}>
                      {card.icon}
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-border-subtle bg-bg-secondary/90 text-text-secondary truncate">
                      {card.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-display font-semibold text-text-primary mb-3">
                    {card.title}
                  </h3>
                  <ul className="space-y-2.5 text-xs font-mono text-text-secondary leading-relaxed">
                    {card.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${bulletAccent} mt-1.5 shrink-0 opacity-85`} aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              </ProjectCard3D>
            </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
