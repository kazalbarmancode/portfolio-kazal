"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUp,
  BriefcaseBusiness,
  Heart,
  Mail,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

const CONTACT_EMAIL = "kazalbarman@gmail.com";

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-violet-300/20 bg-[#120826]/85 px-5 pt-16 text-white backdrop-blur-2xl sm:px-8 lg:px-16">
      {/* Violet, Purple & Magenta Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-1/2 h-72 w-[34rem] -translate-x-1/2 rounded-full bg-purple-600/25 blur-[135px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-10 h-60 w-60 rounded-full bg-violet-500/15 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-12 pb-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="#home" className="group inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-purple-600 to-fuchsia-600 text-base font-black text-white shadow-[0_0_22px_rgba(168,85,247,0.45)] transition duration-300 group-hover:scale-105">
                KB
              </div>
              <span className="text-xl font-bold text-white">
                Kazal <span className="gradient-text">Barman</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-200/85">
              Full Stack Web Developer passionate about creating modern,
              responsive and user-friendly digital experiences.
            </p>

            <div className="mt-6 flex gap-3">
              <a
                href="https://github.com/kazalbarmancode"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/20 bg-white/[0.04] text-gray-200 transition hover:-translate-y-0.5 hover:border-violet-300/60 hover:bg-violet-500/20 hover:text-violet-200"
              >
                <FaGithub size={20} />
              </a>

              <a
                href="https://www.linkedin.com/in/kazal-barman11"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/20 bg-white/[0.04] text-gray-200 transition hover:-translate-y-0.5 hover:border-violet-300/60 hover:bg-violet-500/20 hover:text-violet-200"
              >
                <BriefcaseBusiness size={21} />
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                aria-label="Email"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/20 bg-white/[0.04] text-gray-200 transition hover:-translate-y-0.5 hover:border-violet-300/60 hover:bg-violet-500/20 hover:text-violet-200"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-white">Quick Links</h3>

            <ul className="space-y-3.5">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-gray-200/80 transition hover:pl-2 hover:text-violet-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-white">
              Let&apos;s Connect
            </h3>

            <p className="text-sm leading-7 text-gray-200/85">
              Have an idea or project? Let&apos;s build something amazing
              together.
            </p>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-violet-300/30 bg-violet-500/15 px-4 py-2 text-sm font-semibold text-violet-200 transition hover:border-violet-300/60 hover:bg-violet-500/25 hover:text-white"
            >
              <Mail size={16} />
              <span>Get In Touch</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-violet-300/15 py-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-gray-300/75 sm:text-sm">
            © {currentYear} Kazal Barman. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-xs text-gray-300/75 sm:text-sm">
            Made with{" "}
            <Heart
              size={14}
              className="fill-fuchsia-400 text-fuchsia-400 drop-shadow-[0_0_8px_rgba(232,121,249,0.6)]"
            />{" "}
            by Kazal
          </p>

          <motion.a
            href="#home"
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-300/35 bg-violet-500/15 text-violet-200 shadow-[0_0_18px_rgba(168,85,247,0.25)] transition hover:border-violet-300/70 hover:bg-violet-500/25 hover:text-white"
          >
            <ArrowUp size={20} />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}