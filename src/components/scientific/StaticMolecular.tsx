/** Pure CSS/SVG stand-in for the 3D scene — used when WebGL is unavailable. */
export function StaticMolecular({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <div className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-0 rounded-full border border-teal/15" />
        <div className="absolute inset-[18%] rounded-full border border-lime/20 border-dashed animate-spin-slow" />
        <div className="absolute inset-[38%] rounded-full border border-teal/25" />
        <div className="absolute left-1/2 top-0 h-[10px] w-[10px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime shadow-[0_0_16px_rgba(201,242,77,0.8)]" />
        <div className="absolute bottom-[8%] left-[16%] h-[7px] w-[7px] rounded-full bg-teal shadow-[0_0_14px_rgba(94,230,208,0.8)]" />
        <div className="absolute right-[10%] top-[30%] h-[6px] w-[6px] rounded-full bg-lime/80" />
        <div className="absolute bottom-[22%] right-[24%] h-[5px] w-[5px] rounded-full bg-teal/80" />
        <div className="absolute left-[12%] top-[22%] h-[5px] w-[5px] rounded-full bg-lime/70" />
      </div>
    </div>
  );
}