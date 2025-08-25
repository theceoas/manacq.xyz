"use client"

import { useEffect, useState } from "react"

const metrics = [
  { value: "20+", label: "Custom AI solutions developed" },
  { value: "3,000+", label: "Hours saved for clients through automation" },
  { value: "50+", label: "Business processes automated" },
]

export function MetricsPage() {
  const [animatedValues, setAnimatedValues] = useState(metrics.map(() => '0'))
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.3 },
    )

    const element = document.querySelector('[data-metrics]')
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const animateValues = () => {
      metrics.forEach((metric, index) => {
        const targetValue = metric.value
        const hasPlus = targetValue.includes('+')
        const hasComma = targetValue.includes(',')
        
        // Extract numeric value
        let numericValue
        if (hasComma) {
          // Handle comma-separated numbers like "1,500"
          numericValue = parseInt(targetValue.replace(/[^\d]/g, ''))
        } else {
          numericValue = parseInt(targetValue.replace(/\D/g, ''))
        }
        
        const duration = 2000
        const steps = 60
        const increment = numericValue / steps
        
        let current = 0
        const timer = setInterval(() => {
          current += increment
          if (current >= numericValue) {
            current = numericValue
            clearInterval(timer)
          }
          
          setAnimatedValues(prev => {
            const newValues = [...prev]
            const displayValueNumber = Math.floor(current)
            
            // Add comma formatting for large numbers
            let displayValueString = displayValueNumber >= 1000
              ? displayValueNumber.toLocaleString()
              : displayValueNumber.toString()
            
            // Add plus sign if original had it
            if (hasPlus) {
              displayValueString += '+'
            }
            
            newValues[index] = displayValueString
            return newValues
          })
        }, duration / steps)
      })
    }

    const timer = setTimeout(animateValues, 500)
    return () => clearTimeout(timer)
  }, [isVisible])

  return (
    <div className="relative w-full h-screen flex items-center justify-center pointer-events-none" data-metrics>
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className={`text-center transition-all duration-1000 delay-${index * 200} ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div 
                className="text-5xl md:text-7xl lg:text-8xl font-normal text-brand-300 mb-4 leading-none"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                {animatedValues[index]}
              </div>
              <div 
                className="text-lg md:text-xl lg:text-2xl text-white/70 font-normal leading-relaxed max-w-xs mx-auto silver-text"
                data-text={metric.label}
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
} 