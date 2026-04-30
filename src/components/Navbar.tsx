"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { language, setLanguage, t, isUrdu } = useLanguage();

  const navLinks = [
    { name: t.nav.home, href: "/" },
    { name: t.nav.biography, href: "/biography" },
    { name: t.nav.bayans, href: "/bayan" },
    { name: t.nav.books, href: "/books" },
    { name: t.nav.ask, href: "/ask" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-primary-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <span className={`text-2xl font-bold text-primary-700 ${isUrdu ? "font-urdu" : "font-serif"}`}>
                {isUrdu ? "جامع مسجد قباء" : "Jamia Masjid Quba"}
              </span>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "border-primary-500 text-primary-700"
                    : "border-transparent text-foreground hover:border-primary-300 hover:text-primary-600"
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            <button
              onClick={() => setLanguage(language === "en" ? "ur" : "en")}
              className="ml-4 inline-flex items-center justify-center p-2 rounded-full bg-primary-50 text-primary-700 hover:bg-primary-100 transition-colors shadow-sm"
              title="Change Language"
            >
              <Globe className="w-5 h-5 mr-1" />
              <span className="text-xs font-bold uppercase">{language}</span>
            </button>

            <Link
              href="/admin"
              className="ml-4 inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              {t.nav.admin}
            </Link>
          </div>

          {/* Mobile menu button & lang toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setLanguage(language === "en" ? "ur" : "en")}
              className="inline-flex items-center justify-center p-2 rounded-full bg-primary-50 text-primary-700 hover:bg-primary-100 transition-colors shadow-sm"
            >
              <Globe className="w-4 h-4 mr-1" />
              <span className="text-[10px] font-bold uppercase">{language}</span>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-primary-700 hover:text-primary-900 hover:bg-primary-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-background border-b border-primary-200"
          >
            <div className="pt-2 pb-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${
                    pathname === link.href
                      ? "bg-primary-50 border-primary-500 text-primary-700"
                      : "border-transparent text-foreground hover:bg-primary-50 hover:border-primary-300 hover:text-primary-600"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/admin"
                onClick={() => setIsOpen(false)}
                className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-foreground hover:bg-primary-50 hover:border-primary-300 hover:text-primary-600"
              >
                {t.nav.admin}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
