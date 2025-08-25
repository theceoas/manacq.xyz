import type React from "react"
import type { Metadata } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import "./globals.css"
import { SmoothBackground } from "./components/SmoothBackground"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
})

export const metadata: Metadata = {
  title: "MANACQ AI — Let's Partner Up",
  description: "We identify, educate, and develop AI systems that actually ship and scale.",
  generator: "v0.app",
  openGraph: {
    title: "MANACQ AI — Let's Partner Up",
    description: "We identify, educate, and develop AI systems that actually ship and scale.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-black text-white antialiased overflow-x-hidden">
        <SmoothBackground />
        {children}
      </body>
    </html>
  )
} 