"use client"

import { useState, useEffect, useRef } from "react"

interface ProcessPageProps {
  isTransitioning?: boolean
}

export function ProcessPage({ isTransitioning = false }: ProcessPageProps) {
  const [animationTriggered, setAnimationTriggered] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  const steps = [
    { number: "01", title: "IDENTIFY", desc: "AI Opportunities" },
    { number: "02", title: "EDUCATE", desc: "Your Team" },
    { number: "03", title: "DEVELOP", desc: "Custom Solutions" }
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimationTriggered(true)
          }
        })
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={sectionRef} className="relative w-full h-screen flex items-center justify-center pointer-events-none overflow-hidden">
      {/* Background Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1 h-1 bg-brand-400/30 rounded-full transition-all duration-1000 ease-out ${
              animationTriggered ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.1}s`,
              animation: animationTriggered ? `float ${3 + Math.random() * 2}s ease-in-out infinite` : 'none'
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto text-center px-4 relative z-10">
        {/* Main Heading */}
        <div className="mb-16">
          <h2 
            className="text-2xl md:text-4xl lg:text-5xl font-normal mb-8 leading-[1.1]"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            <span className="block silver-text" data-text="We spend our days guiding">We spend our days guiding</span>
            <span className="block silver-text" data-text="companies through our 3-step">companies through our 3-step</span>
            <span className="block text-brand-300">AI Transformation Journey.</span>
          </h2>
        </div>

        {/* Steps Visualization */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Step Card */}
              <div 
                className={`relative bg-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-6 w-64 h-48 flex flex-col items-center justify-center transition-all duration-700 ease-out ${
                  animationTriggered 
                    ? 'opacity-100 translate-y-0 scale-100' 
                    : 'opacity-0 translate-y-8 scale-95'
                }`}
                style={{ 
                  transitionDelay: `${index * 0.2}s`,
                  boxShadow: '0 8px 32px rgba(107, 46, 255, 0.1)'
                }}
              >
                {/* Step Number */}
                <div 
                  className="text-4xl font-bold text-brand-400 mb-2"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  {step.number}
                </div>
                
                {/* Step Title */}
                <h3 
                  className="text-xl font-semibold text-white mb-2"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  {step.title}
                </h3>
                
                {/* Step Description */}
                <p className="text-gray-300 text-sm text-center">
                  {step.desc}
                </p>

                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-brand-500/20 to-brand-400/20 rounded-2xl opacity-0 transition-opacity duration-300 hover:opacity-100" />
              </div>

              {/* Connection Line (not for last item) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-6 w-12 h-0.5 bg-gradient-to-r from-brand-400 to-brand-300 transform -translate-y-1/2">
                  <div 
                    className={`absolute right-0 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-brand-400 rounded-full transition-all duration-1000 ease-out ${
                      animationTriggered ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                    }`}
                    style={{ transitionDelay: `${(index + 1) * 0.3}s` }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Visual Element */}
        <div 
          className={`mt-16 transition-all duration-700 ease-out ${
            animationTriggered 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '1s' }}
        >
          <div className="flex items-center justify-center gap-3">
            <div className="w-8 h-0.5 bg-gradient-to-r from-transparent via-brand-400 to-transparent"></div>
            <div className="w-2 h-2 bg-brand-400 rounded-full animate-pulse"></div>
            <div className="w-8 h-0.5 bg-gradient-to-r from-transparent via-brand-400 to-transparent"></div>
          </div>
        </div>
      </div>
    </div>
  )
} 