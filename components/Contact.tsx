
"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  ArrowUpRight,
  Code2,
  BriefcaseBusiness,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

const CONTACT_EMAIL = "kazalbarman@gmail.com";
const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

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
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut" as const,
    },
  },
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const [feedback, setFeedback] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus("error");
      setFeedback(
        "Contact form is not configured yet. Please try again later."
      );
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          from_name: "Kazal Portfolio",
          botcheck: "",
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        setFeedback("Your message has been sent successfully!");

        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        throw new Error(result.message || "Something went wrong.");
      }
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Failed to send your message. Please try again."
      );
    }
  };

  const inputClass =
    "w-full rounded-xl border border-violet-300/20 bg-[#180c30]/80 px-4 py-3 text-sm text-white outline-none transition duration-300 placeholder:text-gray-400/60 hover:border-violet-300/40 focus:border-violet-400 focus:bg-[#1f103d] focus:shadow-[0_0_20px_rgba(168,85,247,0.22)]";

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-5 py-24 text-white sm:px-8 lg:px-16"
    >
      {/* Ambient Lighting */}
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
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-16 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-300/30 bg-violet-500/15 px-4 py-1.5 text-sm font-medium text-violet-200 backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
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
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="space-y-6 lg:col-span-2"
          >
            <motion.div
              variants={itemVariants}
              className="glass-card rounded-3xl p-7"
            >
              <h3 className="text-2xl font-bold text-white">
                Contact Information
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-200/85">
                Feel free to reach out. I&apos;m always open to discussing
                new projects and opportunities.
              </p>

              <div className="mt-8 space-y-5">
                <motion.a
                  variants={itemVariants}
                  href={`mailto:${CONTACT_EMAIL}`}
                  whileHover={{ x: 5 }}
                  className="group flex items-center gap-4 rounded-2xl border border-violet-300/15 bg-white/3 p-4 transition duration-300 hover:border-violet-300/40 hover:bg-violet-500/10"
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
                </motion.a>

                <motion.div
                  variants={itemVariants}
                  className="flex items-center gap-4 rounded-2xl border border-violet-300/15 bg-white/4 p-4 transition duration-300 hover:border-violet-300/35 hover:bg-violet-500/10"
                >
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
                </motion.div>
              </div>

              <div className="mt-8 border-t border-violet-300/15 pt-6">
                <p className="mb-4 text-sm font-medium text-gray-200/85">
                  Connect With Me
                </p>

                <div className="flex gap-3">
                  <motion.a
                    href="https://github.com/kazalbarmancode"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    whileHover={{ y: -5, scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/20 bg-white/4 text-gray-200 transition hover:border-violet-300/60 hover:bg-violet-500/20 hover:text-violet-200"
                  >
                    <Code2 size={21} />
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
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-3xl p-6 sm:p-8"
            >
              <h3 className="mb-7 text-2xl font-bold text-white">
                Send Me a Message
              </h3>

              {/* Honeypot spam protection */}
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex={-1}
                aria-hidden="true"
              />

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <motion.div variants={itemVariants}>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-sm font-medium text-gray-200"
                    >
                      Your Name
                    </label>

                    <input
                      id="contact-name"
                      required
                      maxLength={100}
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className={inputClass}
                    />
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-sm font-medium text-gray-200"
                    >
                      Your Email
                    </label>

                    <input
                      id="contact-email"
                      required
                      type="email"
                      maxLength={254}
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className={inputClass}
                    />
                  </motion.div>
                </div>

                <motion.div variants={itemVariants}>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-sm font-medium text-gray-200"
                  >
                    Subject
                  </label>

                  <input
                    id="contact-subject"
                    required
                    maxLength={150}
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Enter subject"
                    className={inputClass}
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-medium text-gray-200"
                  >
                    Message
                  </label>

                  <textarea
                    id="contact-message"
                    required
                    minLength={10}
                    maxLength={5000}
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message..."
                    className={`${inputClass} resize-none`}
                  />
                </motion.div>
              </motion.div>

              {/* Success / Error Feedback */}
              <AnimatePresence mode="wait">
                {feedback && (
                  <motion.div
                    key={status}
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8 }}
                    role="status"
                    aria-live="polite"
                    className={`mt-5 flex items-start gap-3 rounded-xl border p-4 text-sm ${
                      status === "success"
                        ? "border-green-400/25 bg-green-500/10 text-green-300"
                        : "border-red-400/25 bg-red-500/10 text-red-300"
                    }`}
                  >
                    {status === "success" ? (
                      <CheckCircle2 size={19} className="shrink-0" />
                    ) : (
                      <AlertCircle size={19} className="shrink-0" />
                    )}
                    <p>{feedback}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={status === "loading"}
                whileHover={
                  status !== "loading"
                    ? { scale: 1.02, y: -2 }
                    : undefined
                }
                whileTap={
                  status !== "loading" ? { scale: 0.97 } : undefined
                }
                className="purple-button mt-6 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : status === "success" ? (
                  <>
                    <CheckCircle2 size={18} />
                    <span>Message Sent</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={17} />
                  </>
                )}
              </motion.button>

              <p className="mt-4 text-xs text-gray-300/75">
                Your message will be delivered directly to my email inbox.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
