"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { SITE_CONFIG } from "@/lib/config";
import { useExperience } from "@/components/ExperienceContext";
import Magnetic from "@/components/Magnetic";

const NAV_LINKS = [
  { id: "projects", label: "Work" },
  { id: "about", label: "About" },
  { id: "skills", label: "Stack" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useExperience();
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      const y = window.scrollY;
      const past = y > 420;
      setScrolledPastHero((prev) => (prev !== past ? past : prev));
      if (progressBarRef.current) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
        progressBarRef.current.style.transform = `scaleX(${pct / 100})`;
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = ["hero", "about", "projects", "skills", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(id === "hero" ? "/" : `/#${id}`);
    }
  };

  const isOnHomeHero = pathname === "/" && !scrolledPastHero;
  const pillSurface = isOnHomeHero
    ? "bg-[#0B0B0E]/70 backdrop-blur-xl text-[#F8F8FA] border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
    : "bg-bg-glass backdrop-blur-xl text-text-primary border-border-subtle shadow-[var(--shadow-card)]";

  return (
    <>
      {/* ── Top Scroll Progress Hairline (GPU-composited scaleX) ── */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left bg-gradient-to-r from-[#71717A] to-[#FFFFFF] pointer-events-none will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />

      {/* ── Top Bar (Dennis-style "© Code by Amrit" + Minimal Links) ── */}
      <nav
        aria-label="Primary navigation"
        className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 md:px-10 py-3 sm:py-5 flex items-center justify-between pointer-events-none"
      >
        {/* Left: © Code by Amrit */}
        <Magnetic strength={0.25} className="pointer-events-auto">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("hero");
            }}
            className={`credit-swap inline-flex items-center gap-1.5 text-sm font-medium tracking-tight px-3.5 py-2 rounded-full border transition-colors ${
              isOnHomeHero ? "hover:border-white/50" : "hover:border-accent-bronze/50"
            } ${pillSurface}`}
          >
            <span className={`credit-copyright inline-block font-mono text-xs ${isOnHomeHero ? "text-[#D4D4D8]" : "text-accent-bronze"}`}>
              ©
            </span>
            <span className="relative overflow-hidden inline-flex w-[102px] h-5 items-center">
              <span className="credit-text-track inline-flex items-center whitespace-nowrap gap-6">
                <span>Code by Amrit</span>
                <span className="opacity-70">Amritesh Mishra</span>
              </span>
            </span>
          </a>
        </Magnetic>

        {/* Right: Clean Desktop Links + Controls */}
        <div className="pointer-events-auto flex items-center gap-2 md:gap-4">
          <div
            className={`hidden md:flex items-center gap-1 px-2 py-1 rounded-full border transition-colors ${pillSurface}`}
          >
            {NAV_LINKS.map((item) => (
              <Magnetic key={item.id} strength={0.2}>
                <button
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`relative px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors cursor-pointer ${
                    activeSection === item.id
                      ? "opacity-100"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.span
                      layoutId="top-nav-dot"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${
                        isOnHomeHero ? "bg-[#FFFFFF]" : "bg-accent-bronze"
                      }`}
                    />
                  )}
                </button>
              </Magnetic>
            ))}
          </div>

          {/* Theme Toggle with smooth spring icon morph */}
          <Magnetic strength={0.25}>
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className={`w-10 h-10 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                isOnHomeHero ? "hover:border-white/55" : "hover:border-accent-bronze/55"
              } ${pillSurface}`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -45, scale: 0.75 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.75 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="flex items-center justify-center"
                >
                  {theme === "light" ? (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="5" />
                      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                    </svg>
                  )}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </Magnetic>

          {/* Resume Pill (hidden on ultra-narrow < 400px since it's in the hero & drawer) */}
          <div className="hidden min-[400px]:inline-block">
            <Magnetic strength={0.2}>
              <a
                href={SITE_CONFIG.resume}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-fill-circle inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider hover:text-white border border-transparent transition-colors shadow-sm ${
                  isOnHomeHero
                    ? "bg-[#F8F8FA] text-[#09090B]"
                    : "bg-text-primary text-bg-primary"
                }`}
              >
                <span>Résumé</span>
                <span aria-hidden="true">↗</span>
              </a>
            </Magnetic>
          </div>

          {/* Dennis-style Floating Hamburger Menu Button */}
          <Magnetic strength={0.3}>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className={`md:hidden w-10 h-10 rounded-full flex flex-col items-center justify-center gap-1.5 border transition-colors cursor-pointer ${
                menuOpen
                  ? "bg-text-primary border-text-primary text-bg-primary"
                  : pillSurface
              }`}
            >
              <span
                className={`w-4 h-[1.5px] bg-current transition-transform duration-300 ${
                  menuOpen ? "rotate-45 translate-y-[3.5px]" : ""
                }`}
              />
              <span
                className={`w-4 h-[1.5px] bg-current transition-transform duration-300 ${
                  menuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
                }`}
              />
            </motion.button>
          </Magnetic>
        </div>
      </nav>

      {/* ── Dhiraj-style Scroll-Triggered Bottom Floating Pill Dock ── */}
      <AnimatePresence>
        {scrolledPastHero && (
          <motion.div
            key="floating-bottom-dock"
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="fixed bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-40 hidden lg:flex [@media(max-height:480px)]:hidden"
          >
            <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-[2rem] bg-bg-glass backdrop-blur-2xl border border-border-subtle shadow-[var(--shadow-hud)]">
              <button
                type="button"
                onClick={() => scrollTo("hero")}
                className="font-display font-bold text-sm tracking-tight text-text-primary px-3 py-1.5 cursor-pointer hover:opacity-75 transition-opacity"
              >
                Amrit.
              </button>

              <div className="h-4 w-px bg-border-subtle/60" />

              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={`relative px-3 py-1.5 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                      isActive
                        ? "text-bg-primary"
                        : "text-text-secondary hover:text-text-primary hover:bg-bg-tertiary/60"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="dock-active-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-text-primary"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}

              <div className="h-4 w-px bg-border-subtle/60" />

              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("open-sic-mundus"))}
                title="Command Palette (⌘K)"
                className="px-2.5 py-1.5 rounded-full text-xs font-mono text-text-secondary hover:text-text-primary hover:bg-bg-tertiary/60 transition-colors cursor-pointer"
              >
                ⌘K
              </button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => window.dispatchEvent(new Event("open-chatbot"))}
                className="px-3 py-1.5 rounded-full text-xs font-mono bg-text-primary/10 text-text-primary border border-border-subtle hover:bg-text-primary hover:text-bg-primary transition-colors cursor-pointer"
              >
                Ask AI
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Theme-Aware Frosted Glass Mobile Navigation Drawer ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50"
          >
            <div
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />
            <motion.aside
              aria-label="Mobile Navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              className="absolute top-0 right-0 h-full w-full max-w-sm bg-bg-glass-card backdrop-blur-2xl text-text-primary border-l border-border-subtle p-6 sm:p-10 [@media(max-height:460px)]:p-4 flex flex-col justify-between gap-6 [@media(max-height:460px)]:gap-3 overflow-y-auto shadow-hud"
            >
              <div>
                <div className="flex items-center justify-between border-b border-border-subtle pb-4 [@media(max-height:460px)]:pb-2 mb-6 sm:mb-8 [@media(max-height:460px)]:mb-3">
                  <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                    Navigation
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    className="text-xs font-mono uppercase tracking-wider text-text-secondary hover:text-text-primary cursor-pointer"
                  >
                    Close ✕
                  </button>
                </div>

                <ul className="space-y-3 sm:space-y-4 [@media(max-height:460px)]:space-y-1.5">
                  {[{ id: "hero", label: "Home" }, ...NAV_LINKS].map((item, idx) => (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 + idx * 0.045, type: "spring", stiffness: 300, damping: 24 }}
                    >
                      <button
                        type="button"
                        onClick={() => scrollTo(item.id)}
                        className="group flex items-center gap-3 text-2xl sm:text-3xl [@media(max-height:460px)]:text-xl font-display font-medium tracking-tight hover:text-text-secondary transition-colors cursor-pointer"
                      >
                        <span
                          className={`w-2 h-2 rounded-full bg-text-primary transition-transform ${
                            activeSection === item.id ? "scale-100" : "scale-0 group-hover:scale-100"
                          }`}
                        />
                        <span>{item.label}</span>
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 border-t border-border-subtle pt-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                    Quick Actions
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      window.dispatchEvent(new Event("open-chatbot"));
                    }}
                    className="text-xs font-mono text-text-primary hover:underline cursor-pointer"
                  >
                    Ask Amrit AI →
                  </button>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-text-secondary">
                  <a href={SITE_CONFIG.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-text-primary transition-colors">
                    GitHub
                  </a>
                  <a href={SITE_CONFIG.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-text-primary transition-colors">
                    LinkedIn
                  </a>
                  <a href={SITE_CONFIG.resume} target="_blank" rel="noopener noreferrer" className="hover:text-text-primary transition-colors">
                    Résumé PDF
                  </a>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
