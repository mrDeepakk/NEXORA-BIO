import { motion, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { useMousePosition } from "../../hooks/useMousePosition";

/** Soft radial glow that trails the pointer. Desktop pointers only. */
function CursorGlow() {
  const isFinePointer = useMediaQuery("(pointer: fine)");
  const reduceMotion = useReducedMotion();
  const { x: px, y: py } = useMousePosition();
  const [enabled, setEnabled] = useState(false);
  const x = useSpring(px, { stiffness: 60, damping: 18, mass: 0.6 });
  const y = useSpring(py, { stiffness: 60, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (!isFinePointer || reduceMotion) return;
    setEnabled(true);
  }, [isFinePointer, reduceMotion]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[1] hidden h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full lg:block"
      style={{ x, y }}
    >
      <div className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(201,242,77,0.06)_0%,rgba(94,230,208,0.03)_35%,transparent_65%)]" />
    </motion.div>
  );
}

/** Fixed atmospheric background layer shared across all sections. */
function PageBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-ink" />
      <div className="absolute inset-0 tech-grid opacity-60" />
      <div className="absolute -top-40 left-1/2 h-[720px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(94,230,208,0.05)_0%,transparent_60%)]" />
      <div className="absolute top-1/3 -right-64 h-[700px] w-[700px] rounded-full bg-[radial-gradient(circle,rgba(201,242,77,0.04)_0%,transparent_65%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,11,0)_0%,rgba(5,7,11,0.55)_100%)]" />
    </div>
  );
}

export function PageWrapper({ children }: { children: ReactNode }) {
  return (
    <>
      <PageBackground />
      <CursorGlow />
      <div className="film-grain" aria-hidden="true" />
      <main className="relative z-10">{children}</main>
    </>
  );
}