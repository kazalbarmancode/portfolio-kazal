
"use client"

import { motion } from "framer-motion"
import {
  ArrowRight,
  Download,
  Code2,
} from "lucide-react"
import Image from "next/image"
import {
  FaGithub,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa"

const PROFILE_IMAGE = "/images/My pic.jpg"
const RESUME_PATH = "/Kazal_Barman_Resume.pdf"

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
}

const socialClass =
  "flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 backdrop-blur-lg transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/60 hover:bg-purple-500/20 hover:text-white hover:shadow-[0_0_22px_rgba(139,92,246,0.25)]"

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden px-5 pb-20 pt-32 text-white sm:px-8 lg:px-12"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-[#211137] via-[#19102d] to-[#100b20]" />

      {/* Ambient Glow */}
      <div className="pointer-events-none absolute -left-40 top-0 -z-10 h-125 w-125 rounded-full bg-purple-600/25 blur-[150px]" />

      <div className="pointer-events-none absolute right-0 top-10 -z-10 h-125 w-125 rounded-full bg-violet-500/25 blur-[160px]" />

      <div className="pointer-events-none absolute bottom-0 left-1/3 -z-10 h-87.5 w-137 rounded-full bg-fuchsia-600/15 blur-[150px]" />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-indigo-950/40 to-transparent" />

      {/* Main Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-12">

        {/* LEFT CONTENT */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7"
        >
          {/* Greeting */}
          <motion.div
            variants={itemVariants}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-purple-300/25 bg-purple-500/10 px-5 py-2 text-sm font-medium text-purple-100 shadow-[0_0_25px_rgba(139,92,246,0.12)] backdrop-blur-xl"
          >
            <motion.span
              animate={{ rotate: [0, 15, -10, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="inline-block"
            >
              👋
            </motion.span>
            Hello, I am
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl font-extrabold leading-[1.12] tracking-tight sm:text-6xl lg:text-[76px]"
          >
            <span className="text-white">Kazal </span>

            <span className="bg-linear-to-r from-violet-300 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(168,85,247,0.3)]">
              Barman
            </span>
          </motion.h1>

          {/* Role */}
          <motion.h2
            variants={itemVariants}
            className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-[48px]"
          >
            <span className="text-white">Full Stack </span>

            <span className="bg-linear-to-r from-violet-300 via-purple-300 to-indigo-300 bg-clip-text text-transparent">
              Developer
            </span>
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mt-7 max-w-xl text-base leading-8 text-gray-300 sm:text-lg"
          >
            I build modern, scalable and user-friendly web
            applications with Next.js, React and Node.js.
            Turning creative ideas into powerful digital
            experiences.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-3 rounded-xl border border-purple-300/20 bg-linear-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-7 py-4 text-sm font-semibold text-white shadow-[0_8px_35px_rgba(139,92,246,0.35)] transition-shadow duration-300 hover:shadow-[0_10px_45px_rgba(168,85,247,0.55)]"
            >
              <span>View My Projects</span>

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </motion.a>

            <motion.a
              href={RESUME_PATH}
              download
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 rounded-xl border border-purple-300/25 bg-white/6 px-7 py-4 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:border-purple-300/60 hover:bg-purple-500/15"
            >
              <Download size={17} className="text-purple-300" />
              Download CV
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="https://github.com/kazalbarmancode"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              whileHover={{ y: -5, scale: 1.08 }}
              whileTap={{ scale: 0.93 }}
              className={socialClass}
            >
              <FaGithub size={20} />
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/kazal-barman11"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              whileHover={{ y: -5, scale: 1.08 }}
              whileTap={{ scale: 0.93 }}
              className={socialClass}
            >
              <FaLinkedinIn size={19} />
            </motion.a>

            <motion.a
              href="#projects"
              aria-label="Projects"
              whileHover={{ y: -5, scale: 1.08 }}
              whileTap={{ scale: 0.93 }}
              className={socialClass}
            >
              <Code2 size={20} />
            </motion.a>

            <motion.a
              href="https://www.youtube.com/@WonderToon"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              whileHover={{ y: -5, scale: 1.08 }}
              whileTap={{ scale: 0.93 }}
              className={socialClass}
            >
              <FaYoutube size={20} />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* RIGHT PORTRAIT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.3,
            ease: "easeOut",
          }}
          className="relative mx-auto flex w-full max-w-107.5 items-center justify-center lg:col-span-5"
        >
          {/* Outer Glow */}
          <motion.div
            animate={{
              scale: [0.9, 1.05, 0.9],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 rounded-full bg-violet-600/30 blur-[100px]"
          />

          {/* Decorative Ring */}
          <motion.div
            animate={{ rotate: [6, 10, 6] }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-5 rounded-[45%_55%_50%_50%] border border-purple-300/40 shadow-[0_0_40px_rgba(168,85,247,0.18)]"
          />

          <motion.div
            animate={{ rotate: [-6, -10, -6] }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-9 rounded-[50%_45%_55%_45%] border border-fuchsia-400/25"
          />

          {/* Decorative Dots */}
          <div className="absolute -left-4 top-12 z-20 grid grid-cols-3 gap-3 opacity-70">
            {Array.from({ length: 9 }).map((_, i) => (
              <motion.span
                key={i}
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{
                  duration: 2,
                  delay: i * 0.12,
                  repeat: Infinity,
                }}
                className="h-1.5 w-1.5 rounded-full bg-purple-300"
              />
            ))}
          </div>

          <div className="absolute -right-3 bottom-16 z-20 grid grid-cols-3 gap-3 opacity-70">
            {Array.from({ length: 9 }).map((_, i) => (
              <motion.span
                key={i}
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{
                  duration: 2,
                  delay: i * 0.12,
                  repeat: Infinity,
                }}
                className="h-1.5 w-1.5 rounded-full bg-fuchsia-300"
              />
            ))}
          </div>

          {/* Portrait Frame */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative z-10 w-full rounded-[30px] border border-purple-300/30 bg-linear-to-br from-purple-400/20 via-violet-500/10 to-fuchsia-500/20 p-2 shadow-[0_20px_80px_rgba(124,58,237,0.30)] backdrop-blur-xl"
          >
            <div className="relative aspect-4/5 w-full overflow-hidden rounded-[23px] bg-linear-to-br from-[#30204a] to-[#160d29]">
              <Image
                src={PROFILE_IMAGE}
                alt="Kazal Barman - Full Stack Developer"
                fill
                sizes="(max-width: 768px) 100vw, 430px"
                className="object-cover object-top"
                priority
              />

              {/* Image Bottom Gradient */}
              <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-[#1b1030]/80 to-transparent" />
            </div>
          </motion.div>

          {/* Floating Tag */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-xl border border-purple-300/25 bg-[#25153d]/90 px-6 py-3 shadow-[0_10px_35px_rgba(139,92,246,0.25)] backdrop-blur-xl"
          >
            <p className="text-sm font-semibold text-white">
              Dream Big, Code Bigger.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
