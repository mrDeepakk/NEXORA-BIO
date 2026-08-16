import { useState } from "react";
import { motion } from "framer-motion";
import type { ResearchArea } from "../../data/research";
import { cn } from "../../lib/utils";

function ModuleDiagram({ accent, active }: { accent: "lime" | "teal"; active: boolean }) {
  const stroke = accent === "lime" ? "#c9f24d" : "#5ee6d0";
  const nodes = [0.06, 0.34, 0.62, 0.92];
  return (
    <svg
      viewBox="0 0 300 64"
      className="h-14 w-full"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 40 C 60 10, 120 60, 170 34 S 250 16, 294 30"
        stroke={stroke}
        strokeWidth="1"
        opacity="0.28"
        pathLength={1}
        strokeDasharray="1"
        strokeDashoffset={active ? 0 : 0.55}
        style={{ transition: "stroke-dashoffset 1.1s cubic-bezier(0.22,1,0.36,1)" }}
      />
      {nodes.map((x, i) => (
        <g key={i}>
          <circle
            cx={x * 300}
            cy={x < 0.5 ? 28 : 44}
            r={active ? 4 : 2.6}
            fill={stroke}
            style={{ transition: "r 0.5s cubic-bezier(0.22,1,0.36,1)" }}
          />
          <circle
            cx={x * 300}
            cy={x < 0.5 ? 28 : 44}
            r={active ? 11 : 0}
            stroke={stroke}
            strokeOpacity="0.3"
            style={{ transition: "r 0.7s cubic-bezier(0.22,1,0.36,1)" }}
          />
        </g>
      ))}
      <circle
        cx={active ? 286 : 30}
        cy={active ? 26 : 40}
        r="3"
        fill="#eef2f6"
        opacity={active ? 0.9 : 0.3}
        style={{ transition: "cx 1.2s cubic-bezier(0.22,1,0.36,1), cy 1.2s cubic-bezier(0.22,1,0.36,1), opacity 0.6s" }}
      />
    </svg>
  );
}

interface ResearchModuleProps {
  area: ResearchArea;
}

export function ResearchModule({ area }: ResearchModuleProps) {
  const [hovered, setHovered] = useState(false);
  const accentClass = area.accent === "lime" ? "text-lime" : "text-teal";
  const borderClass = area.accent === "lime" ? "hover:border-lime/40" : "hover:border-teal/40";

  return (
    <motion.article
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={cn(
        "group relative flex flex-col overflow-hidden border border-white/[0.08] bg-panel/40 p-7 transition-colors duration-500 md:p-9",
        borderClass,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          area.accent === "lime" ? "bg-lime/80" : "bg-teal/80",
          hovered && "scale-x-100",
        )}
      />

      <div className="relative flex items-start justify-between">
        <span className="mono font-sans text-sm tracking-[0.2em] text-fog transition-colors duration-500 group-hover:text-mist">
          {area.index}
        </span>
        <span className={cn("mono font-sans text-[10px] uppercase tracking-[0.22em] opacity-60 transition-opacity duration-500", accentClass)}>
          {area.code}
        </span>
      </div>

      <h3 className="relative mt-6 font-display text-[1.6rem] font-medium leading-tight tracking-tight text-mist md:text-[1.9rem]">
        {area.title}
      </h3>
      <p className="relative mt-3 max-w-sm text-[15px] leading-relaxed text-steel">
        {area.description}
      </p>

      <div className="relative mt-8">
        <ModuleDiagram accent={area.accent} active={hovered} />
      </div>

      <div className="relative mt-6 flex items-center gap-6 border-t border-white/[0.07] pt-5">
        {area.metrics.map((metric) => (
          <div key={metric.label} className="flex flex-col gap-1">
            <span className="font-sans text-[9px] uppercase tracking-[0.24em] text-fog">
              {metric.label}
            </span>
            <span className={cn("mono font-sans text-sm font-medium", accentClass)}>
              {metric.value}
            </span>
          </div>
        ))}
      </div>
    </motion.article>
  );
}