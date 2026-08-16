import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Capability } from "../../data/capabilities";
import { cn } from "../../lib/utils";

interface CapabilityItemProps {
  capability: Capability;
}

export function CapabilityItem({ capability }: CapabilityItemProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative cursor-default border-t border-white/[0.08] py-7 md:py-9"
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-lime/50 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100",
        )}
      />

      <div className="relative grid items-center gap-4 md:grid-cols-[auto_1fr_auto] md:gap-8">
        <motion.span
          animate={{ x: hovered ? 8 : 0, color: hovered ? "#c9f24d" : "#5d6b7a" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mono hidden font-sans text-sm tracking-[0.2em] md:block"
        >
          {capability.index}
        </motion.span>

        <motion.div
          animate={{ x: hovered ? 8 : 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3 className="font-display text-[clamp(1.7rem,3.4vw,2.6rem)] font-medium uppercase tracking-[-0.01em] text-mist transition-colors duration-500 group-hover:text-lime">
            {capability.title}
          </h3>

          <motion.div
            initial={false}
            animate={{ height: hovered ? "auto" : 0, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pt-3 text-[15px] leading-relaxed text-steel">
              {capability.description}
            </p>
          </motion.div>
        </motion.div>

        <div className="flex items-center justify-between gap-6 md:flex-col md:items-end md:justify-center">
          <span className="flex gap-2 font-sans text-[9px] uppercase tracking-[0.22em] text-fog">
            {capability.keywords.map((keyword, i) => (
              <span key={keyword} className={i === 0 ? "text-lime/80" : undefined}>
                {keyword}
              </span>
            ))}
          </span>
          <ArrowUpRight
            className="h-6 w-6 text-steel transition-colors duration-300 group-hover:text-lime"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>
      </div>
    </motion.div>
  );
}