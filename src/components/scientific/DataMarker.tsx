import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

interface DataMarkerProps {
  label: string;
  value?: string;
  accent?: "lime" | "teal";
  className?: string;
  delay?: number;
}

/** Small scientific data chip used to annotate visuals. */
export function DataMarker({ label, value, accent = "lime", className, delay = 0 }: DataMarkerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      className={cn(
        "pointer-events-none absolute flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.18em]",
        className,
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          accent === "lime" ? "bg-lime shadow-[0_0_8px_rgba(201,242,77,0.9)]" : "bg-teal shadow-[0_0_8px_rgba(94,230,208,0.9)]",
        )}
      />
      <span className="text-steel">{label}</span>
      {value && <span className={cn("font-medium", accent === "lime" ? "text-lime" : "text-teal")}>{value}</span>}
    </motion.div>
  );
}