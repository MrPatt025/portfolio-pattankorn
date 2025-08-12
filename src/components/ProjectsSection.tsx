"use client";
import { motion } from "framer-motion";

const PROJECTS = {
  en: {
    heading: "Projects",
    items: [
      { title: "3D Portfolio", desc: "A Next.js portfolio with 3D hero, bilingual UI, and modern design.", tech: ["Next.js", "Three.js", "TailwindCSS"], link: "#" },
      { title: "AI Chatbot", desc: "Conversational AI with NLP and real-time UI.", tech: ["React", "Node.js"], link: "#" },
      // ...add more projects
    ],
  },
  th: {
    heading: "ผลงาน",
    items: [
      { title: "3D Portfolio", desc: "Portfolio Next.js พร้อม 3D Hero และ UI สองภาษา", tech: ["Next.js", "Three.js", "TailwindCSS"], link: "#" },
      { title: "AI Chatbot", desc: "แชทบอท AI สนทนาได้แบบเรียลไทม์", tech: ["React", "Node.js"], link: "#" },
    ],
  },
};

export default function ProjectsSection({ lang = "en" }: { lang?: "en" | "th" }) {
  return (
    <section
      id="projects"
      className="rounded-2xl bg-white/10 dark:bg-black/30 backdrop-blur-lg shadow-xl p-8 md:p-12 flex flex-col gap-6 glassmorphism border border-white/20"
      aria-labelledby="projects-heading"
      tabIndex={0}
    >
      <motion.h2
        id="projects-heading"
        className="font-bold text-center bg-gradient-to-r from-[#00F5FF] via-[#FF3CAC] to-[#FFD700] bg-clip-text text-transparent text-[clamp(2rem,5vw,2.8rem)]"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        {PROJECTS[lang].heading}
      </motion.h2>
      <div className="grid md:grid-cols-2 gap-6">
        {PROJECTS[lang].items.map((proj, i) => (
          <motion.a
            key={proj.title}
            href={proj.link}
            className="block rounded-xl p-6 bg-white/20 dark:bg-black/40 shadow-md hover:scale-[1.03] hover:shadow-lg transition-all border border-white/10 focus:outline-none focus:ring-2 focus:ring-[#00F5FF]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i, duration: 0.6 }}
            tabIndex={0}
            aria-label={proj.title}
          >
            <div className="font-semibold text-lg md:text-xl mb-2 text-[clamp(1.1rem,2.5vw,1.5rem)]">{proj.title}</div>
            <div className="text-white/80 mb-2">{proj.desc}</div>
            <div className="flex flex-wrap gap-2 mt-2">
              {proj.tech.map((t) => (
                <span key={t} className="px-2 py-1 rounded bg-[#00F5FF]/20 text-[#00F5FF] text-xs font-mono">
                  {t}
                </span>
              ))}
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
