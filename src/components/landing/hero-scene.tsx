"use client";

import { useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Edges, Html, OrthographicCamera, RoundedBox } from "@react-three/drei";
import { useReducedMotion } from "motion/react";
import type { Group, Mesh } from "three";

/**
 * An isometric "system stack": Browser → Edge → Server → Data.
 * Packets travel down as requests and back up as responses.
 * Loaded lazily (next/dynamic, ssr: false) so Three.js never blocks the first paint.
 */

const INK = "#1d1b18";

const layers = [
  { label: "Browser", sub: "React UI", color: "#cfe3b2", y: 2.4 },
  { label: "CDN · Edge", sub: "cached copies", color: "#dbe9f4", y: 0.8 },
  { label: "Server", sub: "Next.js", color: "#fcdcbd", y: -0.8 },
  { label: "Data", sub: "APIs & DB", color: "#e7ddf5", y: -2.4 },
] as const;

/** Small boxes on each slab, like machines on a shelf. */
const props: [number, number][] = [
  [-1.1, -0.9],
  [0.2, -1.1],
  [1.1, 0.6],
];

type SlabProps = {
  label: string;
  sub: string;
  color: string;
  y: number;
  index: number;
  animate: boolean;
  /** A stable element for the HTML labels (avoids drei remounting them when events connect). */
  labelRoot: RefObject<HTMLDivElement | null>;
};

function Slab({ label, sub, color, y, index, animate, labelRoot }: SlabProps) {
  const ref = useRef<Group>(null);

  useFrame(({ clock }) => {
    if (!ref.current || !animate) return;
    ref.current.position.y = y + Math.sin(clock.elapsedTime * 0.9 + index * 0.8) * 0.06;
  });

  return (
    <group ref={ref} position={[0, y, 0]}>
      <RoundedBox args={[4.2, 0.34, 4.2]} radius={0.1} smoothness={3}>
        <meshStandardMaterial color={color} roughness={0.85} />
        <Edges color={INK} threshold={20} />
      </RoundedBox>
      {props.map(([x, z], i) => (
        <RoundedBox
          key={i}
          args={[0.7, 0.42 + ((i + index) % 3) * 0.14, 0.7]}
          radius={0.06}
          position={[x, 0.36 + ((i + index) % 3) * 0.07, z]}
        >
          <meshStandardMaterial color="#fbf7f1" roughness={0.9} />
          <Edges color={INK} threshold={20} />
        </RoundedBox>
      ))}
      <Html position={[2.25, 0, -2.25]} zIndexRange={[10, 0]} portal={labelRoot as RefObject<HTMLElement>}>
        <div className="pointer-events-none ml-4 -translate-y-1/2 whitespace-nowrap rounded-md border-[0.8px] border-ink bg-sheet px-2 py-1 font-mono text-[11px] font-bold text-ink shadow-pop-sm">
          {label}
          <span className="ml-1.5 hidden font-medium text-muted sm:inline">{sub}</span>
        </div>
      </Html>
    </group>
  );
}

function Packet({ x, z, delay, animate }: { x: number; z: number; delay: number; animate: boolean }) {
  const ref = useRef<Mesh>(null);
  const top = layers[0].y;
  const bottom = layers[layers.length - 1].y;

  useFrame(({ clock }) => {
    if (!ref.current) return;
    if (!animate) {
      ref.current.position.y = (top + bottom) / 2;
      return;
    }
    // Ping-pong between top and bottom with easing at the ends.
    const t = ((clock.elapsedTime * 0.32 + delay) % 1) * 2;
    const p = t < 1 ? t : 2 - t;
    const eased = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
    ref.current.position.y = top - (top - bottom) * eased;
  });

  return (
    <mesh ref={ref} position={[x, top, z]}>
      <sphereGeometry args={[0.13, 20, 20]} />
      <meshStandardMaterial color="#d0683a" roughness={0.5} />
    </mesh>
  );
}

function Stack({ animate, labelRoot }: { animate: boolean; labelRoot: SlabProps["labelRoot"] }) {
  const group = useRef<Group>(null);

  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    const sway = animate ? Math.sin(clock.elapsedTime * 0.25) * 0.12 : 0;
    // Follow the pointer a little, smoothly.
    group.current.rotation.y += (sway + pointer.x * 0.18 - group.current.rotation.y) * 0.05;
    group.current.rotation.x += (-pointer.y * 0.06 - group.current.rotation.x) * 0.05;
  });

  const packets = useMemo(
    () => [
      { x: 1.55, z: 1.55, delay: 0 },
      { x: -1.55, z: 1.55, delay: 0.33 },
      { x: 1.55, z: -1.55, delay: 0.66 },
    ],
    [],
  );

  return (
    <group ref={group}>
      {layers.map((layer, i) => (
        <Slab key={layer.label} {...layer} index={i} animate={animate} labelRoot={labelRoot} />
      ))}

      {/* Vertical "wires" the packets travel along */}
      {packets.map((p, i) => (
        <mesh key={i} position={[p.x, 0, p.z]}>
          <cylinderGeometry args={[0.02, 0.02, layers[0].y - layers[3].y, 6]} />
          <meshBasicMaterial color={INK} transparent opacity={0.45} />
        </mesh>
      ))}
      {packets.map((p, i) => (
        <Packet key={i} {...p} animate={animate} />
      ))}
    </group>
  );
}

/** An isometric camera whose zoom scales with the canvas, so the stack fits any screen. */
function FitCamera() {
  const width = useThree((s) => s.size.width);
  const height = useThree((s) => s.size.height);

  return (
    <OrthographicCamera
      makeDefault
      position={[9, 7.5, 9]}
      zoom={Math.min(width, height * 1.15) / 12}
      near={0.1}
      far={100}
      onUpdate={(camera) => camera.lookAt(0, 0, 0)}
    />
  );
}

export default function HeroScene() {
  const reduceMotion = useReducedMotion();
  const animate = !reduceMotion;
  const labelRoot = useRef<HTMLDivElement>(null);

  return (
    <div ref={labelRoot} className="relative size-full">
      <Canvas dpr={[1, 2]} frameloop={animate ? "always" : "demand"} gl={{ antialias: true, alpha: true }} aria-hidden>
        <FitCamera />
        <ambientLight intensity={1.9} />
        <directionalLight position={[6, 10, 4]} intensity={1.6} />
        <directionalLight position={[-6, 2, -4]} intensity={0.4} />
        <group position={[-0.9, -0.15, 0.9]}>
          <Stack animate={animate} labelRoot={labelRoot} />
        </group>
      </Canvas>
    </div>
  );
}
