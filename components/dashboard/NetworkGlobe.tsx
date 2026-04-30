"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Globe() {
  const meshRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const count = 800;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      const radius = 1.8;
      positions[i * 3] = radius * Math.cos(theta) * Math.sin(phi);
      positions[i * 3 + 1] = radius * Math.sin(theta) * Math.sin(phi);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, []);

  const connections = useMemo(() => {
    const linePositions: number[] = [];
    const count = 800;
    for (let i = 0; i < 120; i++) {
      const a = Math.floor(Math.random() * count) * 3;
      const b = Math.floor(Math.random() * count) * 3;
      const dist = Math.sqrt(
        (particles[a] - particles[b]) ** 2 +
          (particles[a + 1] - particles[b + 1]) ** 2 +
          (particles[a + 2] - particles[b + 2]) ** 2,
      );
      if (dist < 1.5) {
        linePositions.push(particles[a], particles[a + 1], particles[a + 2]);
        linePositions.push(particles[b], particles[b + 1], particles[b + 2]);
      }
    }
    return new Float32Array(linePositions);
  }, [particles]);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.15;
      meshRef.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Wireframe sphere */}
      <mesh>
        <sphereGeometry args={[1.75, 24, 24]} />
        <meshBasicMaterial
          color="#ffffff"
          wireframe
          opacity={0.06}
          transparent
        />
      </mesh>

      {/* Particles on sphere */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#ffffff"
          size={0.02}
          transparent
          opacity={0.6}
          sizeAttenuation
        />
      </points>

      {/* Connections */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[connections, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#ffffff" transparent opacity={0.15} />
      </lineSegments>
    </group>
  );
}

export function NetworkGlobe({ onClick }: { onClick?: () => void }) {
  return (
    <div className="w-full h-full cursor-pointer group" onClick={onClick}>
      <div className="text-[10px] font-mono text-white/50 tracking-[0.2em] uppercase mb-2 flex justify-between items-center">
        <span>My World</span>
        <span className="text-white/20 group-hover:text-white/50 transition-colors text-[8px]">
          [ CLICK TO EXPLORE ]
        </span>
      </div>
      <div className="h-[200px] group-hover:opacity-90 transition-opacity">
        <Canvas
          camera={{ position: [0, 0, 4.5], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
        >
          <Globe />
        </Canvas>
      </div>
    </div>
  );
}
