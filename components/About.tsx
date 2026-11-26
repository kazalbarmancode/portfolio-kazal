
"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Mail,
  MapPin,
  Rocket,
  Target,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";

// চাইলে public/ ফোল্ডারে ছবি রেখে এখানে path দিতে পারো
const ABOUT_IMAGE = "";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing clean, maintainable and efficient code.",
  },
  {
    icon: Rocket,
    title: "Modern Development",
    description: "Building modern and responsive web experiences.",
  },
  {
    icon: Target,
    title: "Problem Solving",
    description: "Turning ideas and challenges into practical solutions.",
  },
];

const contactInfo = [
  {
    icon: MapPin,
    label: "Location",
    value: "Bangladesh",
  },
  {
    icon: Mail,
    label: "Email",
    value: "kazalbarman@gmail.com",
    href: "mailto:kazalbarman@gmail.com",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32"
    >
      {/* Ambient Purple & Violet Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/4 h-80 w-80 rounded-full bg-violet-500/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 bottom-16 h-96 w-96 rounded-full bg-purple-600/20 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-300/30 bg-violet-500/15 px-4 py-1.5 text-sm font-medium text-violet-200 backdrop-blur-md">
            Get To Know Me
          </span>

          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            About <span className="gradient-text">Me</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-200/85 sm:text-base">
            A little introduction about who I am and what I love to do.
          </p>
        </motion.div>

        {/* Main About Grid */}
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Bio & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-card rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-[2.5px] text-violet-300 uppercase">
              Who I Am
            </p>

            <h3 className="mt-3 text-2xl leading-snug font-bold text-white sm:text-3xl">
              Passionate Full Stack Developer from{" "}
              <span className="gradient-text">Bangladesh</span>
            </h3>

            <p className="mt-5 text-sm leading-8 text-gray-200/90 sm:text-base">
              I&apos;m Kazal Barman, a passionate Full Stack Developer from
              Bangladesh. I love building innovative web solutions, working
              with Next.js, React, TypeScript, Node.js and MongoDB, and
              constantly learning new technologies.
            </p>

            <p className="mt-4 text-sm leading-8 text-gray-300/85 sm:text-base">
              My goal is to build scalable, responsive and user-friendly web
              applications with clean architecture, thoughtful UI/UX and
              attention to detail.
            </p>

            <div className="mt-7">
              <a
                href="#skills"
                className="group inline-flex items-center gap-2 rounded-full border border-violet-300/35 bg-violet-500/15 px-5 py-2.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-violet-300/70 hover:bg-violet-500/25"
              >
                <span>Learn More</span>
                <ArrowRight
                  size={16}
                  className="text-violet-300 transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>

            {/* Highlights */}
            <div className="mt-9 grid gap-4 sm:grid-cols-3">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.1 }}
                    className="rounded-2xl border border-violet-300/15 bg-white/4 p-4 transition duration-300 hover:-translate-y-1 hover:border-violet-300/40 hover:bg-violet-500/10"
                  >
                    <Icon className="mb-3 text-violet-300" size={22} />

                    <h4 className="text-sm font-semibold text-white">
                      {item.title}
                    </h4>

                    <p className="mt-1.5 text-xs leading-6 text-gray-300/80">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Quick Info Card & Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            {/* Optional Image Card */}
            {ABOUT_IMAGE && (
              <div className="glass-card relative aspect-16/10 w-full overflow-hidden rounded-3xl p-2">
                <div className="relative h-full w-full overflow-hidden rounded-2xl">
                  <Image
                    src={ABOUT_IMAGE}
                    alt="Kazal Barman Workspace"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>
              </div>
            )}

            {/* Location & Email Card */}
            <div className="glass-card rounded-3xl p-6 sm:p-7">
              <div className="flex flex-col gap-5">
                {contactInfo.map((info) => {
                  const Icon = info.icon;

                  const content = (
                    <div className="flex items-center gap-4 rounded-2xl border border-violet-300/15 bg-white/3 p-4 transition duration-300 hover:border-violet-300/35 hover:bg-violet-500/10">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-300/25 bg-violet-500/15 text-violet-300 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                        <Icon size={20} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs font-medium text-gray-300/75">
                          {info.label}
                        </p>

                        <p className="mt-0.5 truncate text-sm font-semibold text-white sm:text-base">
                          {info.value}
                        </p>
                      </div>
                    </div>
                  );

                  return info.href ? (
                    <a
                      key={info.label}
                      href={info.href}
                      className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={info.label}>{content}</div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
