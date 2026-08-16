import type { Transition, Variants } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1] as const;
export const EASE_SWIFT = [0.16, 1, 0.3, 1] as const;

export const DEFAULT_TRANSITION: Transition = {
  duration: 0.9,
  ease: EASE,
};

/** Container stagger for grouped reveals. */
export const stagger = (delay = 0.08, duration = 0.85): Transition => ({
  duration,
  ease: EASE,
  staggerChildren: delay,
  delayChildren: 0.1,
});

/** Fade + rise reveal used for sections, blocks and cards. */
export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
    filter: "blur(6px)",
  },
  visible: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: EASE,
      delay: custom,
    },
  }),
};

/** Line-by-line mask reveal for editorial headings. */
export const lineReveal: Variants = {
  hidden: { y: "110%" },
  visible: (custom: number = 0) => ({
    y: "0%",
    transition: { duration: 0.85, ease: EASE, delay: custom },
  }),
};

/** Word-by-word blur-to-sharp reveal for statement sections. */
export const wordReveal: Variants = {
  hidden: { opacity: 0, filter: "blur(8px)", y: 8 },
  visible: (custom: number = 0) => ({
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { duration: 0.7, ease: EASE, delay: custom },
  }),
};

/** Quiet, blur-free reveal for secondary blocks — stillness by design. */
export const softReveal: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE, delay: custom },
  }),
};