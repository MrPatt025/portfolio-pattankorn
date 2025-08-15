/* Client-only full 3D hero using runtime imports to avoid build-time bundling of three/examples */
'use client';

import React, { Suspense, useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import type { Group } from 'three';

// Local lightweight types to avoid using 'any' and satisfy ESLint
type GLTF = { scene: Group };
type GLTFLoaderType = {
  load: (url: string, onLoad: (gltf: GLTF) => void, onProgress?: unknown, onError?: (err: unknown) => void) => void;
};
type OrbitControlsType = {
  dispose?: () => void;
  update?: () => void;
  enableZoom?: boolean;
  enablePan?: boolean;
  autoRotate?: boolean;
  autoRotateSpeed?: number;
};

const MODEL_PATH = '/models/computer.glb';

function Model({ reduceMotion = false }: { reduceMotion?: boolean }) {
  const group = useRef<Group | null>(null);
  const [scene, setScene] = useState<Group | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const mod = await import('three/examples/jsm/loaders/GLTFLoader');
        const LoaderCtor = (mod as { GLTFLoader: new () => GLTFLoaderType }).GLTFLoader;
        const loader = new LoaderCtor();
        loader.load(
          MODEL_PATH,
          (gltf: GLTF) => {
            if (!cancelled) {
              setScene(gltf.scene);
            }
          },
          undefined,
          (err: unknown) => {
            console.warn('GLTF load error', err);
          }
        );
      } catch (e) {
        console.warn('dynamic import GLTFLoader failed', e);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  useFrame((_, delta) => {
    if (group.current && scene && !reduceMotion) {
      const g = group.current as unknown as { rotation: { y: number } };
      g.rotation.y += delta * 0.3;
    }
  });

  if (scene) return <primitive ref={group} object={scene} />;

  // Fallback placeholder geometry while model loads or on failure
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

function Controls() {
  const { camera, gl } = useThree();
  const controlsRef = useRef<OrbitControlsType | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const mod = await import('three/examples/jsm/controls/OrbitControls');
        const ControlsCtor = (mod as { OrbitControls: new (c: unknown, el: HTMLElement) => OrbitControlsType }).OrbitControls;
        if (!mounted) {
          return;
        }
        controlsRef.current = new ControlsCtor(camera, gl.domElement as unknown as HTMLElement);
        controlsRef.current.enableZoom = false;
        controlsRef.current.enablePan = false;
        controlsRef.current.autoRotate = true;
        controlsRef.current.autoRotateSpeed = 0.8;
      } catch (e) {
        console.warn('OrbitControls dynamic import failed', e);
      }
    })();
    return () => {
      mounted = false;
      if (controlsRef.current && typeof controlsRef.current.dispose === 'function') {
        controlsRef.current.dispose();
      }
    };
  }, [camera, gl]);

  useFrame(() => {
    if (controlsRef.current && typeof controlsRef.current.update === 'function') {
      controlsRef.current.update();
    }
  });
  return null;
}

export default function R3FHeroFull({ reduceMotion = false }: { reduceMotion?: boolean }) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 1.5, 4], fov: 50 }}
      dpr={[1, 2]}
      className="w-full h-full"
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[2, 5, 5]} intensity={1.5} castShadow />
      <Suspense fallback={<div className="text-white">Loading 3D...</div>}>
        <Model reduceMotion={reduceMotion} />
      </Suspense>
      <Controls />
    </Canvas>
  );
}
