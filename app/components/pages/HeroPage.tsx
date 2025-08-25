"use client"

import { useEffect, useState } from "react"
import { LogoMark } from "../LogoMark"
import { AnimatedWord } from "../AnimatedWord"

const words = ["Development", "Consulting", "Education"]

interface HeroPageProps {
  skipInitialAnimation?: boolean
}

export function HeroPage({ skipInitialAnimation = false }: HeroPageProps) {
  const [logoAnimationComplete, setLogoAnimationComplete] = useState(skipInitialAnimation)
  const [showContent, setShowContent] = useState(skipInitialAnimation)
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
    if (skipInitialAnimation) return
    
    // Logo animation sequence
    const timer1 = setTimeout(() => {
      setLogoAnimationComplete(true)
    }, 2600)

    const timer2 = setTimeout(() => {
      setShowContent(true)
    }, 3800)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [skipInitialAnimation])

  useEffect(() => {
    if (prefersReducedMotion) return

    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length)
    }, 3200)

    return () => clearInterval(interval)
  }, [prefersReducedMotion])

  return (
    <div className="relative w-full h-screen pointer-events-none">
      {/* Logo Header */}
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
        className={`fixed top-4 right-4 z-50 btn-pill text-sm md:text-base font-medium pointer-events-auto ${
          logoAnimationComplete ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        } transition-all duration-600 delay-2000 ease-[cubic-bezier(0.22,1,0.36,1)]`}
      >
        Get In Touch ↗
      </a>

      {/* Hero Content */}
      <div className="flex items-center justify-center h-full">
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
      </div>
    </div>
  )
} 