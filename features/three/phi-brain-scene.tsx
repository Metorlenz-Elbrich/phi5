"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Line, PerspectiveCamera, Preload, Sparkles } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

type Point = [number, number, number];

const leftCircuit: Point[][] = [
  [[-1.52, 1.05, 0], [-1.06, 1.05, 0], [-1.06, 0.55, 0], [-0.78, 0.55, 0]],
  [[-1.76, 0.52, 0], [-1.28, 0.52, 0], [-1.04, 0.28, 0], [-0.78, 0.28, 0]],
  [[-1.86, 0.05, 0], [-1.28, 0.05, 0], [-1.28, -0.22, 0], [-0.82, -0.22, 0]],
  [[-1.72, -0.48, 0], [-1.15, -0.48, 0], [-1.15, -0.78, 0], [-0.84, -0.78, 0]],
  [[-1.42, -1.0, 0], [-1.02, -1.0, 0], [-1.02, -0.6, 0], [-0.78, -0.6, 0]],
  [[-1.28, 1.42, 0], [-0.94, 1.42, 0], [-0.94, -1.2, 0]],
  [[-0.62, 1.28, 0], [-0.62, -1.22, 0]],
];

const rightNetwork: Point[] = [
  [0.34, 0.58, 0],
  [0.78, 0.78, 0.06],
  [0.9, 0.18, 0],
  [0.5, -0.26, 0.04],
  [0.92, -0.72, 0.08],
  [1.36, -0.24, 0],
  [1.28, 0.52, 0.08],
  [0.48, -0.92, 0],
];

const networkEdges: [number, number][] = [
  [0, 1],
  [0, 2],
  [2, 6],
  [2, 3],
  [3, 4],
  [3, 5],
  [5, 6],
  [3, 7],
  [4, 7],
];

function Tube({ points, color, radius = 0.018 }: { points: Point[]; color: string; radius?: number }) {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point)));
    return new THREE.TubeGeometry(curve, 42, radius, 10, false);
  }, [points, radius]);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.36} metalness={0.55} roughness={0.22} />
    </mesh>
  );
}

function Node({ position, size = 0.07, color = "#00e5ff" }: { position: Point; size?: number; color?: string }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[size, 24, 24]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} metalness={0.25} roughness={0.18} />
    </mesh>
  );
}

function BrainShell() {
  const leftOutline: Point[] = [
    [-0.68, 1.5, 0],
    [-1.06, 1.64, 0],
    [-1.36, 1.48, 0],
    [-1.42, 1.26, 0],
    [-1.78, 1.14, 0],
    [-1.94, 0.82, 0],
    [-2.18, 0.62, 0],
    [-2.18, 0.14, 0],
    [-2.02, -0.08, 0],
    [-2.12, -0.48, 0],
    [-1.92, -0.84, 0],
    [-1.62, -1.0, 0],
    [-1.48, -1.32, 0],
    [-1.08, -1.5, 0],
    [-0.7, -1.34, 0],
    [-0.62, -1.08, 0],
    [-0.62, 1.26, 0],
  ];

  const rightOutline: Point[] = [
    [0.15, 1.45, 0],
    [0.54, 1.58, 0],
    [0.88, 1.43, 0],
    [1.02, 1.22, 0],
    [1.38, 1.08, 0],
    [1.58, 0.76, 0],
    [1.88, 0.54, 0],
    [2.02, 0.12, 0],
    [1.92, -0.22, 0],
    [2.02, -0.58, 0],
    [1.78, -0.92, 0],
    [1.44, -1.06, 0],
    [1.24, -1.36, 0],
    [0.78, -1.52, 0],
    [0.32, -1.36, 0],
    [0.16, -1.08, 0],
    [0.16, 1.2, 0],
  ];

  return (
    <group>
      <Line points={leftOutline} color="#00d9ff" lineWidth={4} transparent opacity={0.96} />
      <Line points={rightOutline} color="#f8fbff" lineWidth={4} transparent opacity={0.96} />
      <Line points={[[-0.22, 1.38, 0], [-0.22, -1.34, 0]]} color="#f8fbff" lineWidth={3} transparent opacity={0.9} />
    </group>
  );
}

function PhiBrainObject() {
  const group = useRef<THREE.Group>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { pointer } = useThree();

  useFrame((state) => {
    if (!group.current || prefersReducedMotion) return;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.x * 0.18, 0.05);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -pointer.y * 0.1, 0.05);
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.72) * 0.08;
  });

  return (
    <Float speed={1.1} rotationIntensity={0.18} floatIntensity={0.42}>
      <group ref={group} scale={1.28} rotation={[0.02, -0.12, 0]}>
        <BrainShell />
        <mesh position={[-0.55, 0, -0.08]}>
          <boxGeometry args={[0.04, 2.62, 0.06]} />
          <meshStandardMaterial color="#00d9ff" emissive="#00d9ff" emissiveIntensity={0.45} />
        </mesh>
        {leftCircuit.map((path) => (
          <Tube key={JSON.stringify(path)} points={path} color="#00d9ff" radius={0.015} />
        ))}
        {leftCircuit.flat().map((point, index) => (
          <Node key={`left-${index}`} position={point} size={index % 3 === 0 ? 0.06 : 0.045} />
        ))}
        {networkEdges.map(([from, to]) => (
          <Tube
            key={`${from}-${to}`}
            points={[rightNetwork[from], rightNetwork[to]]}
            color="#00e5ff"
            radius={0.014}
          />
        ))}
        {rightNetwork.map((point, index) => (
          <Node key={`right-${index}`} position={point} size={index % 2 === 0 ? 0.085 : 0.07} />
        ))}
        <Sparkles count={48} scale={[4.8, 3.8, 1.6]} size={1.6} speed={0.35} color="#66f7ff" opacity={0.32} />
      </group>
    </Float>
  );
}

export function PhiBrainScene() {
  return (
    <div className="absolute inset-0">
      <Canvas dpr={[1, 1.65]} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
        <PerspectiveCamera makeDefault position={[0, 0, 5.6]} fov={42} />
        <ambientLight intensity={0.55} />
        <pointLight position={[-2.8, 2.4, 2.8]} intensity={4.5} color="#00d9ff" />
        <pointLight position={[2.2, -0.5, 2.4]} intensity={2.8} color="#ffffff" />
        <Suspense fallback={null}>
          <PhiBrainObject />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
