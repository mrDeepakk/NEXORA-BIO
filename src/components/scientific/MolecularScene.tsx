import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";
import { seededRandom } from "../../lib/utils";

const HELIX_RADIUS = 2.1;
const HELIX_HEIGHT = 8.2;
const HELIX_TURNS = 2.4;
const NODES_PER_STRAND = 46;

function makeGlowTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.25, "rgba(255,255,255,0.85)");
  gradient.addColorStop(0.5, "rgba(255,255,255,0.28)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

interface HelixGroupProps {
  scrollProgress: MotionValue<number>;
  reduceMotion: boolean;
}

function HelixGroup({ scrollProgress, reduceMotion }: HelixGroupProps) {
  const groupRef = useRef<THREE.Group>(null);
  const shellRef = useRef<THREE.Points>(null);
  const rungRef = useRef<THREE.LineSegments>(null);
  const targetRotY = useRef(0.4);
  const targetRotX = useRef(0.15);

  const { shellPoints, rungLines, helixPoints } = useMemo(() => {
    const glowTexture = makeGlowTexture();
    const rand = seededRandom(42);

    const helixA: THREE.Vector3[] = [];
    const helixB: THREE.Vector3[] = [];

    for (let i = 0; i < NODES_PER_STRAND; i++) {
      const t = i / (NODES_PER_STRAND - 1);
      const y = -HELIX_HEIGHT / 2 + t * HELIX_HEIGHT;
      const angle = t * HELIX_TURNS * Math.PI * 2;
      const jitter = (r: number) => (rand() - 0.5) * r;
      helixA.push(
        new THREE.Vector3(
          Math.cos(angle) * HELIX_RADIUS + jitter(0.06),
          y,
          Math.sin(angle) * HELIX_RADIUS + jitter(0.06),
        ),
      );
      helixB.push(
        new THREE.Vector3(
          Math.cos(angle + Math.PI) * HELIX_RADIUS + jitter(0.06),
          y,
          Math.sin(angle + Math.PI) * HELIX_RADIUS + jitter(0.06),
        ),
      );
    }

    const helixPositions: number[] = [];
    const helixColors: number[] = [];
    const lime = new THREE.Color("#c9f24d");
    const teal = new THREE.Color("#5ee6d0");
    for (let i = 0; i < NODES_PER_STRAND; i++) {
      const color = i % 3 === 0 ? teal : lime;
      for (const v of [helixA[i], helixB[i]]) {
        helixPositions.push(v.x, v.y, v.z);
        helixColors.push(color.r, color.g, color.b);
      }
    }

    const rungPositions: number[] = [];
    for (let i = 0; i < NODES_PER_STRAND; i++) {
      if (i % 2 === 0) continue;
      rungPositions.push(
        helixA[i].x, helixA[i].y, helixA[i].z,
        helixB[i].x, helixB[i].y, helixB[i].z,
      );
    }

    const shellCount = 520;
    const shellPositions: number[] = [];
    const shellColors: number[] = [];
    const dimLime = new THREE.Color("#c9f24d").multiplyScalar(0.85);
    const dimTeal = new THREE.Color("#5ee6d0").multiplyScalar(0.9);
    for (let i = 0; i < shellCount; i++) {
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const radius = 3.4 + rand() * 4.6;
      shellPositions.push(
        radius * Math.sin(phi) * Math.cos(theta),
        (radius * Math.cos(phi)) * 0.85,
        radius * Math.sin(phi) * Math.sin(theta),
      );
      const c = rand() > 0.55 ? dimTeal : dimLime;
      shellColors.push(c.r, c.g, c.b);
    }

    const buildPoints = (positions: Float32Array, colors: Float32Array, size: number, opacity: number) => {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
      const material = new THREE.PointsMaterial({
        map: glowTexture,
        size,
        sizeAttenuation: true,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexColors: true,
      });
      return new THREE.Points(geometry, material);
    };

    const helixPoints = buildPoints(
      new Float32Array(helixPositions),
      new Float32Array(helixColors),
      0.42,
      0.95,
    );

    const shellPoints = buildPoints(
      new Float32Array(shellPositions),
      new Float32Array(shellColors),
      0.07,
      0.55,
    );

    const rungGeometry = new THREE.BufferGeometry();
    rungGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array(rungPositions), 3),
    );
    const rungMaterial = new THREE.LineBasicMaterial({
      color: "#5ee6d0",
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const rungLines = new THREE.LineSegments(rungGeometry, rungMaterial);

    return { shellPoints, rungLines, helixPoints };
  }, []);

  useFrame((state, delta) => {
    if (reduceMotion) return;

    const group = groupRef.current;
    const shell = shellRef.current;
    if (!group || !shell) return;

    const progress = scrollProgress.get();
    const pointer = state.pointer;

    targetRotY.current = 0.4 + pointer.x * 0.35 + progress * 0.9;
    targetRotX.current = 0.15 + pointer.y * 0.22 + progress * 0.35;

    group.rotation.y += (targetRotY.current - group.rotation.y) * Math.min(delta * 2.2, 1);
    group.rotation.x += (targetRotX.current - group.rotation.x) * Math.min(delta * 2.2, 1);

    group.position.y = progress * 1.6;
    const scale = 1 + progress * 0.45;
    group.scale.setScalar(scale);

    if (rungRef.current) {
      rungRef.current.rotation.y -= delta * 0.12;
    }

    shell.rotation.y += delta * 0.03;
    shell.rotation.x += delta * 0.012;
  });

  return (
    <group ref={groupRef} rotation={[0.15, 0.4, 0]}>
      <primitive object={shellPoints} ref={shellRef} />
      <primitive object={rungLines} ref={rungRef} />
      <primitive object={helixPoints} />
    </group>
  );
}

interface MolecularSceneProps {
  scrollProgress: MotionValue<number>;
  reduceMotion: boolean;
  dprCap?: number;
  className?: string;
}

export function MolecularScene({
  scrollProgress,
  reduceMotion,
  dprCap = 1.75,
  className,
}: MolecularSceneProps) {
  return (
    <div className={className ? `${className} three-scene` : "three-scene"} aria-hidden="true">
      <Canvas
        dpr={[1, dprCap]}
        camera={{ position: [0, 0.4, 9], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ position: "absolute", inset: 0 }}
      >
        <HelixGroup scrollProgress={scrollProgress} reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  );
}