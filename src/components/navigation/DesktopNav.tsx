import { motion } from "framer-motion";
import { NAV_LINKS } from "../../data/navigation";
import { cn } from "../../lib/utils";

interface DesktopNavProps {
  activeId: string | null;
}

export function DesktopNav({ activeId }: DesktopNavProps) {
  return (
    <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
      {NAV_LINKS.map((link) => {
        const href = link.href.replace("#", "");
        const isActive = activeId === href;
        return (
          <a
            key={link.href}
            href={link.href}
            className={cn(
              "relative flex items-center gap-2 py-1 font-sans text-[13px] font-medium tracking-wide transition-colors duration-300",
              isActive ? "text-mist" : "text-steel hover:text-mist",
            )}
          >
            <span
              className={cn(
                "h-px w-0 bg-lime transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                isActive && "w-4",
              )}
            />
            {link.label}
            {isActive && (
              <motion.span
                layoutId="nav-indicator"
                className="absolute -bottom-1 left-0 h-px bg-lime/70"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </a>
        );
      })}
    </nav>
  );
}