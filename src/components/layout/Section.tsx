import type { ReactNode } from "react";
import { cn } from "../../lib/utils";
import { CONTAINER, SECTION_PADDING } from "../../lib/constants";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  pad?: boolean;
  ariaLabel?: string;
}

export function Section({
  id,
  children,
  className,
  containerClassName,
  pad = true,
  ariaLabel,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn("relative", pad && SECTION_PADDING, className)}
    >
      <div className={cn("relative z-10", CONTAINER.width, CONTAINER.px, "mx-auto", containerClassName)}>
        {children}
      </div>
    </section>
  );
}