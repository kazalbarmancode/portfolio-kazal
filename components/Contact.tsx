"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  ArrowUpRight,
  Code2,
  BriefcaseBusiness,
} from "lucide-react";

const CONTACT_EMAIL = "kazalbarman@gmail.com";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const mailtoLink = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-5 py-24 text-white sm:px-8 lg:px-16"
    >
      {/* Violet, Purple & Magenta Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-10 h-80 w-80 rounded-full bg-violet-500/22 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 bottom-10 h-96 w-96 rounded-full bg-purple-600/22 blur-[140px]"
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
            Get In Touch
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Let&apos;s Work <span className="gradient-text">Together</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-200/85 sm:text-base">
            Have a project in mind? Let&apos;s discuss how we can create
            something amazing together.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 lg:col-span-2"
          >
            <div className="glass-card rounded-3xl p-7">
              <h3 className="text-2xl font-bold text-white">
                Contact Information
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-200/85">
                Feel free to reach out. I&apos;m always open to discussing new
                projects and opportunities.
              </p>

              <div className="mt-8 space-y-5">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="group flex items-center gap-4 rounded-2xl border border-violet-300/15 bg-white/[0.03] p-4 transition duration-300 hover:border-violet-300/40 hover:bg-violet-500/10"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-300/25 bg-violet-500/15 text-violet-300 shadow-[0_0_20px_rgba(168,85,247,0.2)] transition group-hover:bg-violet-500/25">
                    <Mail size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-violet-200/75">
                      Email Me
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-white">
                      {CONTACT_EMAIL}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="ml-auto shrink-0 text-violet-200/70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-300"
                    size={18}
                  />
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-violet-300/15 bg-white/[0.03] p-4 transition duration-300 hover:border-violet-300/35 hover:bg-violet-500/10">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-300/25 bg-violet-500/15 text-violet-300 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-violet-200/75">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      Bangladesh
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-violet-300/15 pt-6">
                <p className="mb-4 text-sm font-medium text-gray-200/85">
                  Connect With Me
                </p>

                <div className="flex gap-3">
                  <a
                    href="https://github.com/kazalbarmancode"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/20 bg-white/[0.04] text-gray-200 transition hover:-translate-y-0.5 hover:border-violet-300/60 hover:bg-violet-500/20 hover:text-violet-200"
                  >
                    <Code2 size={21} />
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
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-3xl p-6 sm:p-8"
            >
              <h3 className="mb-7 text-2xl font-bold text-white">
                Send Me a Message
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-200">
                    Your Name
                  </label>
                  <input
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-violet-300/20 bg-[#180c30]/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-400/60 focus:border-violet-400 focus:bg-[#1f103d] focus:shadow-[0_0_18px_rgba(168,85,247,0.25)]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-200">
                    Your Email
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-violet-300/20 bg-[#180c30]/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-400/60 focus:border-violet-400 focus:bg-[#1f103d] focus:shadow-[0_0_18px_rgba(168,85,247,0.25)]"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm font-medium text-gray-200">
                  Subject
                </label>
                <input
                  required
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  className="w-full rounded-xl border border-violet-300/20 bg-[#180c30]/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-400/60 focus:border-violet-400 focus:bg-[#1f103d] focus:shadow-[0_0_18px_rgba(168,85,247,0.25)]"
                />
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm font-medium text-gray-200">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  className="w-full resize-none rounded-xl border border-violet-300/20 bg-[#180c30]/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-400/60 focus:border-violet-400 focus:bg-[#1f103d] focus:shadow-[0_0_18px_rgba(168,85,247,0.25)]"
                />
              </div>

              <button
                type="submit"
                className="purple-button mt-6 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-semibold text-white sm:w-auto"
              >
                <span>Send Message</span>
                <Send size={17} />
              </button>

              <p className="mt-4 text-xs text-gray-300/75">
                This form opens your default email application to send the
                message.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}