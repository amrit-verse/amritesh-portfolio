"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useSpring } from "motion/react";

interface MagneticProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

export default function Magnetic({
  children,
  strength = 0.35,
  className = "",
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  const x = useSpring(0, { stiffness: 320, damping: 22, mass: 0.5 });
  const y = useSpring(0, { stiffness: 320, damping: 22, mass: 0.5 });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (!reduced && !coarse) {
      const t = setTimeout(() => setEnabled(true), 0);
      return () => clearTimeout(t);
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    x.set((e.clientX - (left + width / 2)) * strength);
    y.set((e.clientY - (top + height / 2)) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={enabled ? { scale: 0.96 } : undefined}
      className={`inline-block ${className}`}
      style={{ x, y }}
    >
      {children}
    </motion.div>
  );
}
