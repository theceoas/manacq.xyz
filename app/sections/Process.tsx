"use client"

import { useEffect, useRef, useState } from "react"

const steps = [
  {
    title: "Identify",
    description: "We uncover high-leverage workflows and constraints.",
    circleConfig: { count: 1, radius: 60, pulse: true },
  },
  {
    title: "Educate",
    description: "We train teams and codify new operating procedures.",
    circleConfig: { count: 3, radius: 30, orbit: true },
  },
  {
    title: "Develop",
    description: "We ship durable automations and agents, not slide decks.",
    circleConfig: { count: 9, radius: 20, grid: true },
  },
]

export function Process() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const handleScroll = () => {
      if (!sectionRef.current) return

      const rect = sectionRef.current.getBoundingClientRect()
      const progress = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight)))
      const step = Math.floor(progress * 3)
      setCurrentStep(Math.min(2, step))
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [isVisible])

  const renderCircles = (config: (typeof steps)[0]["circleConfig"]) => {
    if (config.count === 1) {
      return (
        <circle
          cx="200"
          cy="200"
          r={config.radius}
          fill="none"
          stroke="#6B2EFF"
          strokeWidth="3"
          className={config.pulse ? "animate-pulse" : ""}
        />
      )
    }

    if (config.count === 3) {
      return (
        <g
          className={config.orbit ? "animate-spin" : ""}
          style={{ transformOrigin: "200px 200px", animationDuration: "8s" }}
        >
          {[0, 1, 2].map((i) => {
            const angle = i * 120 * (Math.PI / 180)
            const x = 200 + Math.cos(angle) * 80
            const y = 200 + Math.sin(angle) * 80
            return <circle key={i} cx={x} cy={y} r={config.radius} fill="#6B2EFF" opacity="0.8" />
          })}
        </g>
      )
    }

    // Grid of 9 circles
    return (
      <g>
        {[0, 1, 2].map((row) =>
          [0, 1, 2].map((col) => (
            <circle
              key={`${row}-${col}`}
              cx={150 + col * 50}
              cy={150 + row * 50}
              r={config.radius}
              fill="#6B2EFF"
              opacity="0.6"
            />
          )),
        )}
      </g>
    )
  }

  return (
    <section id="process" ref={sectionRef} className="relative min-h-[300vh] z-10">
      <div className="sticky top-0 h-screen flex items-center justify-center px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Visualization */}
          <div className="flex justify-center">
            <svg width="400" height="400" viewBox="0 0 400 400" className="max-w-full h-auto">
              {renderCircles(steps[currentStep].circleConfig)}
            </svg>
          </div>

          {/* Content */}
          <div>
            <div className="mb-8">
              <h3 className="font-display text-5xl font-bold mb-4 text-brand-400">{steps[currentStep].title}</h3>
              <p className="text-xl text-gray-300 leading-relaxed">{steps[currentStep].description}</p>
            </div>

            {/* Progress indicators */}
            <div className="flex gap-2">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentStep ? "bg-brand-500" : "bg-white/20"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
} 