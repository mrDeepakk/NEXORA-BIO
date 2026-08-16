import { motion } from "framer-motion";
import { HERO_METADATA } from "../../data/site";
import { EASE } from "../../lib/motion";

export function HeroMetadata() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay: 1.25 }}
      className="hidden md:block"
      aria-hidden="true"
    >
      <div className="flex flex-col gap-4 border-l border-white/10 pl-5">
        {HERO_METADATA.map((item) => (
          <div key={item.label} className="flex items-baseline gap-4">
            <span className="w-36 shrink-0 font-sans text-[9px] uppercase tracking-[0.24em] text-fog">
              {item.label}
            </span>
            <span className="mono font-sans text-[13px] font-medium text-mist">{item.value}</span>
            {item.tag && (
              <span className="flex items-center gap-1.5 font-sans text-[9px] uppercase tracking-[0.2em] text-lime">
                <span className="h-1.5 w-1.5 rounded-full bg-lime animate-pulse-dot" />
                {item.tag}
              </span>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}