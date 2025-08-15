"use client";
import dynamic from "next/dynamic";
import styles from "./page.module.css";

const HeroSection = dynamic(() => import("../components/HeroSection"), { ssr: false, loading: () => <div className={styles.heroFallback} /> });
const ProjectsSection = dynamic(() => import("../components/ProjectsSection"), { ssr: false, loading: () => <div className={styles.projectsFallback} /> });

export default function ClientSections() {
  return (
    <>
      <HeroSection />
      <ProjectsSection />
    </>
  );
}
