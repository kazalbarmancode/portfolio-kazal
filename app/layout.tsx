import type { Metadata } from "next"
import { Caveat, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-script",
})

export const metadata: Metadata = {
  title: "Kazal Barman | Full Stack Developer",
  description:
    "Full Stack Web Developer building modern, scalable and user-friendly web applications with Next.js, React, TypeScript, Node.js and MongoDB.",
     icons: {
    icon: "/images/favicon.png",
    shortcut: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased dark",
        plusJakarta.variable,
        fontMono.variable,
        caveat.variable
      )}
    >
      <body className="relative min-h-screen overflow-x-hidden bg-[#06030e] font-sans text-white selection:bg-violet-500/30 selection:text-violet-200">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {/* Ambient Purple & Violet Lighting Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_15%_15%,rgba(124,58,237,0.18),transparent_45%),radial-gradient(circle_at_85%_25%,rgba(168,85,247,0.16),transparent_45%),radial-gradient(circle_at_50%_90%,rgba(88,28,135,0.22),transparent_55%)]"
          />

          <main className="relative z-10">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  )
}