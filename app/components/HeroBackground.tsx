"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"

export function HeroBackground() {
  const waveRef = useRef<SVGPathElement>(null)
  const prefersReducedMotion = useRef(false)

  useEffect(() => {
    // Check for reduced motion preference
    prefersReducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion.current || !waveRef.current) return

    // Define wave shapes for morphing
    const waveShapes = [
      "M0,100 Q200,80 400,90 T800,85 T1200,90 T1600,95 L1600,200 L0,200 Z",
      "M0,95 Q200,85 400,95 T800,90 T1200,85 T1600,90 L1600,200 L0,200 Z", 
      "M0,90 Q200,90 400,100 T800,95 T1200,100 T1600,85 L1600,200 L0,200 Z"
    ]

    let currentShapeIndex = 0

    // Create timeline for wave morphing and drifting
    const tl = gsap.timeline({ repeat: -1 })

    // Morph between shapes
    waveShapes.forEach((shape, index) => {
      if (index === 0) return // Skip first shape as it's the initial state
      
      tl.to(waveRef.current, {
        attr: { d: shape },
        duration: 8,
        ease: "sine.inOut"
      }, index * 8)
    })

    // Add horizontal drift
    tl.to(waveRef.current, {
      x: -50,
      duration: 12,
      ease: "sine.inOut"
    }, 0)

    tl.to(waveRef.current, {
      x: 50,
      duration: 12,
      ease: "sine.inOut"
    }, 12)

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Base gradient background */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(180deg, #0B0B11 0%, #151022 100%),
            radial-gradient(circle at 50% 0%, rgba(107,46,255,0.10) 0%, transparent 60%)
          `
        }}
      />
      
      {/* Animated wave band */}
      <div className="absolute bottom-0 left-0 right-0 h-1/2">
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1600 200"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1A1330" />
              <stop offset="100%" stopColor="#231F4B" />
            </linearGradient>
          </defs>
          <path
            ref={waveRef}
            fill="url(#waveGradient)"
            d="M0,100 Q200,80 400,90 T800,85 T1200,90 T1600,95 L1600,200 L0,200 Z"
          />
        </svg>
      </div>
    </div>
  )
} 