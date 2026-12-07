"use client";

import { useEffect, useRef } from "react";

const GREETINGS = [
  { text: "Hello", lang: "English" },
  { text: "नमस्कार", lang: "नेपाली · Nepali" },
  { text: "प्रणाम", lang: "मैथिली · Maithili" },
  { text: "नमस्ते", lang: "हिन्दी · Hindi" },
  { text: "Bonjour", lang: "Français" },
  { text: "Amrit.", lang: "Portfolio" },
];

const STEP_MS = 155;
const HOLD_FINAL_MS = 230;
const EXIT_MS = 540;

export default function Preloader() {
  const curtainRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const langRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const state = html.getAttribute("data-preloader");

    if (state !== "on") {
      html.setAttribute("data-preloader", "done");
      return;
    }

    sessionStorage.setItem("amrit_preloader_seen", "1");

    let rafId = 0;
    let exitTimer = 0;
    let doneTimer = 0;
    let startedAt = 0;
    let lastStep = -1;
    let dismissed = false;

    const finishExit = () => {
      if (dismissed) return;
      dismissed = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      html.setAttribute("data-preloader", "exiting");
      doneTimer = window.setTimeout(() => {
        html.setAttribute("data-preloader", "done");
      }, EXIT_MS);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") finishExit();
    };
    window.addEventListener("keydown", onKeyDown, { passive: true });

    const tick = (now: number) => {
      if (dismissed) return;
      if (!startedAt) startedAt = now;

      const elapsed = now - startedAt;
      const step = Math.min(GREETINGS.length - 1, Math.floor(elapsed / STEP_MS));

      if (step !== lastStep) {
        lastStep = step;
        const current = GREETINGS[step];
        if (wordRef.current) wordRef.current.textContent = current.text;
        if (langRef.current) langRef.current.textContent = current.lang;
      }

      const totalShowMs = (GREETINGS.length - 1) * STEP_MS + HOLD_FINAL_MS;
      if (elapsed >= totalShowMs) {
        finishExit();
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    // Safety fallback in case RAF is throttled in a background tab
    exitTimer = window.setTimeout(
      finishExit,
      (GREETINGS.length - 1) * STEP_MS + HOLD_FINAL_MS + 120
    );

    const curtain = curtainRef.current;
    const handleClick = () => finishExit();
    curtain?.addEventListener("click", handleClick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener("keydown", onKeyDown);
      curtain?.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="preloader-curtain fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060607] text-[#F8F8FA] cursor-pointer px-4 select-none"
    >
      <div className="flex items-center gap-3 sm:gap-4">
        <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] shadow-[0_0_10px_rgba(52,211,153,0.65)] shrink-0" />
        <span
          ref={wordRef}
          className="font-display text-[clamp(2rem,7vw,3.5rem)] leading-[1.3] font-medium tracking-tight text-center py-1"
        >
          {GREETINGS[0].text}
        </span>
      </div>
      <span
        ref={langRef}
        className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#8CA7C4]"
      >
        {GREETINGS[0].lang}
      </span>

      {/* Lightweight GPU curved bottom curtain */}
      <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[99.5%] w-[125%] h-14 sm:h-20 rounded-b-[100%] bg-[#060607]" />
    </div>
  );
}
