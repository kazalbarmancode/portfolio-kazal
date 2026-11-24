"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Palette,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Code2,
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend Development",
    icon: Database,
    skills: ["Node.js", "Express.js", "MongoDB", "REST API"],
  },
  {
    title: "UI & Design",
    icon: Palette,
    skills: ["Responsive Design", "Figma", "Shadcn UI", "Framer Motion"],
  },
  {
    title: "Tools & Technologies",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Postman", "Vercel"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32"
    >
      {/* Violet, Purple & Magenta Ambient Lighting */}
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
        <div className="grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card group rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-300/45 hover:shadow-[0_18px_45px_rgba(147,51,234,0.28)] sm:p-8"
              >
                <div className="mb-7 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-300/25 bg-violet-500/15 text-violet-300 shadow-[0_0_20px_rgba(168,85,247,0.2)] transition duration-300 group-hover:scale-105 group-hover:bg-violet-500/25">
                    <Icon size={24} />
                  </div>

                  <h3 className="text-lg font-bold text-white sm:text-xl">
                    {group.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-violet-300/20 bg-[#1a0d36]/80 px-4 py-2 text-sm font-medium text-gray-200 transition duration-300 hover:-translate-y-0.5 hover:border-violet-300/60 hover:bg-violet-500/20 hover:text-violet-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}