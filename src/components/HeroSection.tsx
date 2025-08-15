"use client";
import React from "react";

import { Suspense, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import dynamic from 'next/dynamic';

const R3FHeroFull = dynamic(() => import('./R3FHeroFull'), { ssr: false, loading: () => null });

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


function Loader() {
  return (
    <div className="flex flex-col items-center justify-center p-4 bg-black/60 rounded-xl shadow-lg">
      <svg className="animate-spin mb-2" width="32" height="32" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#00F5FF" strokeWidth="4" opacity="0.2" />
        <path d="M22 12a10 10 0 0 1-10 10" stroke="#00F5FF" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <span className="text-white text-sm font-mono">Loading 3D...</span>
    </div>
  );
}

export default function HeroSection({ lang = "en" }: { lang?: "en" | "th" }) {
  const [webgl, setWebgl] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);
  const parallaxRef = React.useRef<HTMLDivElement | null>(null);
  const rafRef = React.useRef<number | null>(null);
  const pointerRef = React.useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Check for WebGL support
    try {
      const canvas = document.createElement("canvas");
      setWebgl(!!(
        (window as unknown as { WebGLRenderingContext?: unknown }).WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
      ));
    } catch {
      setWebgl(false);
    }
    const prm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(!!(prm && prm.matches));
    const onChange = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    if (prm && typeof prm.addEventListener === 'function') { prm.addEventListener('change', onChange); }
    return () => {
      if (prm && typeof prm.removeEventListener === 'function') { prm.removeEventListener('change', onChange); }
    };
  }, []);

  // Parallax pointer handling
  useEffect(() => {
    if (reduceMotion) { return; }
    const parallaxEl = parallaxRef.current;
    if (!parallaxEl) { return; }

    let mounted = true;

    const handleMove = (ev: PointerEvent) => {
      const rect = parallaxEl.getBoundingClientRect();
      const x = (ev.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const y = (ev.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      pointerRef.current.x = Math.max(-1, Math.min(1, x));
      pointerRef.current.y = Math.max(-1, Math.min(1, y));
    };

    const animate = () => {
      if (!mounted) { return; }
      const layers = parallaxEl.querySelectorAll('.layer');
      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      layers.forEach((el, i) => {
        const depth = (i + 1) / (layers.length + 1); // 0..1
        const tx = px * 12 * depth; // translate X
        const ty = py * 8 * depth;  // translate Y
        (el as HTMLElement).style.transform = `translate(-50%, -50%) translate3d(${tx}px, ${ty}px, 0) scale(${1 - depth * 0.02})`;
      });
      rafRef.current = requestAnimationFrame(animate);
    };

    parallaxEl.addEventListener('pointermove', handleMove);
    parallaxEl.addEventListener('pointerleave', () => {
      pointerRef.current.x = 0; pointerRef.current.y = 0;
    });
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      mounted = false;
      parallaxEl.removeEventListener('pointermove', handleMove);
      if (rafRef.current) { cancelAnimationFrame(rafRef.current); }
    };
  }, [reduceMotion]);

  return (
    <section
      className="relative min-h-[80vh] flex flex-col md:flex-row items-center justify-center overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0a192f]"
      aria-label="Hero section with interactive 3D model"
    >
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        {/* Parallax layers for depth */}
        <div className="hero-parallax" aria-hidden="true" ref={parallaxRef}>
          <div className="layer back layer-back" />
          <div className="layer mid layer-mid" />
          <div className="layer lead layer-lead" />
        </div>
        <div className="hero-grain" aria-hidden="true" />
        {webgl ? (
          <div className="w-full h-full">
            <Suspense fallback={<Loader />}>
              <R3FHeroFull reduceMotion={reduceMotion} />
            </Suspense>
          </div>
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
            aria-label={HERO_TEXT[lang].cta1}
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
            aria-label={HERO_TEXT[lang].cta2}
          >
            {HERO_TEXT[lang].cta2}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
