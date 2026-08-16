import { cn } from "../../lib/utils";

interface ScientificGridProps {
  className?: string;
  /** Show corner coordinate ticks. */
  ticks?: boolean;
  label?: string;
}

/** Decorative technical grid with coordinate ticks and a faint label. */
export function ScientificGrid({ className, ticks = true, label }: ScientificGridProps) {
  return (
    <div className={cn("relative overflow-hidden", className)} aria-hidden="true">
      <div className="absolute inset-0 tech-grid" />
      {ticks && (
        <>
          <span className="absolute left-2 top-1.5 font-sans text-[9px] uppercase tracking-[0.2em] text-fog/70">
            X:{String(0).padStart(3, "0")}
          </span>
          <span className="absolute bottom-1.5 right-2 font-sans text-[9px] uppercase tracking-[0.2em] text-fog/70">
            Y:{String(0).padStart(3, "0")}
          </span>
          <span className="absolute left-2 bottom-1.5 h-3 w-px bg-fog/40" />
          <span className="absolute left-2 bottom-1.5 h-px w-3 bg-fog/40" />
          <span className="absolute bottom-1.5 right-2 h-3 w-px bg-fog/40" />
          <span className="absolute bottom-1.5 right-2 h-px w-3 bg-fog/40" />
        </>
      )}
      {label && (
        <span className="absolute left-2 top-1/2 -translate-y-1/2 rotate-180 font-sans text-[9px] uppercase tracking-[0.3em] text-fog/60 [writing-mode:vertical-rl]">
          {label}
        </span>
      )}
    </div>
  );
}