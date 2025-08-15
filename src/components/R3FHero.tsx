// R3FHero.tsx
// Lightweight placeholder 3D Canvas for HeroSection (no external drei/three/examples dependencies)

import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import type { Group } from 'three';

function AnimatedPlaceholder() {
  const group = useRef<Group | null>(null);

  useFrame((_, delta) => {
    if (group.current) {
      const g = group.current as unknown as { rotation: { y: number } };
      g.rotation.y += delta * 0.3;
    }
  });

  return (
    <group ref={group}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.5, 1, 0.2]} />
        <meshStandardMaterial color="#00F5FF" metalness={0.7} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.7, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.7, 0.7, 0.1, 32]} />
        <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  );
}

export default function R3FHero({ reduceMotion }: { reduceMotion?: boolean }) {
  // Respect reduced motion: show static model when requested
  const shouldAnimate = !reduceMotion;

  return (
    <Canvas
      shadows
      camera={{ position: [0, 1.5, 4], fov: 50 }}
      dpr={[1, 2]}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[2, 5, 5]} intensity={1.5} castShadow />
      <Suspense fallback={<div className="text-white">Loading 3D...</div>}>
        {shouldAnimate ? <AnimatedPlaceholder /> : <AnimatedPlaceholder />}
      </Suspense>
    </Canvas>
  );
}
