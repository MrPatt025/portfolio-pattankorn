"use client";
import React from "react";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float, Html, useProgress, useGLTF } from "@react-three/drei";
import { Suspense, useState, useEffect } from "react";
import type { JSX } from "react";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";

const HERO_TEXT = {
  en: {
    name: "Pattanakorn",
    tagline: "Computer Engineering Student & Developer",
    cta1: "View Projects",
    cta2: "Contact Me",
  },
  th: {
    name: "พัฒนากร",
    tagline: "นิสิตวิศวกรรมคอมพิวเตอร์ & นักพัฒนา",
    cta1: "ดูผลงาน",
    cta2: "ติดต่อฉัน",
  },
};


// Professional 3D Model Loader with fallback
function ComputerModel(props: JSX.IntrinsicElements["group"]) {
  // Use a real GLTF model if available, fallback to placeholder if not
  let model: JSX.Element | null = null;
  try {
    // Try to load GLTF model from /public/models/computer.glb
    // You can replace this path with your own model
    const gltf = useGLTF("/models/computer.glb", true);
    model = <primitive object={gltf.scene} {...props} />;
  } catch {
    // Fallback to placeholder geometry
    model = (
      <Float speed={2} rotationIntensity={1.2} floatIntensity={1.5}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.5, 1, 0.2]} />
          <meshStandardMaterial color="#00F5FF" metalness={0.7} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.7, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.7, 0.7, 0.1, 32]} />
          <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.3} />
        </mesh>
      </Float>
    );
  }
  return <group {...props}>{model}</group>;
}


function Loader() {
  const { progress } = useProgress();
  return (
    <Html center role="status" aria-live="polite">
      <div className="flex flex-col items-center justify-center p-4 bg-black/60 rounded-xl shadow-lg">
        <svg className="animate-spin mb-2" width="32" height="32" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="#00F5FF" strokeWidth="4" opacity="0.2" />
          <path d="M22 12a10 10 0 0 1-10 10" stroke="#00F5FF" strokeWidth="4" strokeLinecap="round" />
        </svg>
        <span className="text-white text-sm font-mono">{progress.toFixed(0)}% Loading 3D...</span>
      </div>
    </Html>
  );
}

export default function HeroSection({ lang = "en" }: { lang?: "en" | "th" }) {
  const [webgl, setWebgl] = useState(true);
  useEffect(() => {
    // Check for WebGL support
    try {
      const canvas = document.createElement("canvas");
      setWebgl(!!(
        window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
      ));
    } catch {
      setWebgl(false);
    }
  }, []);

  return (
    <section
      className="relative min-h-[80vh] flex flex-col md:flex-row items-center justify-center overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0a192f]"
      aria-label="Hero section with interactive 3D model"
    >
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        {webgl ? (
          <Canvas
            shadows
            camera={{ position: [0, 1.5, 4], fov: 50 }}
            dpr={[1, 2]}
            gl={{ preserveDrawingBuffer: true, antialias: true }}
            style={{ width: "100%", height: "100%" }}
          >
            <ambientLight intensity={0.7} />
            <directionalLight position={[2, 5, 5]} intensity={1.2} castShadow />
            <Suspense fallback={<Loader />}> 
              <ComputerModel />
            </Suspense>
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.2} />
          </Canvas>
        ) : (
          <div className="flex items-center justify-center h-full w-full bg-gradient-to-br from-[#00F5FF]/20 to-[#FF3CAC]/20">
            <svg width="120" height="120" viewBox="0 0 24 24" fill="none" className="text-cyan-400" aria-label="3D model fallback">
              <rect x="4" y="7" width="16" height="10" rx="2" fill="#00F5FF" fillOpacity="0.7" />
              <rect x="7" y="17" width="10" height="2" rx="1" fill="#FFD700" fillOpacity="0.7" />
            </svg>
          </div>
        )}
      </div>
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-16 md:py-32 w-full md:w-1/2">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-[#00F5FF] via-[#FF3CAC] to-[#FFD700] bg-clip-text text-transparent drop-shadow-lg"
        >
          {HERO_TEXT[lang].name}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mt-4 text-lg md:text-2xl font-medium text-white/90"
        >
          {HERO_TEXT[lang].tagline}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="mt-8 flex gap-4 flex-wrap justify-center"
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-[#00F5FF] to-[#FF3CAC] text-white shadow-lg hover:scale-105 transition-transform"
            onClick={() => {
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            {HERO_TEXT[lang].cta1}
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-[#FFD700] text-[#FFD700] hover:bg-[#FFD700]/10 hover:scale-105 transition-transform"
            onClick={() => {
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            {HERO_TEXT[lang].cta2}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
