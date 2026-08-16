import { Suspense, lazy, useState } from "react";
import { motion } from "framer-motion";
import { WebGLBoundary } from "../../components/scientific/WebGLBoundary";
import { StaticMolecular } from "../../components/scientific/StaticMolecular";
import { supportsWebGL } from "../../lib/webgl";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useIsMobile } from "../../hooks/useIsMobile";
import { HeroContent } from "./HeroContent";
import { HeroMetadata } from "./HeroMetadata";

const MolecularScene = lazy(() =>
  import("../../components/scientific/MolecularScene").then((m) => ({
    default: m.MolecularScene,
  })),
);

export function Hero() {
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const [webglSupported] = useState(() => supportsWebGL());
  const [, smoothScroll] = useScrollProgress();

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-svh items-center overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute -top-32 left-1/4 h-[480px] w-[680px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(94,230,208,0.07)_0%,transparent_65%)]" />
        <div className="absolute bottom-0 right-1/5 h-[380px] w-[540px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,242,77,0.05)_0%,transparent_65%)]" />
      </motion.div>

      <div
        className="pointer-events-none absolute inset-0 opacity-50 lg:left-[38%] lg:opacity-100"
        aria-hidden="true"
      >
        {webglSupported ? (
          <WebGLBoundary fallback={<StaticMolecular className="h-full w-full opacity-60" />}>
            <Suspense fallback={null}>
              <MolecularScene
                scrollProgress={smoothScroll}
                reduceMotion={reduceMotion}
                dprCap={isMobile ? 1.4 : 1.75}
              />
            </Suspense>
          </WebGLBoundary>
        ) : (
          <StaticMolecular className="h-full w-full opacity-60" />
        )}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 py-32 md:px-10 lg:px-14 lg:py-28">
        <div className="lg:max-w-[58%]">
          <HeroContent />
        </div>
      </div>

      <div className="absolute bottom-28 right-6 z-10 hidden lg:block lg:right-14">
        <HeroMetadata />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        className="absolute bottom-7 left-6 z-10 hidden items-center gap-3 md:flex lg:left-14"
        aria-hidden="true"
      >
        <span className="font-sans text-[9px] uppercase tracking-[0.3em] text-fog">Scroll</span>
        <span className="relative h-px w-16 bg-white/15">
          <motion.span
            className="absolute inset-y-0 left-0 w-1/2 bg-lime/70"
            animate={reduceMotion ? undefined : { x: [0, 64] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}