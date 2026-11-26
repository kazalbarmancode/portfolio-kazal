"use client"

import { motion } from "framer-motion"
import { ExternalLink } from "lucide-react"
import Image from "next/image"
import { FaGithub } from "react-icons/fa"

const projects = [
  {
    title: "SalonBook",
    category: "Full Stack Web Application",
    description:
      "A modern salon and beauty wellness booking platform where users can explore services across categories and manage appointments.",
    image: "/images/salonbook.png",
    technologies: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS"],
    live: "https://solonbook-client-obo9.vercel.app",
    github: "https://github.com/kazalbarmancode/solonbook-client",
  },
  {
    title: "StudioSpace",
    category: "Full Stack Platform",
    description:
      "A full-stack studio rental and travel package booking platform featuring modern UI components, authentication and backend APIs.",
    image: "/images/studiospace.png",
    technologies: ["Next.js", "Express.js", "MongoDB", "Tailwind CSS"],
    live: "https://cat-harry.vercel.app",
    github: "https://github.com/kazalbarmancode/cat-harry",
  },
  {
  title: "Bazardor",
  category: "Daily Bazar Price Tracker",
  description:
    "A full-stack daily bazar price tracking platform where users can explore and monitor everyday grocery and essential product prices.",
  image: "/images/bazardor.png",
  technologies: ["React", "Express.js", "MongoDB", "Tailwind CSS"],
  live: "https://bazar-dor-brown.vercel.app",
  github: "https://github.com/kazalbarmancode/bazar-dor",
},
]

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32"
    >
      {/* Violet, Purple & Magenta Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -right-32 h-96 w-96 rounded-full bg-purple-600/25 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 left-10 h-80 w-80 rounded-full bg-violet-500/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-500/15 blur-[135px]"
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
            My Recent Work
          </span>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Featured <span className="gradient-text">Projects</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-200/85 sm:text-base">
            Some of the projects I have built using modern web technologies.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="glass-card group overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-2 hover:border-violet-300/45 hover:shadow-[0_18px_50px_rgba(147,51,234,0.32)]"
            >
              {/* Project Image */}
              <div className="relative aspect-16/10 overflow-hidden bg-linear-to-br from-violet-900/40 to-[#180c30]">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={800}
                  height={500}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#130828]/80 via-transparent to-transparent" />

                <span className="absolute bottom-4 left-4 rounded-full border border-violet-300/25 bg-[#1b0d38]/75 px-3 py-1.5 text-xs font-medium text-violet-200 backdrop-blur-xl">
                  {project.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-bold text-white transition group-hover:text-violet-300">
                    {project.title}
                  </h3>
                </div>

                <p className="mt-3.5 min-h-20 text-sm leading-7 text-gray-200/85">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-violet-300/25 bg-violet-500/15 px-3 py-1 text-xs font-medium text-violet-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="mt-7 flex items-center gap-3 border-t border-violet-300/15 pt-5">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="purple-button flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-white"
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={16} />
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`GitHub repository for ${project.title}`}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/20 bg-white/4 text-gray-200 transition hover:-translate-y-0.5 hover:border-violet-300/60 hover:bg-violet-500/20 hover:text-violet-200"
                  >
                    <FaGithub size={19} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}