import { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { PIPELINE_STAGES } from "../../data/research";
import { cn } from "../../lib/utils";

function StageNode({ active, done }: { active: boolean; done: boolean }) {
  return (
    <span
      className={cn(
        "relative z-10 block h-4 w-4 rounded-full border transition-colors duration-500",
        done
          ? "border-lime bg-lime shadow-[0_0_14px_rgba(201,242,77,0.7)]"
          : active
            ? "border-lime bg-ink shadow-[0_0_14px_rgba(201,242,77,0.45)]"
            : "border-white/25 bg-ink",
      )}
    >
      {active && !done && <span className="pulse-ring absolute inset-0" />}
    </span>
  );
}

export function ResearchTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.5"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActiveIndex(Math.min(PIPELINE_STAGES.length - 1, Math.floor(v * PIPELINE_STAGES.length)));
  });

  const progressScale = reduceMotion ? undefined : scrollYProgress;

  return (
    <div ref={ref} className="relative">
      {/* Desktop rail */}
      <div aria-hidden="true" className="absolute left-0 right-0 top-[7px] hidden h-px bg-white/10 md:block" />
      <motion.div
        aria-hidden="true"
        className="absolute left-0 right-0 top-[7px] hidden h-px origin-left bg-gradient-to-r from-lime/80 to-teal/80 md:block"
        style={progressScale ? { scaleX: progressScale } : { scaleX: 1 }}
      />
      {/* Mobile rail */}
      <div aria-hidden="true" className="absolute bottom-4 left-[7px] top-2 w-px bg-white/10 md:hidden" />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-4 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-lime/80 to-teal/80 md:hidden"
        style={progressScale ? { scaleY: progressScale } : { scaleY: 1 }}
      />

      <div className="flex flex-col gap-0 md:grid md:grid-cols-5 md:gap-8">
        {PIPELINE_STAGES.map((stage, i) => {
          const complete = i < activeIndex;
          const active = i === activeIndex;
          const done = complete || active;

          return (
            <div key={stage.index} className="relative flex gap-6 pb-10 md:block md:pb-0">
              <div className="relative pt-1 md:block">
                <StageNode active={active} done={done} />
              </div>
              <div className={cn("transition-all duration-500 md:pt-12", done ? "opacity-100" : "opacity-45")}>
                <span className={cn("mono font-sans text-[11px] tracking-[0.24em] transition-colors duration-500", done ? "text-lime" : "text-fog")}>
                  {stage.index}
                </span>
                <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-mist">
                  {stage.title}
                </h3>
                <p className="mt-2 max-w-[240px] text-sm leading-relaxed text-steel">
                  {stage.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}