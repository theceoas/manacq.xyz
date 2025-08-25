"use client"

import { useEffect, useRef, useState } from "react"

const metrics = [
  { label: "Professionals trained", value: 2300, suffix: "+" },
  { label: "Hours saved last quarter", value: 8400, suffix: "+" },
  { label: "Automations in prod", value: 120, suffix: "+" },
]

export function Metrics() {
  const [isVisible, setIsVisible] = useState(false)
  const [animatedValues, setAnimatedValues] = useState(metrics.map(() => 0))
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
          animateCounters()
        }
      },
      { threshold: 0.6 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [isVisible])

  const animateCounters = () => {
    const duration = 1200
    const startTime = Date.now()

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)

      // Ease out cubic
      const easeOutCubic = 1 - Math.pow(1 - progress, 3)

      setAnimatedValues(metrics.map((metric) => Math.floor(metric.value * easeOutCubic)))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    animate()
  }

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center px-4 z-10">
      <div className="max-w-6xl mx-auto text-center">
        <div className="grid md:grid-cols-3 gap-12">
          {metrics.map((metric, index) => (
            <div key={index} className="space-y-4">
              <div className="font-display text-5xl md:text-6xl font-bold text-brand-400">
                {animatedValues[index].toLocaleString() + metric.suffix}
              </div>
              <div className="text-lg text-gray-300">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
} 