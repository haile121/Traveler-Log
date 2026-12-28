"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function TravelGlobe() {
  const globe = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();
  useFrame((state, delta) => {
    if (!globe.current || reducedMotion) return;
    globe.current.rotation.y += delta * 0.055;
    globe.current.rotation.x = THREE.MathUtils.damp(
      globe.current.rotation.x,
      state.pointer.y * 0.075,
      2,
      delta,
    );
    globe.current.rotation.y += state.pointer.x * delta * 0.018;
  });

  const markerPoints: [number, number, number][] = [
    [0.27, 0.65, 0.71],
    [-0.66, 0.22, 0.7],
    [0.79, -0.15, 0.55],
    [-0.22, -0.52, 0.82],
  ];
  return (
    <group ref={globe} rotation={[0.18, -0.48, 0.16]}>
      <mesh>
        <sphereGeometry args={[1, 48, 48]} />
        <meshStandardMaterial
          color="#102039"
          roughness={0.52}
          metalness={0.2}
        />
      </mesh>
      <mesh scale={1.004}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshBasicMaterial
          color="#4387ee"
          wireframe
          transparent
          opacity={0.16}
        />
      </mesh>
      <mesh scale={1.008}>
        <sphereGeometry args={[1, 12, 8]} />
        <meshBasicMaterial
          color="#f7f7f4"
          wireframe
          transparent
          opacity={0.06}
        />
      </mesh>
      {markerPoints.map((position, index) => (
        <group key={index} position={position}>
          <mesh>
            <sphereGeometry args={[index === 0 ? 0.025 : 0.016, 16, 16]} />
            <meshBasicMaterial color={index % 2 ? "#e53945" : "#78a9ff"} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshBasicMaterial
              color={index % 2 ? "#e53945" : "#78a9ff"}
              transparent
              opacity={0.16}
            />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0, 0]} scale={1.035}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshBasicMaterial
          color="#145bce"
          side={THREE.BackSide}
          transparent
          opacity={0.08}
        />
      </mesh>
    </group>
  );
}

export default function Globe() {
  return (
    <div
      className="globe-canvas"
      aria-label="A slowly turning blue globe with marked destinations"
      role="img"
    >
      <Canvas
        camera={{ position: [0, 0, 3.1], fov: 36 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={1.5} />
          <directionalLight
            position={[3, 2, 4]}
            intensity={2.4}
            color="#d5e6ff"
          />
          <pointLight position={[-3, -2, -2]} intensity={2.2} color="#145bce" />
          <TravelGlobe />
        </Suspense>
      </Canvas>
    </div>
  );
}
