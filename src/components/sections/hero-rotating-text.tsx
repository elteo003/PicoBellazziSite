"use client";

import { heroRotatingPhrases } from "@/lib/content";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const ease = [0.16, 1, 0.3, 1] as const;
const INTERVAL_MS = 4000;

const phraseClass =
  "text-display-hero-rotate block text-balance font-display font-light text-ink";

const enter = {
  opacity: 0,
  y: 18,
  filter: "blur(8px)",
};

const center = {
  opacity: 1,
  y: 0,
  filter: "blur(0px)",
};

const exit = {
  opacity: 0,
  y: -14,
  filter: "blur(6px)",
};

const transition = {
  duration: 0.48,
  ease,
};

export function HeroRotatingText() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const phrase = heroRotatingPhrases[index];

  useEffect(() => {
    if (reduce) return;

    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % heroRotatingPhrases.length);
    }, INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [reduce]);

  if (reduce) {
    return (
      <div className="hero-rotate-slot">
        <span className={phraseClass}>{heroRotatingPhrases[0]}</span>
      </div>
    );
  }

  return (
    <div
      className="hero-rotate-slot relative"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={phrase}
          className={phraseClass}
          initial={enter}
          animate={center}
          exit={exit}
          transition={transition}
        >
          {phrase}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
