
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUp,
  BriefcaseBusiness,
  Mail,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";

const CONTACT_EMAIL = "kazalbarman@gmail.com";

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut" as const,
    },
  },
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-violet-300/20 bg-[#120826]/85 px-5 pt-16 text-white backdrop-blur-2xl sm:px-8 lg:px-16">
      {/* Violet, Purple & Magenta Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-1/2 h-72 w-136 -translate-x-1/2 rounded-full bg-purple-600/25 blur-[135px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-10 h-60 w-60 rounded-full bg-violet-500/15 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-12 pb-12 md:grid-cols-2 lg:grid-cols-4"
        >
          {/* Brand */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-2"
          >
            <Link
              href="#home"
              className="group inline-flex items-center gap-3"
            >
              <div className="relative h-11 w-11 overflow-hidden rounded-xl border-2 border-violet-400/60 shadow-[0_0_20px_rgba(168,85,247,0.5)] transition duration-300 group-hover:scale-105 group-hover:shadow-[0_0_28px_rgba(168,85,247,0.75)]">
                <Image
                  src="/images/My pic.jpg"
                  alt="Kazal Barman"
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>

              <span className="text-xl font-bold text-white">
                Kazal <span className="gradient-text">Barman</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-200/85">
              Full Stack Web Developer passionate about creating modern,
              responsive and user-friendly digital experiences.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex gap-3">
              <motion.a
                href="https://github.com/kazalbarmancode"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                whileHover={{ y: -5, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/20 bg-white/4 text-gray-200 transition hover:border-violet-300/60 hover:bg-violet-500/20 hover:text-violet-200"
              >
                <FaGithub size={20} />
              </motion.a>

              <motion.a
                href="https://www.linkedin.com/in/kazal-barman11"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                whileHover={{ y: -5, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/20 bg-white/4 text-gray-200 transition hover:border-violet-300/60 hover:bg-violet-500/20 hover:text-violet-200"
              >
                <BriefcaseBusiness size={21} />
              </motion.a>

              <motion.a
                href={`mailto:${CONTACT_EMAIL}`}
                aria-label="Email"
                whileHover={{ y: -5, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/20 bg-white/4 text-gray-200 transition hover:border-violet-300/60 hover:bg-violet-500/20 hover:text-violet-200"
              >
                <Mail size={20} />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h3 className="mb-6 text-lg font-bold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3.5">
              {footerLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.06,
                  }}
                >
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm font-medium text-gray-200/80 transition duration-300 hover:translate-x-1 hover:text-violet-300"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-400 opacity-0 transition group-hover:opacity-100" />
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants}>
            <h3 className="mb-6 text-lg font-bold text-white">
              Let&apos;s Connect
            </h3>

            <p className="text-sm leading-7 text-gray-200/85">
              Have an idea or project? Let&apos;s build something amazing
              together.
            </p>

            <motion.a
              href={`mailto:${CONTACT_EMAIL}`}
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-violet-300/30 bg-violet-500/15 px-4 py-2 text-sm font-semibold text-violet-200 transition hover:border-violet-300/60 hover:bg-violet-500/25 hover:text-white"
            >
              <Mail size={16} />
              <span>Get In Touch</span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-between gap-5 border-t border-violet-300/15 py-7 text-center sm:flex-row sm:text-left"
        >
          <p className="text-xs text-gray-300/75 sm:text-sm">
            © {currentYear} Kazal Barman. All rights reserved.
          </p>

          <motion.a
            href="#home"
            whileHover={{ y: -5, scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-300/35 bg-violet-500/15 text-violet-200 shadow-[0_0_18px_rgba(168,85,247,0.25)] transition hover:border-violet-300/70 hover:bg-violet-500/25 hover:text-white"
          >
            <ArrowUp size={20} />
          </motion.a>
        </motion.div>
      </div>
    </footer>
  );
}
