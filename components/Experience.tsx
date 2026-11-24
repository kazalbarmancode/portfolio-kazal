"use client";

import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  GraduationCap,
  CalendarDays,
  Sparkles,
} from "lucide-react";

const experiences = [
  {
    title: "Full Stack Developer",
    company: "Personal Projects",
    period: "2024 - Present",
    description:
      "Building modern, responsive and user-friendly web applications using React, Next.js, TypeScript, Node.js and MongoDB.",
  },
  {
    title: "Web Development",
    company: "Self Learning",
    period: "2023 - Present",
    description:
      "Learning and practicing frontend and backend development, REST APIs, authentication and database management.",
  },
];

const education = [
  {
    title: "Political Science (Undergraduate)",
    institution: "Fulchari Govt. Collage",
    period: "2024 - Present",
    description:
      "Pursuing undergraduate studies in Political Science while actively building full-stack web applications and real-world projects.",
  },
  {
    title: "Web Development",
    institution: "Self Learning & Practical Projects",
    period: "Ongoing",
    description:
      "Developing practical skills through real-world projects and continuous learning of modern web technologies.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden px-5 py-24 text-white sm:px-8 lg:px-16"
    >
      {/* Violet, Purple & Magenta Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 left-10 h-80 w-80 rounded-full bg-violet-500/22 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 bottom-16 h-96 w-96 rounded-full bg-purple-600/22 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-500/15 blur-[135px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-300/30 bg-violet-500/15 px-4 py-1.5 text-sm font-medium text-violet-200 backdrop-blur-md">
            <Sparkles size={15} className="text-violet-300" />
            <span>My Journey</span>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Experience &amp; <span className="gradient-text">Education</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-200/85 sm:text-base">
            My professional journey, learning experience and the skills I have
            developed along the way.
          </p>
        </motion.div>

        {/* Main Grid */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-14">
          {/* Experience */}
          <div>
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/25 bg-violet-500/15 text-violet-300 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                <BriefcaseBusiness size={21} />
              </div>
              <h3 className="text-2xl font-bold text-white">Experience</h3>
            </div>

            <div className="relative space-y-6 border-l border-violet-400/35 pl-6">
              {experiences.map((item, index) => (
                <motion.div
                  key={`${item.title}-${item.company}`}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="group relative"
                >
                  <div className="absolute top-7 -left-[31px] h-3.5 w-3.5 rounded-full border-2 border-violet-300 bg-[#1a0b33] shadow-[0_0_14px_rgba(192,132,252,0.85)]" />

                  <div className="glass-card rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-300/45 hover:shadow-[0_16px_45px_rgba(139,92,246,0.3)]">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full border border-violet-300/25 bg-violet-500/15 px-3 py-1 text-xs font-medium text-violet-200">
                        Experience
                      </span>

                      <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-gray-200/85">
                        <CalendarDays size={13} className="text-violet-300" />
                        {item.period}
                      </span>
                    </div>

                    <h4 className="text-xl font-bold text-white transition-colors group-hover:text-violet-300">
                      {item.title}
                    </h4>

                    <p className="mt-1.5 text-sm font-semibold text-violet-300">
                      {item.company}
                    </p>

                    <p className="mt-3.5 text-sm leading-7 text-gray-200/85">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-300/25 bg-purple-500/15 text-purple-300 shadow-[0_0_20px_rgba(192,132,252,0.2)]">
                <GraduationCap size={22} />
              </div>
              <h3 className="text-2xl font-bold text-white">Education</h3>
            </div>

            <div className="relative space-y-6 border-l border-purple-400/35 pl-6">
              {education.map((item, index) => (
                <motion.div
                  key={`${item.title}-${item.institution}`}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="group relative"
                >
                  <div className="absolute top-7 -left-[31px] h-3.5 w-3.5 rounded-full border-2 border-purple-300 bg-[#1a0b33] shadow-[0_0_14px_rgba(232,121,249,0.85)]" />

                  <div className="glass-card rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-300/45 hover:shadow-[0_16px_45px_rgba(168,85,247,0.3)]">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full border border-purple-300/25 bg-purple-500/15 px-3 py-1 text-xs font-medium text-purple-200">
                        Education
                      </span>

                      <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-gray-200/85">
                        <CalendarDays size={13} className="text-purple-300" />
                        {item.period}
                      </span>
                    </div>

                    <h4 className="text-xl font-bold text-white transition-colors group-hover:text-purple-300">
                      {item.title}
                    </h4>

                    <p className="mt-1.5 text-sm font-semibold text-purple-300">
                      {item.institution}
                    </p>

                    <p className="mt-3.5 text-sm leading-7 text-gray-200/85">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}