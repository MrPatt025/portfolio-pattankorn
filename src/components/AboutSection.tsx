"use client";
import { motion } from "framer-motion";

const ABOUT = {
  en: {
    heading: "About Me",
    body: "I'm Pattanakorn, a passionate Computer Engineering student with a love for building beautiful, performant, and accessible web experiences. I enjoy working with 3D, modern UI, and solving real-world problems with code.",
  },
  th: {
    heading: "เกี่ยวกับฉัน",
    body: "ผมชื่อพัฒนากร เป็นนิสิตวิศวกรรมคอมพิวเตอร์ที่หลงใหลในการสร้างเว็บที่สวยงาม รวดเร็ว และเข้าถึงได้ง่าย ชอบงาน 3D และ UI ทันสมัย พร้อมแก้ปัญหาด้วยโค้ด",
  },
};

export default function AboutSection({ lang = "en" }: { lang?: "en" | "th" }) {
  return (
    <section
      id="about"
      role="region"
      className="rounded-2xl bg-white/10 dark:bg-black/30 backdrop-blur-lg shadow-xl p-8 md:p-12 flex flex-col gap-4 items-center glassmorphism border border-white/20"
      aria-labelledby="about-heading"
      tabIndex={0}
    >
      <motion.h2
        id="about-heading"
        className="font-bold text-center bg-gradient-to-r from-[#00F5FF] via-[#FF3CAC] to-[#FFD700] bg-clip-text text-transparent text-[clamp(2rem,5vw,2.8rem)]"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        {ABOUT[lang].heading}
      </motion.h2>
      <motion.p
        className="text-lg md:text-xl text-center text-white/90 text-[clamp(1.1rem,2.5vw,1.5rem)]"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
      >
        {ABOUT[lang].body}
      </motion.p>
    </section>
  );
}
