"use client";

import { motion } from "framer-motion";

import { navLinks } from "@/data/portfolio";

export function Navbar({ activeSection }: { activeSection: string }) {
  return (
    <motion.header
      animate={{ opacity: 1, y: 0 }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
      initial={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-slate-950/65 px-4 py-3 shadow-[0_20px_80px_rgba(15,23,42,0.45)] backdrop-blur-xl sm:px-6">
        <a
          className="text-sm font-semibold tracking-[0.2em] text-white sm:text-base"
          href="#home"
        >
          Maryam Ashfaq
        </a>
        <nav className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 text-xs text-slate-300 sm:text-sm">
          {navLinks.map((link) => {
            const isActive = activeSection === link.sectionId;

            return (
              <a
                key={link.sectionId}
                className={`rounded-full px-3 py-2 transition ${
                  isActive
                    ? "bg-gradient-to-r from-violet-500 to-sky-500 text-white shadow-[0_10px_30px_rgba(96,165,250,0.25)]"
                    : "hover:bg-white/10 hover:text-white"
                }`}
                href={link.href}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      </div>
    </motion.header>
  );
}
