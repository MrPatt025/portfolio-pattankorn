"use client";
import { useEffect, useState } from "react";
import { useLanguage } from "../lib/LanguageContext";
import Image from "next/image";
import { motion } from "framer-motion";

export default function ProjectsSection() {
  const { lang } = useLanguage();
  type Project = {
    title: string;
    description: string;
    image: string;
    url: string;
    tags?: string[];
  };
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    let mounted = true;
    fetch("/data/projects.json")
      .then(res => res.json())
      .then((data) => {
        if (!mounted) { return; }
        if (Array.isArray(data)) { setProjects(data as Project[]); }
      }).catch((e) => {
        console.warn('Failed to load projects.json', e);
      });
    return () => { mounted = false; };
  }, []);

  return (
    <section id="projects" className="py-16">
      <h2 className="text-3xl font-bold mb-8">
        {lang === "th" ? "โปรเจกต์" : "Projects"}
      </h2>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <motion.a
            key={project.title}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-lg border border-border bg-card shadow-lg overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary transition-all hover:scale-[1.03] hover:shadow-xl"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            aria-label={project.title}
          >
            <Image
              src={project.image}
              alt={project.title}
              width={600}
              height={192}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              loading={idx < 3 ? 'eager' : 'lazy'}
              placeholder="blur"
              blurDataURL="/placeholder.png"
              quality={70}
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ willChange: "transform" }}
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-muted-foreground mb-2">{project.description}</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {project.tags?.map((tag) => (
                  <span key={tag} className="text-xs bg-accent px-2 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
