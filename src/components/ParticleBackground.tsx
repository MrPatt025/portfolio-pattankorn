"use client";
import React, { useEffect, useRef } from "react";
import styles from "./ParticleBackground.module.css";

// Performance-sensitive particle background
const BASE_PARTICLES = 36;
const MAX_PARTICLES = 72;
const MIN_PARTICLES = 12;

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

interface Particle {
  x: number;
  y: number;
  r: number;
  dx: number;
  dy: number;
  color: string;
}

const ParticleBackgroundComponent: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const visibleRef = useRef(true);

  useEffect(() => {
    if (typeof window === "undefined") { return; }

    const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) { return; } // do not animate for users who prefer reduced motion

    let mounted = true;

    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) { return; }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      if (ctx) { ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }

      // Dynamic particle count based on viewport area (keeps density stable)
      const area = window.innerWidth * window.innerHeight;
      const density = Math.min(MAX_PARTICLES, Math.max(MIN_PARTICLES, Math.round((area / (1280 * 720)) * BASE_PARTICLES)) );
      const arr: Particle[] = [];
      for (let i = 0; i < density; i++) {
        arr.push({
          x: Math.random(),
          y: Math.random(),
          r: rand(8, 44) * (Math.random() > 0.85 ? 1.4 : 1),
          dx: rand(-0.02, 0.02),
          dy: rand(-0.01, 0.01),
          color: [
            "rgba(255,255,255,0.12)",
            "rgba(0,0,0,0.06)",
            "rgba(0,212,255,0.08)",
            "rgba(255,0,212,0.08)"
          ][Math.floor(Math.random() * 4)]
        });
      }
      particlesRef.current = arr;
    };

    // Debounced resize using rAF
    let resizeId: number | null = null;
    const onResize = () => {
      if (resizeId) { cancelAnimationFrame(resizeId); }
      resizeId = requestAnimationFrame(resize);
    };

    resize();
    window.addEventListener("resize", onResize);

    // Pause when page hidden
    const onVisibility = () => {
      if (document.hidden) {
        visibleRef.current = false;
      } else {
        visibleRef.current = true;
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    // Pause when canvas not visible (IntersectionObserver)
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        visibleRef.current = entry.isIntersecting;
      });
    }, { threshold: 0.1 });
    io.observe(canvas);

    // Draw and update loop
    const draw = () => {
      if (!ctx || !canvas) { return; }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particlesRef.current) {
        ctx.beginPath();
        ctx.arc(p.x * canvas.width, p.y * canvas.height, p.r, 0, 2 * Math.PI);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = Math.max(8, Math.min(32, p.r * 0.6));
        ctx.fill();
      }
    };

    const update = () => {
      for (const p of particlesRef.current) {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > 1) { p.dx *= -1; }
        if (p.y < 0 || p.y > 1) { p.dy *= -1; }
      }
    };

    const animate = () => {
      if (!mounted) { return; }
      if (visibleRef.current) {
        update();
        draw();
      }
      animRef.current = requestAnimationFrame(animate);
    };

    // Lazy start (delay briefly so initial paint isn't blocked)
    const startId = window.setTimeout(() => {
      if (!mounted) { return; }
      animRef.current = requestAnimationFrame(animate);
    }, 250);

    return () => {
      mounted = false;
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      io.disconnect();
      if (animRef.current) { cancelAnimationFrame(animRef.current); }
      if (resizeId) { cancelAnimationFrame(resizeId); }
      clearTimeout(startId);
    };
  }, []);

  // If user prefers reduced motion, render nothing (accessible)
  if (typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      tabIndex={-1}
      className={styles.particleBg}
    />
  );
};

ParticleBackgroundComponent.displayName = "ParticleBackground";
export const ParticleBackground = React.memo(ParticleBackgroundComponent);

// Provide default export to satisfy dynamic(() => import(...)) expectations
export default ParticleBackground;
