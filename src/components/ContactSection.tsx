"use client";
import * as React from "react";
import { motion } from "framer-motion";

const CONTACT = {
  en: {
    heading: "Contact",
    desc: "Feel free to reach out for collaboration, questions, or just to say hi!",
    email: "pattanakorn@email.com",
  },
  th: {
    heading: "ติดต่อ",
    desc: "ติดต่อสอบถามหรือพูดคุยเกี่ยวกับงานได้เลยครับ",
    email: "pattanakorn@email.com",
  },
};

export default function ContactSection({ lang = "en" }: { lang?: string }) {
  const safeLang = (lang === "en" || lang === "th") ? lang : "en";
  const contact = CONTACT[safeLang as "en" | "th"];
  return (
    <section
      id="contact"
      role="region"
      className="rounded-2xl bg-white/10 dark:bg-black/30 backdrop-blur-lg shadow-xl p-8 md:p-12 flex flex-col gap-4 items-center glassmorphism border border-white/20"
      aria-labelledby="contact-heading"
      tabIndex={0}
    >
      <motion.h2
        id="contact-heading"
        className="font-bold text-center bg-gradient-to-r from-[#00F5FF] via-[#FF3CAC] to-[#FFD700] bg-clip-text text-transparent text-[clamp(2rem,5vw,2.8rem)]"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        {contact.heading}
      </motion.h2>
      <motion.p
        className="text-lg md:text-xl text-center text-white/90 text-[clamp(1.1rem,2.5vw,1.5rem)]"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
      >
        {contact.desc}
      </motion.p>
      <motion.a
        href={`mailto:${contact.email}`}
        className="mt-4 px-6 py-3 rounded-lg bg-gradient-to-r from-[#00F5FF] to-[#FF3CAC] text-white font-semibold shadow-lg hover:scale-105 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#00F5FF] transition-all"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.7 }}
        tabIndex={0}
        aria-label={contact.email}
      >
        {contact.email}
      </motion.a>
    </section>
  );
}
