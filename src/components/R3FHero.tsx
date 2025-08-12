// R3FHero.tsx
// 3D Canvas for HeroSection, lazy loaded for performance

import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Html } from "@react-three/drei";
import { Suspense, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";

// Replace this path with your actual GLTF file path (e.g. /models/yourmodel.glb)
const MODEL_PATH = "/models/yourmodel.glb";

function AnimatedModel({ reduceMotion }: { reduceMotion: boolean }) {
  const group = useRef<Group>(null);
  const { scene } = useGLTF(MODEL_PATH);

  // Looping rotation animation
  useFrame((state, delta) => {
    if (group.current && !reduceMotion) {
      group.current.rotation.y += delta * 0.5; // smooth, slow rotation
    }
  });

  return <primitive ref={group} object={scene} />;
}

export default function R3FHero({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 1.5, 4], fov: 50 }}
      dpr={[1, 2]}
      style={{ width: "100%", height: "100%" }}
    >
      {/* Realistic lighting setup */}
      <ambientLight intensity={0.7} />
      <directionalLight
        position={[2, 5, 5]}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <Suspense fallback={<Html center>Loading 3D...</Html>}>
        <AnimatedModel reduceMotion={reduceMotion} />
      </Suspense>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={false}
      />
    </Canvas>
  );
}

// For fallback, HeroSection.tsx already handles 2D image if WebGL is not supported.

// If you add a new GLTF file, place it in /public/models/ and update MODEL_PATH accordingly.

// To further customize materials, you can traverse the scene and update mesh.material properties as needed.

// For more advanced animation, consider using useAnimations from drei if your GLTF includes animation clips.

// GLTF preloading (optional):
// import { useGLTF, useGLTFPreload } from '@react-three/drei';
// useGLTFPreload(MODEL_PATH);
