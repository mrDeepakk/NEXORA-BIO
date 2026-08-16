import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { softReveal } from "../../lib/motion";
import { cn } from "../../lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
  amount?: number;
  as?: "div" | "section" | "article" | "li" | "figure";
}

export function Reveal({
  children,
  className,
  delay = 0,
  once = true,
  amount = 0.2,
  as = "div",
}: RevealProps) {
  const Tag = motion[as as keyof typeof motion] as typeof motion.div;

  return (
    <Tag
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={softReveal}
      custom={delay}
      className={cn(className)}
    >
      {children}
    </Tag>
  );
}