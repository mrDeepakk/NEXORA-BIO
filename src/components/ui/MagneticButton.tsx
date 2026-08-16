import { useRef, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "../../lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
  showArrow?: boolean;
  ariaLabel?: string;
  strength?: number;
}

const base =
  "group inline-flex items-center gap-2.5 font-display text-sm font-medium tracking-wide transition-colors duration-300 select-none cursor-pointer";

const variants = {
  primary:
    "bg-lime text-ink px-6 py-3.5 hover:bg-[#d8fa6b] shadow-[0_0_0_1px_rgba(201,242,77,0.4),0_8px_40px_-12px_rgba(201,242,77,0.45)]",
  outline:
    "border border-white/15 text-mist px-6 py-3.5 hover:border-lime/60 hover:text-lime",
  ghost: "text-steel hover:text-mist px-1 py-1",
};

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  showArrow = true,
  ariaLabel,
  strength = 0.35,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 18, mass: 0.4 });

  const onMove = (event: React.MouseEvent) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {showArrow && (
        <ArrowUpRight
          className="relative z-10 h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.8}
        />
      )}
    </>
  );

  const motionProps = {
    style: { x: sx, y: sy },
    onMouseMove: onMove,
    onMouseLeave: onLeave,
    whileTap: reduceMotion ? undefined : { scale: 0.97 },
  };

  const classes = cn(base, variants[variant], className);

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        aria-label={ariaLabel}
        className={classes}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={classes}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}