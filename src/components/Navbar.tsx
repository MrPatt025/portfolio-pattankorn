"use client";
import { useState } from "react";
import { useLanguage } from "../lib/LanguageContext";
import { useRef, useEffect } from "react";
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
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { lang, setLang } = useLanguage();
  const { theme, setTheme, systemTheme } = useTheme();

  const handleLangToggle = () => setLang(lang === "en" ? "th" : "en");
  const handleThemeToggle = () => {
    if (theme === "dark" || (theme === "system" && systemTheme === "dark")) {
      setTheme("light");
    } else {
      setTheme("dark");
    }
  };

  // Move handleKeyDown to be accessible in JSX
  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Escape') setMobileOpen(false);
  };
  useEffect(() => {
    if (!mobileOpen || !menuRef.current) return;
    const focusableEls = menuRef.current.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (!focusableEls || focusableEls.length === 0) return;
    (focusableEls[0] as HTMLElement).focus();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        const first = focusableEls[0] as HTMLElement;
        const last = focusableEls[focusableEls.length - 1] as HTMLElement;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      } else if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass shadow-lg">
      <div className="container mx-auto flex items-center justify-between px-4 py-2">
        <Link href="/" className="font-bold text-xl tracking-tight text-primary neumorph px-4 py-2">
          Pattanakorn
        </Link>
        {/* Desktop Nav */}
        <div className="hidden md:flex gap-2 items-center">
          {NAV_LINKS.map((link) => (
            <motion.div
              key={link.href}
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              style={{ display: "inline-block" }}
            >
              <Link
                href={link.href}
                className="px-3 py-2 rounded-lg text-base font-medium hover:bg-accent focus:bg-accent focus:outline-none focus:ring-2 focus:ring-primary transition-colors neumorph"
              >
                {link[lang as "en" | "th"]}
              </Link>
            </motion.div>
          ))}
          <motion.div
            whileHover={{ scale: 1.1, rotate: 8 }}
            whileTap={{ scale: 0.95, rotate: -8 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{ display: "inline-block" }}
          >
            <Button
              aria-label="Toggle language"
              variant="ghost"
              size="icon"
              onClick={handleLangToggle}
              className="mx-1 neumorph"
            >
              <LanguageIcon className="w-5 h-5" />
              <span className="sr-only">Toggle language</span>
            </Button>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.1, rotate: -8 }}
            whileTap={{ scale: 0.95, rotate: 8 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{ display: "inline-block" }}
          >
            <Button
              aria-label="Toggle dark mode"
              variant="ghost"
              size="icon"
              onClick={handleThemeToggle}
              className="mx-1 neumorph"
            >
              {theme === "dark" || (theme === "system" && systemTheme === "dark") ? (
                <SunIcon className="w-5 h-5" />
              ) : (
                <MoonIcon className="w-5 h-5" />
              )}
              <span className="sr-only">Toggle dark mode</span>
            </Button>
          </motion.div>
        </div>
        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{ display: "inline-block" }}
          >
            <Button
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen((v) => !v)}
              onKeyDown={handleKeyDown}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="neumorph"
            >
              {mobileOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
            </Button>
          </motion.div>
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
            ref={menuRef}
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
