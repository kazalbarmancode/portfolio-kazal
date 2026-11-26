"use client"

import { motion } from "framer-motion"
import { Code2, Code2Icon, Database, Palette, Wrench } from "lucide-react"

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaFigma,
} from "react-icons/fa"

import {
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiPostman,
  SiVercel,
  SiFramer,
  SiShadcnui,
  SiApifox,
} from "react-icons/si"

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Code2,
    skills: [
      { name: "HTML", icon: FaHtml5, color: "text-orange-500" },
      { name: "CSS", icon: FaCss3Alt, color: "text-blue-500" },
      { name: "JavaScript", icon: FaJs, color: "text-yellow-400" },
      { name: "TypeScript", icon: SiTypescript, color: "text-blue-400" },
      { name: "React", icon: FaReact, color: "text-cyan-400" },
      { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-300" },
    ],
  },
  {
    title: "Backend Development",
    icon: Database,
    skills: [
      { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
      { name: "Express.js", icon: SiExpress, color: "text-gray-200" },
      { name: "MongoDB", icon: SiMongodb, color: "text-green-400" },
      { name: "REST API", icon: SiApifox, color: "text-purple-400" },
    ],
  },
  {
    title: "UI & Design",
    icon: Palette,
    skills: [
      { name: "Responsive Design", icon: Palette, color: "text-pink-400" },
      { name: "Figma", icon: FaFigma, color: "text-purple-400" },
      { name: "Shadcn UI", icon: SiShadcnui, color: "text-white" },
      { name: "Framer Motion", icon: SiFramer, color: "text-pink-400" },
    ],
  },
  {
    title: "Tools & Technologies",
    icon: Wrench,
    skills: [
      { name: "Git", icon: FaGitAlt, color: "text-orange-500" },
      { name: "GitHub", icon: FaGithub, color: "text-white" },
      {
        name: "VS Code",
        icon: Code2Icon,
      },
      { name: "Postman", icon: SiPostman, color: "text-orange-400" },
      { name: "Vercel", icon: SiVercel, color: "text-white" },
    ],
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut" as const,
    },
  },
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32"
    >
      {/* Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 h-80 w-96 -translate-x-1/2 rounded-full bg-violet-500/22 blur-[135px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 bottom-16 h-80 w-80 rounded-full bg-purple-600/20 blur-[135px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 left-10 h-72 w-72 rounded-full bg-fuchsia-500/15 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/30 bg-violet-500/15 px-4 py-1.5 text-sm font-medium text-violet-200 backdrop-blur-md">
            My Expertise
          </span>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Technical <span className="gradient-text">Skills</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-200/85 sm:text-base">
            Technologies and tools I use to create modern digital experiences.
          </p>
        </motion.div>

        {/* Skill Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-6 sm:grid-cols-2"
        >
          {skillGroups.map((group) => {
            const Icon = group.icon

            return (
              <motion.div
                key={group.title}
                variants={cardVariants}
                whileHover={{ y: -5 }}
                className="glass-card group rounded-3xl p-6 transition-all duration-300 hover:border-violet-300/45 hover:shadow-[0_18px_45px_rgba(147,51,234,0.28)] sm:p-8"
              >
                {/* Card Heading */}
                <div className="mb-7 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-300/25 bg-violet-500/15 text-violet-300 shadow-[0_0_20px_rgba(168,85,247,0.2)] transition duration-300 group-hover:scale-105 group-hover:bg-violet-500/25">
                    <Icon size={24} />
                  </div>

                  <h3 className="text-lg font-bold text-white sm:text-xl">
                    {group.title}
                  </h3>
                </div>

                {/* Technology Icons */}
                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => {
                    const SkillIcon = skill.icon

                    return (
                      <motion.div
                        key={skill.name}
                        whileHover={{ y: -4, scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        className="flex items-center gap-2.5 rounded-xl border border-violet-300/20 bg-[#1a0d36]/80 px-3.5 py-2.5 text-sm font-medium text-gray-200 transition-all duration-300 hover:border-violet-300/60 hover:bg-violet-500/20 hover:text-white"
                      >
                        <SkillIcon
                          className={`${skill.color} shrink-0`}
                          size={18}
                        />

                        <span>{skill.name}</span>
                      </motion.div>
                    )
                  })}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
