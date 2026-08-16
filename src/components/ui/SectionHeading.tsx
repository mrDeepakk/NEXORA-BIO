import { motion, type Variants } from "framer-motion";
import { lineReveal, stagger } from "../../lib/motion";
import { SectionLabel } from "./SectionLabel";
import { cn } from "../../lib/utils";

const fadeBlock: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const labelIn: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

interface SectionHeadingProps {
  eyebrow?: string;
  title: string[];
  description?: string;
  className?: string;
  align?: "left" | "center";
  size?: "lg" | "xl";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  align = "left",
  size = "xl",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{ hidden: {}, visible: { transition: stagger(0.12) } }}
      className={cn(
        "flex flex-col gap-6",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <motion.div variants={labelIn}>
          <SectionLabel>{eyebrow}</SectionLabel>
        </motion.div>
      )}

      <h2
        className={cn(
          "font-display font-medium tracking-[-0.03em] text-mist",
          size === "xl" ? "text-[clamp(2.1rem,4.6vw,4rem)] leading-[1.03]" : "text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.05]",
        )}
      >
        {title.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-1">
            <motion.span
              className="block"
              variants={lineReveal}
              custom={i * 0.08}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h2>

      {description && (
        <motion.p variants={fadeBlock} className={cn(
            "max-w-xl text-base leading-relaxed text-steel md:text-lg",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}