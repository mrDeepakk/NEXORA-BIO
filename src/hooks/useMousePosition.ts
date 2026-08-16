import { useEffect, useState } from "react";

export interface MousePosition {
  x: number;
  y: number;
  /** Normalized to [-1, 1] based on viewport center. */
  nx: number;
  ny: number;
}

export function useMousePosition(): MousePosition {
  const [position, setPosition] = useState<MousePosition>({ x: 0, y: 0, nx: 0, ny: 0 });

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      setPosition({
        x: event.clientX,
        y: event.clientY,
        nx: (event.clientX / window.innerWidth) * 2 - 1,
        ny: (event.clientY / window.innerHeight) * 2 - 1,
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return position;
}