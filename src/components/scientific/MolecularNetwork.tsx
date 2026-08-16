import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { seededRandom } from "../../lib/utils";

interface Node {
  x: number;
  y: number;
  r: number;
  color: string;
  phase: number;
  amp: number;
  speed: number;
  label: string;
}

interface Edge {
  a: number;
  b: number;
  tier: number;
}

const COLORS = {
  center: "#5ee6d0",
  ring1: "#c9f24d",
  ring2: "#8fd8e8",
  scatter: "#5d6b7a",
};

function buildNetwork(): { nodes: Node[]; edges: Edge[] } {
  const rand = seededRandom(7);
  const nodes: Node[] = [];
  const edges: Edge[] = [];

  const push = (x: number, y: number, r: number, color: string, label: string) => {
    nodes.push({
      x,
      y,
      r,
      color,
      label,
      phase: rand() * Math.PI * 2,
      amp: 0.12 + rand() * 0.22,
      speed: 0.4 + rand() * 0.6,
    });
    return nodes.length - 1;
  };

  const center = push(0, 0, 5.2, COLORS.center, "CORE");

  const ring1: number[] = [];
  const R1 = 92;
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
    ring1.push(push(Math.cos(angle) * R1, Math.sin(angle) * R1, 3.8, COLORS.ring1, `N-${String(i + 1).padStart(2, "0")}`));
    edges.push({ a: center, b: ring1[i], tier: 1 });
  }

  const ring2: number[] = [];
  const R2 = 168;
  for (let i = 0; i < 10; i++) {
    const angle = (i / 10) * Math.PI * 2 - Math.PI / 2 + Math.PI / 10;
    ring2.push(push(Math.cos(angle) * R2, Math.sin(angle) * R2, 3.0, COLORS.ring2, `N-${String(i + 7).padStart(2, "0")}`));
  }
  for (let i = 0; i < 10; i++) {
    edges.push({ a: ring2[i], b: ring2[(i + 1) % 10], tier: 2 });
  }
  for (let i = 0; i < ring1.length; i++) {
    const r1 = ring1[i];
    const candidates = ring2
      .map((r2) => {
        const dx = nodes[r2].x - nodes[r1].x;
        const dy = nodes[r2].y - nodes[r1].y;
        return { r2, d: Math.hypot(dx, dy) };
      })
      .sort((a, b) => a.d - b.d);
    edges.push({ a: r1, b: candidates[0].r2, tier: 1 });
    edges.push({ a: r1, b: candidates[1].r2, tier: 1 });
  }

  const scatter: number[] = [];
  for (let i = 0; i < 16; i++) {
    const angle = rand() * Math.PI * 2;
    const radius = R2 + 38 + rand() * 88;
    scatter.push(push(Math.cos(angle) * radius, Math.sin(angle) * radius, 2.4, COLORS.scatter, `N-${String(i + 17).padStart(2, "0")}`));
  }
  for (let i = 0; i < scatter.length; i++) {
    const s = scatter[i];
    const nearest = [...ring2]
      .map((r2) => {
        const dx = nodes[r2].x - nodes[s].x;
        const dy = nodes[r2].y - nodes[s].y;
        return { r2, d: Math.hypot(dx, dy) };
      })
      .sort((a, b) => a.d - b.d)[0];
    if (nearest && nearest.d < R2 + 60) {
      edges.push({ a: s, b: nearest.r2, tier: 3 });
    }
  }

  return { nodes, edges };
}

interface MolecularNetworkProps {
  className?: string;
  onHover?: (label: string | null) => void;
}

export function MolecularNetwork({ className, onHover }: MolecularNetworkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState<number | null>(null);
  const hoveredRef = useRef<number | null>(null);
  hoveredRef.current = hovered;

  const { nodes, edges } = useMemo(buildNetwork, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const toLocal = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: clientX - rect.left - width / 2,
        y: clientY - rect.top - height / 2,
      };
    };

    const findNode = (px: number, py: number): number | null => {
      let best: number | null = null;
      let bestD = Infinity;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const d = Math.hypot(n.x - px, n.y - py);
        if (d < Math.max(28, n.r * 4) && d < bestD) {
          bestD = d;
          best = i;
        }
      }
      return best;
    };

    const onMove = (event: MouseEvent) => {
      const local = toLocal(event.clientX, event.clientY);
      const hit = findNode(local.x, local.y);
      setHovered(hit);
      onHover?.(hit === null ? null : nodes[hit].label);
    };

    const onLeave = () => {
      setHovered(null);
      onHover?.(null);
    };

    resize();
    window.addEventListener("resize", resize);
    wrap.addEventListener("mousemove", onMove);
    wrap.addEventListener("mouseleave", onLeave);

    const t0 = performance.now();

    const draw = (time: number) => {
      const t = (time - t0) / 1000;
      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.translate(width / 2, height / 2);

      const positions = nodes.map((n) => {
        const offset = reduceMotion ? 0 : Math.sin(t * n.speed + n.phase) * n.amp;
        return { x: n.x + offset, y: n.y + offset * 0.7 };
      });

      const active = hoveredRef.current;

      for (const edge of edges) {
        const a = positions[edge.a];
        const b = positions[edge.b];
        const dim = active === edge.a || active === edge.b;
        const tierOpacity = edge.tier === 1 ? 0.16 : edge.tier === 2 ? 0.12 : 0.07;
        const pulse = reduceMotion ? 1 : 0.85 + Math.sin(t * 1.4 + edge.a) * 0.15;
        const baseOpacity = tierOpacity * pulse * (dim ? 1 : 0.6);
        const color = dim
          ? nodes[edge.a].color
          : edge.tier === 1
            ? "#5ee6d0"
            : "#9aa7b6";

        ctx.strokeStyle = color;
        ctx.globalAlpha = dim ? Math.max(baseOpacity * 1.8, 0.32) : baseOpacity;
        ctx.lineWidth = dim ? 1.1 : 0.6;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const p = positions[i];
        const isActive = active === i;

        ctx.globalAlpha = isActive ? 1 : 0.8;
        ctx.fillStyle = n.color;

        if (isActive) {
          ctx.shadowColor = n.color;
          ctx.shadowBlur = 18;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, n.r * (isActive ? 1.45 : 1), 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        if (isActive) {
          ctx.strokeStyle = n.color;
          ctx.globalAlpha = 0.4;
          ctx.beginPath();
          ctx.arc(p.x, p.y, n.r * 3, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      wrap.removeEventListener("mousemove", onMove);
      wrap.removeEventListener("mouseleave", onLeave);
    };
  }, [nodes, edges, reduceMotion, onHover]);

  return (
    <div ref={wrapRef} className={className}>
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}