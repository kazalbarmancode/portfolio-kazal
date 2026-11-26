
"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, X, Download } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("#home")

  // Detect Active Section While Scrolling
  useEffect(() => {
    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + 180

      let currentSection = "#home"

      navLinks.forEach((link) => {
        const section = document.querySelector(link.href)

        if (
          section &&
          section instanceof HTMLElement &&
          section.offsetTop <= scrollPosition
        ) {
          currentSection = link.href
        }
      })

      // Activate Contact at the Bottom of the Page
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
      ) {
        currentSection = "#contact"
      }

      setActiveSection(currentSection)
    }

    updateActiveSection()

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    })

    window.addEventListener("resize", updateActiveSection)

    return () => {
      window.removeEventListener("scroll", updateActiveSection)
      window.removeEventListener("resize", updateActiveSection)
    }
  }, [])

  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed left-0 top-0 z-50 w-full px-4 pt-4 sm:px-6 lg:px-8"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-violet-300/20 bg-[#140a2b]/80 px-5 py-3.5 shadow-[0_10px_45px_rgba(124,58,237,0.22)] backdrop-blur-2xl">

        {/* Brand Logo */}
        <Link
          href="#home"
          onClick={() => {
            setActiveSection("#home")
            setMenuOpen(false)
          }}
          className="group flex items-center gap-3"
        >
          <div className="relative h-11 w-11 overflow-hidden rounded-xl border-2 border-violet-400/60 shadow-[0_0_20px_rgba(168,85,247,0.5)] transition duration-300 group-hover:scale-105">
            <Image
              src="/images/My pic.jpg"
              alt="Kazal Barman"
              fill
              sizes="44px"
              className="object-cover"
            />
          </div>

          <div className="leading-tight">
            <p className="text-base font-bold tracking-tight text-white sm:text-lg">
              Kazal <span className="gradient-text">Barman</span>
            </p>

            <p className="text-[11px] font-medium text-violet-200/75">
              Full Stack Developer
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setActiveSection(link.href)}
                aria-current={isActive ? "location" : undefined}
                className={`group relative py-2 text-sm font-medium transition duration-300 ${
                  isActive
                    ? "text-violet-300"
                    : "text-gray-200/85 hover:text-violet-300"
                }`}
              >
                {link.name}

                {/* Animated Active Indicator */}
                {isActive && (
                  <motion.span
                    layoutId="activeNavbarIndicator"
                    className="absolute -bottom-0.5 left-0 h-0.5 w-full rounded-full bg-linear-to-r from-violet-400 via-purple-400 to-fuchsia-400 shadow-[0_0_12px_rgba(168,85,247,0.8)]"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}

                {!isActive && (
                  <span className="absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full bg-violet-400 transition-all duration-300 group-hover:w-full" />
                )}
              </Link>
            )
          })}
        </div>

        {/* Desktop Download Button */}
        <div className="hidden items-center gap-3 lg:flex">
          <motion.a
            href="/Kazal_Barman_Resume.pdf"
            download
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(147,51,234,0.45)] transition duration-300 hover:shadow-[0_0_34px_rgba(192,132,252,0.65)]"
          >
            <span>Download CV</span>
            <Download size={15} />
          </motion.a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-300/20 bg-violet-500/10 text-white transition hover:border-violet-300/50 hover:bg-violet-500/20 lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={menuOpen ? "close" : "open"}
              initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
              transition={{ duration: 0.18 }}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-2.5 max-w-7xl rounded-2xl border border-violet-300/20 bg-[#160b30]/95 p-4 shadow-[0_16px_45px_rgba(109,40,217,0.3)] backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => {
                      setActiveSection(link.href)
                      setMenuOpen(false)
                    }}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center gap-3 rounded-xl border-l-2 px-4 py-3 text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? "border-violet-400 bg-violet-500/15 text-violet-300"
                        : "border-transparent text-gray-200 hover:bg-violet-500/10 hover:text-violet-300"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="mobileActiveIndicator"
                        className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(168,85,247,0.9)]"
                      />
                    )}

                    {link.name}
                  </Link>
                )
              })}

              {/* Mobile Download CV */}
              <motion.a
                href="/Kazal_Barman_Resume.pdf"
                download
                onClick={() => setMenuOpen(false)}
                whileTap={{ scale: 0.97 }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-4 py-3 text-sm font-semibold text-white shadow-[0_0_22px_rgba(147,51,234,0.45)]"
              >
                <span>Download CV</span>
                <Download size={16} />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
