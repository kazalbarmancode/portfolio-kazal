"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 z-50 w-full px-4 pt-4 sm:px-6 lg:px-8"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-violet-300/20 bg-[#140a2b]/80 px-5 py-3.5 shadow-[0_10px_45px_rgba(124,58,237,0.22)] backdrop-blur-2xl">
        {/* Brand Logo (KB Badge + Name & Role) */}
        <Link href="#home" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-purple-600 to-fuchsia-600 text-sm font-black tracking-tight text-white shadow-[0_0_20px_rgba(168,85,247,0.5)] transition duration-300 group-hover:scale-105">
            KB
          </div>
          <div className="leading-tight">
            <p className="text-base font-bold tracking-tight text-white sm:text-lg">
              Kazal <span className="gradient-text">Barman</span>
            </p>
            <p className="text-[11px] font-medium text-violet-200/75">
              Full Stack Developer
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative py-1 text-sm font-medium text-gray-200/85 transition duration-300 hover:text-violet-300"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Action Button (Download CV) */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="/Kazal_Barman_Resume.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(147,51,234,0.45)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_34px_rgba(192,132,252,0.65)]"
          >
            <span>Download CV</span>
            <Download size={15} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-300/20 bg-violet-500/10 text-white transition hover:border-violet-300/50 hover:bg-violet-500/20 lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2.5 max-w-7xl rounded-2xl border border-violet-300/20 bg-[#160b30]/95 p-4 shadow-[0_16px_45px_rgba(109,40,217,0.3)] backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-gray-200 transition hover:bg-violet-500/15 hover:text-violet-300"
                >
                  {link.name}
                </Link>
              ))}

              <a
                href="/Kazal_Barman_Resume.pdf"
                download
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-4 py-3 text-sm font-semibold text-white shadow-[0_0_22px_rgba(147,51,234,0.45)]"
              >
                <span>Download CV</span>
                <Download size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}