import { ScrollReveal } from "@/components/ScrollReveal";

const TIMELINE = [
  {
    period: "2025 — 2029",
    badge: "Current",
    location: "Chennai, India",
    title: "B.E. Computer Science & Engineering",
    institution: "Excel Engineering College (Anna University)",
    metrics: "CGPA: 8.88 / 10.00 · 2nd Year",
    current: true,
  },
  {
    period: "2022 — 2024",
    location: "Kathmandu, Nepal",
    title: "+2 Higher Secondary — Science (PCM)",
    institution: "Xavier International Secondary School",
    metrics: "GPA: 3.27 / 4.00 · Physics, Chemistry & Math",
    current: false,
  },
  {
    period: "2020 — 2022",
    location: "Rautahat, Nepal",
    title: "Secondary Education Examination (SEE)",
    institution: "Jana Jyoti Secondary School",
    metrics: "GPA: 3.60 / 4.00 · Math & General Science",
    current: false,
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-12 max-w-[1520px] mx-auto border-t border-border-subtle/70"
      aria-labelledby="education-title"
    >
      <ScrollReveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-text-secondary mb-3">
              <span className="text-accent-copper font-semibold">04</span> {"//"} Credentials
            </span>
            <h2
              id="education-title"
              className="font-display text-3xl md:text-5xl font-medium tracking-tight text-text-primary"
            >
              Education &amp; Academic Record
            </h2>
          </div>
          <p className="text-sm text-text-secondary max-w-md">
            Academic foundation from Kathmandu, Nepal to Computer Science
            Engineering at Anna University, Chennai.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
        {TIMELINE.map((item, i) => (
          <ScrollReveal key={item.title} delay={i * 80}>
            <div className="glass-card h-full p-5 sm:p-7 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-0.5 rounded-full border ${
                      item.current
                        ? "bg-text-primary text-bg-primary border-transparent font-semibold"
                        : "bg-bg-secondary border-border-subtle text-text-secondary"
                    }`}
                  >
                    {item.current && (
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald" aria-hidden="true" />
                    )}
                    {item.period}
                    {item.badge ? ` · ${item.badge}` : ""}
                  </span>
                  <span className="font-mono text-[11px] text-text-tertiary">
                    {item.location}
                  </span>
                </div>

                <h3 className="font-display text-lg font-medium text-text-primary mb-1">
                  {item.title}
                </h3>
                <p className="text-xs font-mono text-text-secondary mb-5">
                  {item.institution}
                </p>
              </div>

              <div className="pt-4 border-t border-border-subtle/60">
                <p className="text-xs font-mono text-text-primary">
                  {item.metrics}
                </p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
