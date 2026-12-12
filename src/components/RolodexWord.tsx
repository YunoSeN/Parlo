import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { DUR_UI, EASE_EDITORIAL } from "../lib/motion";

export interface RolodexWordProps {
  words: string[];
  intervalMs?: number;
  className?: string;
}

/**
 * RolodexWord — Crisp Masked Baseline Transition
 * Uses AnimatePresence mode="wait" so outgoing and incoming words never overlap.
 */
export function RolodexWord({
  words,
  intervalMs = 3000,
  className = "",
}: RolodexWordProps) {
  const safeWords = words.length > 0 ? words : [""];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (safeWords.length <= 1 || paused) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % safeWords.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs, paused, safeWords.length]);

  const activeWord = safeWords[index % safeWords.length];

  return (
    <span
      className={`inline-block align-baseline overflow-hidden pb-[0.06em] -mb-[0.06em] ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-live="polite"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={`${index}-${activeWord}`}
          className="inline-block"
          initial={
            prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: "0.45em" }
          }
          animate={{ opacity: 1, y: "0em" }}
          exit={
            prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: "-0.45em" }
          }
          transition={{ duration: DUR_UI, ease: EASE_EDITORIAL }}
        >
          {activeWord}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default RolodexWord;
