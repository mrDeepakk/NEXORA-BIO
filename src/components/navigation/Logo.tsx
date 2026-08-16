import { cn } from "../../lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#top"
      className={cn(
        "group inline-flex items-center gap-2.5 font-display text-[17px] font-semibold tracking-tight text-mist",
        className,
      )}
      aria-label="NEXORA BIO — back to top"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <path
            d="M12 2.5 L19.5 6.75 V17.25 L12 21.5 L4.5 17.25 V6.75 Z"
            fill="none"
            stroke="#c9f24d"
            strokeWidth="1.3"
          />
          <path d="M12 2.5 V21.5" stroke="#5ee6d0" strokeWidth="0.6" opacity="0.7" />
          <circle cx="12" cy="12" r="1.7" fill="#5ee6d0" />
          <circle cx="4.5" cy="6.75" r="1.1" fill="#c9f24d" />
          <circle cx="4.5" cy="17.25" r="1.1" fill="#c9f24d" />
          <circle cx="19.5" cy="6.75" r="1.1" fill="#c9f24d" />
          <circle cx="19.5" cy="17.25" r="1.1" fill="#c9f24d" />
        </svg>
      </span>
      <span>
        NEXORA <span className="text-lime">BIO</span>
      </span>
    </a>
  );
}