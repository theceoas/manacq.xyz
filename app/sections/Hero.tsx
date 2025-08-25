"use client"

import { useEffect, useState } from "react"
import { LogoMark } from "../components/LogoMark"
import { AnimatedWord } from "../components/AnimatedWord"

const words = ["Development", "Consulting", "Education"]

export function Hero() {
  const [logoAnimationComplete, setLogoAnimationComplete] = useState(false)
  const [showContent, setShowContent] = useState(false)
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)

    const handleChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    // Logo animation sequence
    const timer1 = setTimeout(() => {
      setLogoAnimationComplete(true)
    }, 2600) // 1.2s stroke + 0.4s fill + 1s delay

    const timer2 = setTimeout(() => {
      setShowContent(true)
    }, 3800) // Additional delay for logo to dock

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return

    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length)
    }, 3200) // 3.2 seconds per word

    return () => clearInterval(interval)
  }, [prefersReducedMotion])

  return (
    <>
      {/* Logo Header - Fixed after animation */}
      <div
        className={`fixed top-4 left-4 z-50 transition-all duration-1200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          logoAnimationComplete ? "opacity-100 scale-75" : "opacity-0 scale-100 translate-x-[50vw] translate-y-[50vh]"
        }`}
      >
        <div className="flex items-center gap-4">
          <LogoMark
            className={`w-12 h-12 transition-all duration-1200 ${logoAnimationComplete ? "animate-logo-stroke" : ""}`}
          />
          <span
            className={`font-display font-bold text-xl text-white transition-all duration-1200 delay-200 ${
              logoAnimationComplete ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            MANACQ AI
          </span>
        </div>
      </div>

      {/* Top-right CTA */}
      <a
        href="#contact"
        className={`fixed top-4 right-4 z-50 btn-pill text-sm md:text-base font-medium ${
          logoAnimationComplete ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        } transition-all duration-600 delay-2000 ease-[cubic-bezier(0.22,1,0.36,1)]`}
      >
        Get In Touch ↗
      </a>



      {/* Hero Section */}
      <section id="hero" className="relative min-h-[92vh] flex items-center">
        <div
          className={`text-center max-w-[920px] mx-auto px-4 transition-all duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h1 
            className="text-5xl md:text-7xl lg:text-8xl leading-[1.1] font-semibold text-white space-y-6"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            <span className="block font-normal">We are not an AI</span>
            <AnimatedWord 
              words={words} 
              currentIndex={prefersReducedMotion ? 0 : currentWordIndex}
            />
            <span className="block font-normal">Company</span>
          </h1>
          
          <p className="mt-6 text-white/70 text-base md:text-lg">
            We are all of the above.
          </p>
        </div>
      </section>
    </>
  )
} 