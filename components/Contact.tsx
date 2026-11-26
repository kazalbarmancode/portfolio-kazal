
import ContactForm from "@/app/ContactForm/page";
import { Mail, MapPin, ArrowUpRight, Code2, BriefcaseBusiness } from "lucide-react";

const CONTACT_EMAIL = "kazalbarman@gmail.com";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden px-5 py-24 text-white sm:px-8 lg:px-16"
    >
      <div className="pointer-events-none absolute top-16 left-10 h-80 w-80 rounded-full bg-violet-500/20 blur-[130px]" />
      <div className="pointer-events-none absolute right-10 bottom-10 h-96 w-96 rounded-full bg-purple-600/20 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <span className="inline-flex rounded-full border border-violet-300/30 bg-violet-500/15 px-4 py-2 text-sm text-violet-200">
            Get In Touch
          </span>

          <h2 className="mt-5 text-3xl font-extrabold sm:text-5xl">
            Lets Work <span className="gradient-text">Together</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-300">
            Have a project in mind? Lets discuss how we can create
            something amazing together.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          <div className="glass-card space-y-6 rounded-3xl p-7 lg:col-span-2">
            <h3 className="text-2xl font-bold">
              Contact Information
            </h3>

            <p className="text-sm leading-7 text-gray-300">
              Feel free to reach out. I am always open to discussing
              new projects and opportunities.
            </p>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center gap-4 rounded-2xl border border-violet-300/20 p-4 transition hover:bg-violet-500/10"
            >
              <Mail className="text-violet-300" />
              <div className="min-w-0">
                <p className="text-xs text-violet-200">Email Me</p>
                <p className="truncate text-sm font-semibold">
                  {CONTACT_EMAIL}
                </p>
              </div>
              <ArrowUpRight className="ml-auto shrink-0" />
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-violet-300/20 p-4">
              <MapPin className="text-violet-300" />
              <div>
                <p className="text-xs text-violet-200">Location</p>
                <p className="text-sm font-semibold">Bangladesh</p>
              </div>
            </div>

            <div className="border-t border-violet-300/15 pt-6">
              <p className="mb-4 text-sm text-gray-300">
                Connect With Me
              </p>

              <div className="flex gap-3">
                <a
                  href="https://github.com/kazalbarmancode"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="rounded-xl border border-violet-300/20 p-3 hover:bg-violet-500/20"
                >
                  <Code2 />
                </a>

                <a
                  href="https://www.linkedin.com/in/kazal-barman11"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-xl border border-violet-300/20 p-3 hover:bg-violet-500/20"
                >
                  <BriefcaseBusiness />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
