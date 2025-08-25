"use client"

import { useEffect, useRef, useState } from "react"

export function Narrative() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.6 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center px-4 z-10">
      <div
        className={`text-center max-w-4xl transition-all duration-800 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-75 translate-y-8"
        }`}
      >
        <h2 className="font-display text-4xl md:text-6xl font-bold mb-8 leading-tight">
          We identify, educate, and develop the right AI systems for your team.
        </h2>

        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
          Every organization has unique workflows, constraints, and opportunities. We don't believe in one-size-fits-all
          solutions. Instead, we work alongside your team to build AI systems that integrate seamlessly with how you
          already work.
        </p>
      </div>
    </section>
  )
} 