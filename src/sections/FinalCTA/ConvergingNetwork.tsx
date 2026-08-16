import { useEffect, useRef } from "react";
import {
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { seededRandom } from "../../lib/utils";

interface ConvergingNetworkProps {
  className?: string;
}

/** Nodes scattered in orbit that converge into a coherent lattice as the section enters view. */
export function ConvergingNetwork({ className }: ConvergingNetworkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion();
  const progress = useMotionValue(0);

  useEffect(() => {
    if (inView) {
      if (reduceMotion) {
        progress.set(1);
      } else {
        animate(progress, 1, { duration: 2.4, ease: [0.16, 1, 0.3, 1] });
      }
    }
  }, [inView, progress, reduceMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rand = seededRandom(13);
    const COLS = 7;
    const ROWS = 5;
    const gridX = 42;
    const gridY = 40;

    let width = 0;
    let height = 0;
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const nodes = Array.from({ length: COLS * ROWS }, (_, idx) => {
      const col = idx % COLS;
      const row = Math.floor(idx / COLS);
      const targetX = (col - (COLS - 1) / 2) * gridX;
      const targetY = (row - (ROWS - 1) / 2) * gridY;
      const angle = rand() * Math.PI * 2;
      const radius = 420 + rand() * 260;
      return {
        startX: Math.cos(angle) * radius,
        startY: Math.sin(angle) * radius,
        targetX,
        targetY,
        phase: rand() * Math.PI * 2,
        color: rand() > 0.5 ? "#c9f24d" : "#5ee6d0",
      };
    });

    const edges: [number, number][] = [];
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const i = row * COLS + col;
        if (col < COLS - 1) edges.push([i, i + 1]);
        if (row < ROWS - 1) edges.push([i, i + COLS]);
      }
    }

    const resize = () => {
      width = wrap.clientWidth;
      height = wrap.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const t0 = performance.now();

    const draw = (time: number) => {
      const t = (time - t0) / 1000;
      const p = reduceMotion ? 1 : progress.get();
      const eased = 1 - Math.pow(1 - p, 3);

      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.translate(width / 2, height / 2);

      const positions = nodes.map((n) => {
        const wave = reduceMotion ? 0 : Math.sin(t * 0.6 + n.phase) * 2.5;
        return {
          x: n.startX + (n.targetX - n.startX) * eased + wave,
          y: n.startY + (n.targetY - n.startY) * eased,
        };
      });

      const lineOpacity = Math.min(1, (p - 0.45) * 2.5);
      if (lineOpacity > 0) {
        for (const [a, b] of edges) {
          const na = positions[a];
          const nb = positions[b];
          ctx.strokeStyle = "#9aa7b6";
          ctx.globalAlpha = lineOpacity * 0.16;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(na.x, na.y);
          ctx.lineTo(nb.x, nb.y);
          ctx.stroke();
        }
      }

      const nodeOpacity = Math.min(1, p * 2.2);
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const pos = positions[i];
        const isTeal = n.color === "#5ee6d0";
        ctx.globalAlpha = nodeOpacity * (isTeal ? 0.75 : 1);
        ctx.fillStyle = n.color;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, isTeal ? 1.6 : 2.1, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.restore();
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      progress.stop();
    };
  }, [progress, reduceMotion]);

  return (
    <div ref={wrapRef} className={className}>
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
    </div>
  );
}