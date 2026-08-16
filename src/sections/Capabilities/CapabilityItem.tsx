import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Capability } from "../../data/capabilities";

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
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_right,rgba(201,242,77,0.045)_0%,transparent_60%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        aria-hidden="true"
      />

      <div className="relative grid items-center gap-4 md:grid-cols-[auto_1fr_auto] md:gap-8">
        <motion.span
          animate={{ x: hovered ? 10 : 0, color: hovered ? "#c9f24d" : "#5d6b7a" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mono hidden font-sans text-sm tracking-[0.2em] md:block"
        >
          {capability.index}
        </motion.span>

        <motion.div
          animate={{ x: hovered ? 10 : 0 }}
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
          <motion.span
            animate={{ rotate: hovered ? 45 : 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-steel transition-colors group-hover:text-lime"
            aria-hidden="true"
          >
            <ArrowUpRight className="h-6 w-6" strokeWidth={1.5} />
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}