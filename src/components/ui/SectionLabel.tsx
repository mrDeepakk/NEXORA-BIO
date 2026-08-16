import { cn } from "../../lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  lineColor?: "lime" | "teal" | "white";
}

const lineColors = {
  lime: "bg-lime/70",
  teal: "bg-teal/70",
  white: "bg-white/40",
};

export function SectionLabel({ children, className, lineColor = "lime" }: SectionLabelProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-steel",
        className,
      )}
    >
      <span className={cn("h-px w-8", lineColors[lineColor])} />
      <span>{children}</span>
      <span className="h-px w-1.5 bg-white/15" />
    </div>
  );
}