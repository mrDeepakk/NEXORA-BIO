import { useReducedMotion, useScroll, useSpring, type MotionValue } from "framer-motion";

/** Returns [raw scrollYProgress, smoothed scrollYProgress]. */
export function useScrollProgress(): [MotionValue<number>, MotionValue<number>] {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 55,
    damping: 22,
    mass: 0.4,
  });
  return reduceMotion ? [scrollYProgress, scrollYProgress] : [scrollYProgress, smooth];
}