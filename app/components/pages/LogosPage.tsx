"use client"

import { useEffect, useState } from "react"

const logos = [
  "OpenAI",
  "Anthropic", 
  "Google",
  "Microsoft",
  "Meta",
  "Amazon",
  "Apple",
  "Netflix"
]

export function LogosPage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.3 },
    )

    const element = document.querySelector('[data-logos]')
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative w-full h-screen flex items-center justify-center pointer-events-none" data-logos>
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h3 
          className="text-2xl md:text-3xl font-normal mb-12 text-white/90 silver-text"
          data-text="Trusted by leading companies"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          Trusted by leading companies
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {logos.map((logo, index) => (
            <div
              key={logo}
              className={`flex items-center justify-center p-6 transition-all duration-1000 delay-${index * 100} ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div 
                className="text-white/60 text-lg md:text-xl font-normal hover:text-white/80 transition-colors silver-text"
                data-text={logo}
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                {logo}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
} 