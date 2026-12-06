"use client";

import { useEffect, useState } from "react";

const GREETINGS = [
  "Hello",
  "नमस्ते",
  "Bonjour",
  "Hola",
  "Ciao",
  "Amrit.",
];

export default function Preloader() {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("amrit_preloader_seen");
    if (reduced || seen) return;

    const showTimer = setTimeout(() => {
      setVisible(true);
    }, 0);
    sessionStorage.setItem("amrit_preloader_seen", "1");

    const interval = setInterval(() => {
      setIndex((prev) => {
        if (prev >= GREETINGS.length - 1) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 150);

    const exitTimer = setTimeout(() => {
      setExiting(true);
    }, 1050);

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 1750);

    return () => {
      clearTimeout(showTimer);
      clearInterval(interval);
      clearTimeout(exitTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      onClick={() => setExiting(true)}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#141517] text-[#F1EEE8] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
    >
      <div className="flex items-center gap-3.5 select-none">
        <span className="w-2.5 h-2.5 rounded-full bg-[#9C8058] animate-pulse" />
        <span className="font-display text-3xl sm:text-5xl font-medium tracking-tight">
          {GREETINGS[index]}
        </span>
      </div>

      {/* Dennis-style curved bottom curtain */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 top-[99%] w-[140%] h-28 rounded-b-[100%] bg-[#141517] transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          exiting ? "h-0" : "h-28"
        }`}
      />
    </div>
  );
}
