import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { TriquetraIcon } from "@/components/CommandPalette";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background radial gradient glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-accent-bronze/10 blur-[120px] pointer-events-none" 
        aria-hidden="true"
      />

      <div className="max-w-md w-full relative z-10 text-center">
        {/* Brand Header */}
        <div className="flex justify-center mb-6">
          <BrandMark size="lg" />
        </div>

        <div className="corner-hud p-8 rounded-2xl bg-bg-card border border-border-subtle shadow-2xl mb-8">
          <p className="text-xs font-mono tracking-widest text-accent-bronze uppercase mb-2 flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-bronze animate-ping" />
            404 // CARRIER LOST
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold font-display tracking-tight text-text-primary mb-4">
            Route Not Found
          </h1>
          <p className="text-sm text-text-secondary leading-relaxed mb-6 font-sans">
            The requested coordinate in this engineering archive does not exist or has shifted across timeline cycles.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-text-primary text-bg-primary font-mono font-semibold text-xs hover:opacity-90 transition-all active:scale-95 shadow-lg shadow-black/20"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              <span>Return to Origin</span>
            </Link>
            <Link
              href="/#projects"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-bg-secondary border border-border-subtle text-text-primary font-mono text-xs hover:border-accent-bronze/60 hover:text-accent-bronze transition-all active:scale-95"
            >
              <span>Explore Projects</span>
            </Link>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs font-mono text-text-secondary">
          <TriquetraIcon className="w-3.5 h-3.5 text-accent-bronze" />
          <span>&ldquo;Der Anfang ist das Ende und das Ende ist der Anfang&rdquo;</span>
        </div>
      </div>
    </div>
  );
}
