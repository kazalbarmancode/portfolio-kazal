
"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export default function ContactForm() {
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

  const inputClass =
    "w-full rounded-xl border border-violet-300/20 bg-[#180c30]/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-400/60 focus:border-violet-400 focus:bg-[#1f103d]";

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Message could not be sent.");
      }

      setStatus("success");
      setFeedback("Your message has been sent successfully!");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-card rounded-3xl p-6 sm:p-8"
    >
      <h3 className="mb-7 text-2xl font-bold text-white">
        Send Me a Message
      </h3>

      <div className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="mb-2 block text-sm text-gray-200">
              Your Name
            </label>
            <input
              id="contact-name"
              required
              maxLength={100}
              name="name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Enter your name"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-2 block text-sm text-gray-200">
              Your Email
            </label>
            <input
              id="contact-email"
              required
              type="email"
              maxLength={254}
              name="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="Enter your email"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="mb-2 block text-sm text-gray-200">
            Subject
          </label>
          <input
            id="contact-subject"
            required
            maxLength={150}
            name="subject"
            value={formData.subject}
            onChange={(e) =>
              setFormData({ ...formData, subject: e.target.value })
            }
            placeholder="Enter subject"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="mb-2 block text-sm text-gray-200">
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
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            placeholder="Write your message..."
            className={`${inputClass} resize-none`}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {feedback && (
          <motion.div
            key={status}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            role="status"
            aria-live="polite"
            className={`mt-5 flex items-center gap-3 rounded-xl border p-4 text-sm ${
              status === "success"
                ? "border-green-400/25 bg-green-500/10 text-green-300"
                : "border-red-400/25 bg-red-500/10 text-red-300"
            }`}
          >
            {status === "success" ? (
              <CheckCircle2 size={19} />
            ) : (
              <AlertCircle size={19} />
            )}
            {feedback}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="submit"
        disabled={status === "loading"}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        className="purple-button mt-6 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-semibold text-white transition disabled:opacity-60 sm:w-auto"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="animate-spin" size={18} />
            Sending Message...
          </>
        ) : status === "success" ? (
          <>
            <CheckCircle2 size={18} />
            Message Sent
          </>
        ) : (
          <>
            Send Message
            <Send size={17} />
          </>
        )}
      </motion.button>

      <p className="mt-4 text-xs text-gray-300/75">
        Your message will be delivered directly to my email inbox.
      </p>
    </form>
  );
}
