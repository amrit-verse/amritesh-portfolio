"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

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

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 1100);

    return () => {
      clearTimeout(showTimer);
      clearInterval(interval);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          onClick={() => setVisible(false)}
          initial={{ y: 0 }}
          exit={{ y: "-105%" }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#141517] text-[#F1EEE8] cursor-pointer"
        >
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.14 }}
            className="flex items-center gap-3.5 select-none"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#C5A46D] animate-pulse" />
            <span className="font-display text-3xl sm:text-5xl font-medium tracking-tight">
              {GREETINGS[index]}
            </span>
          </motion.div>

          {/* Curved bottom curtain */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[99%] w-[140%] h-24 rounded-b-[100%] bg-[#141517]" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
