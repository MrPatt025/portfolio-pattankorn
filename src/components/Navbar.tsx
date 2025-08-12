"use client";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Button } from "./ui/button";
import { Bars3Icon, XMarkIcon, SunIcon, MoonIcon, LanguageIcon } from "@heroicons/react/24/outline";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const NAV_LINKS: { en: string; th: string; href: string }[] = [
  { en: "Home", th: "หน้าหลัก", href: "/" },
  { en: "About", th: "เกี่ยวกับ", href: "/about" },
  { en: "Skills", th: "ทักษะ", href: "/skills" },
  { en: "Projects", th: "ผลงาน", href: "/projects" },
  { en: "Contact", th: "ติดต่อ", href: "/contact" },
];



export default function Navbar() {
  // const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lang, setLang] = useState("en");
  const { theme, setTheme, systemTheme } = useTheme();

  useEffect(() => {
    const storedLang = typeof window !== "undefined" && localStorage.getItem("lang");
    if (storedLang) setLang(storedLang);
  }, []);

  const handleLangToggle = () => {
    const nextLang = lang === "en" ? "th" : "en";
    setLang(nextLang);
    if (typeof window !== "undefined") localStorage.setItem("lang", nextLang);
  };

  const handleThemeToggle = () => {
    setTheme(theme === "dark" || (theme === "system" && systemTheme === "dark") ? "light" : "dark");
  };

  // Keyboard accessibility for hamburger
  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") setMobileOpen((v) => !v);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between px-4 py-2">
        <Link href="/" className="font-bold text-xl tracking-tight text-primary">
          Pattanakorn
        </Link>
        {/* Desktop Nav */}
        <div className="hidden md:flex gap-2 items-center">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-2 rounded-lg text-base font-medium hover:bg-accent focus:bg-accent focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
            >
              {link[lang as "en" | "th"]}
            </Link>
          ))}
          <Button
            aria-label="Toggle language"
            variant="ghost"
            size="icon"
            onClick={handleLangToggle}
            className="mx-1"
          >
            <LanguageIcon className="w-5 h-5" />
            <span className="sr-only">Toggle language</span>
          </Button>
          <Button
            aria-label="Toggle dark mode"
            variant="ghost"
            size="icon"
            onClick={handleThemeToggle}
            className="mx-1"
          >
            {theme === "dark" || (theme === "system" && systemTheme === "dark") ? (
              <SunIcon className="w-5 h-5" />
            ) : (
              <MoonIcon className="w-5 h-5" />
            )}
            <span className="sr-only">Toggle dark mode</span>
          </Button>
        </div>
        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <Button
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen((v) => !v)}
            onKeyDown={handleKeyDown}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
          </Button>
        </div>
      </div>
      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-background/95 backdrop-blur-lg border-b border-border shadow-lg"
          >
            <div className="flex flex-col gap-2 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 rounded-lg text-base font-medium hover:bg-accent focus:bg-accent focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => setMobileOpen(false)}
                >
                  {link[lang as "en" | "th"]}
                </Link>
              ))}
              <div className="flex gap-2 mt-2">
                <Button
                  aria-label="Toggle language"
                  variant="ghost"
                  size="icon"
                  onClick={handleLangToggle}
                  className="mx-1"
                >
                  <LanguageIcon className="w-5 h-5" />
                  <span className="sr-only">Toggle language</span>
                </Button>
                <Button
                  aria-label="Toggle dark mode"
                  variant="ghost"
                  size="icon"
                  onClick={handleThemeToggle}
                  className="mx-1"
                >
                  {theme === "dark" || (theme === "system" && systemTheme === "dark") ? (
                    <SunIcon className="w-5 h-5" />
                  ) : (
                    <MoonIcon className="w-5 h-5" />
                  )}
                  <span className="sr-only">Toggle dark mode</span>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
