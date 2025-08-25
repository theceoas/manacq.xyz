"use client"

import { useEffect, useRef, useState } from "react"

export function BackgroundWave() {
  const waveRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    // Check if we're in the hero section
    const checkHeroVisibility = () => {
      const hero = document.getElementById("hero")
      if (hero) {
        const rect = hero.getBoundingClientRect()
        const isInHero = rect.top <= 0 && rect.bottom >= 0
        if (isInHero) return // Don't animate waves in hero section
      }
    }

    checkHeroVisibility()
    window.addEventListener("scroll", checkHeroVisibility)

    if (!waveRef.current) return

    // Simple wave animation without external dependencies
    let animationId: number
    const startTime = Date.now()

    const animate = () => {
      const elapsed = (Date.now() - startTime) / 1000
      const wave1 = `M0,120 Q200,${100 + Math.sin(elapsed * 0.2) * 8} 400,110 T800,105 T1200,110 T1600,115 L1600,200 L0,200 Z`

      if (waveRef.current) {
        waveRef.current.setAttribute("d", wave1)
      }

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("scroll", checkHeroVisibility)
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Animated waves for non-hero sections */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1600 200"
        preserveAspectRatio="none"
        style={{ transform: "scale(1.5) translateY(-40px)" }}
      >
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6B2EFF" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#6B2EFF" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <path
          ref={waveRef}
          fill="url(#waveGradient)"
          d="M0,120 Q200,100 400,110 T800,105 T1200,110 T1600,115 L1600,200 L0,200 Z"
        />
      </svg>
    </div>
  )
} 