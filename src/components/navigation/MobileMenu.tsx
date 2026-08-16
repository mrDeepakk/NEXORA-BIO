import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { NAV_LINKS, CTA_LINK } from "../../data/navigation";
import { EASE_SWIFT } from "../../lib/motion";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="menu"
          className="fixed inset-0 z-[90] flex flex-col bg-ink/95 backdrop-blur-xl lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE_SWIFT }}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="flex items-center justify-between px-6 py-5">
            <span className="font-display text-[17px] font-semibold tracking-tight text-mist">
              NEXORA <span className="text-lime">BIO</span>
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-mist transition-colors hover:border-lime/60 hover:text-lime"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="tech-grid absolute inset-0 -z-10 opacity-40" aria-hidden="true" />

          <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center px-8">
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, ease: EASE_SWIFT, delay: 0.1 + i * 0.07 }}
                >
                  <a
                    href={link.href}
                    onClick={onClose}
                    className="group flex items-baseline gap-4 py-2.5"
                  >
                    <span className="font-sans text-xs tracking-[0.2em] text-fog">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-4xl font-medium tracking-tight text-mist transition-colors group-hover:text-lime">
                      {link.label}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_SWIFT, delay: 0.45 }}
              className="mt-10 border-t border-white/10 pt-8"
            >
              <a
                href={CTA_LINK}
                onClick={onClose}
                className="inline-flex items-center gap-2 font-display text-sm font-medium tracking-wide text-lime"
              >
                Explore Science
                <span aria-hidden="true">→</span>
              </a>
            </motion.div>
          </nav>

          <div className="px-8 pb-8 font-sans text-[10px] uppercase tracking-[0.28em] text-fog">
            Engineering Biology for What Comes Next
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}