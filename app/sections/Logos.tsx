"use client"

import { useEffect, useRef, useState } from "react"

const clients = [
  "TechCorp",
  "InnovateLab",
  "DataFlow",
  "AI Systems",
  "FutureTech",
  "SmartOps",
  "CloudVision",
  "NextGen",
  "AutoScale",
  "DeepLogic",
]

export function Logos() {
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

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center px-4 z-10">
      <div className="max-w-6xl mx-auto text-center">
        <h3 className="text-xl text-gray-400 mb-12">Who we've worked with</h3>

        {/* Marquee container */}
        <div className="relative overflow-hidden mb-16">
          <div className="flex animate-marquee gap-16 py-8">
            {[...clients, ...clients].map((client, index) => (
              <div key={index} className="flex-shrink-0 group cursor-pointer">
                <svg
                  width="160"
                  height="60"
                  viewBox="0 0 160 60"
                  className="transition-all duration-300 opacity-50 group-hover:opacity-80"
                >
                  <rect
                    width="160"
                    height="60"
                    rx="8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    className="text-white/20"
                  />
                  <text x="80" y="35" textAnchor="middle" className="fill-current text-sm font-medium">
                    {client}
                  </text>
                </svg>
              </div>
            ))}
          </div>
        </div>

        {/* Overlay text */}
        <div className="relative">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
            The best AI systems are built side by side.
          </h2>
        </div>
      </div>
    </section>
  )
} 