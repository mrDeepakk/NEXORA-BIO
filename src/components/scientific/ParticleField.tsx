import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { seededRandom } from "../../lib/utils";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  o: number;
  color: string;
}

interface ParticleFieldProps {
  density?: number;
  className?: string;
}

/** Lightweight 2D particle field for atmospheric backgrounds. */
export function ParticleField({ density = 1, className }: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    let particles: Particle[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const rand = seededRandom(21);

    const spawn = (count: number) => {
      particles = [];
      for (let i = 0; i < count; i++) {
        const r = 0.6 + rand() * 1.6;
        particles.push({
          x: rand() * width,
          y: rand() * height,
          vx: (rand() - 0.5) * 0.12,
          vy: -(0.05 + rand() * 0.22),
          r,
          o: 0.08 + rand() * 0.2,
          color: rand() > 0.55 ? "#5ee6d0" : "#c9f24d",
        });
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      spawn(Math.round(width * height * 0.000012 * density));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (!reduceMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -8) {
            p.y = height + 8;
            p.x = rand() * width;
          }
          if (p.x < -8) p.x = width + 8;
          if (p.x > width + 8) p.x = -8;
        }
        ctx.globalAlpha = p.o;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [density, reduceMotion]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}