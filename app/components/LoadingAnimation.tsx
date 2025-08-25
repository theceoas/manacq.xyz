"use client"

import { useState, useEffect } from "react"

interface LoadingAnimationProps {
  onComplete: () => void
}

export function LoadingAnimation({ onComplete }: LoadingAnimationProps) {
  const [stage, setStage] = useState(0)

  useEffect(() => {
    const timers = [
      // Logo part 1 slides in
      setTimeout(() => setStage(1), 200),
      // Logo part 2 slides in
      setTimeout(() => setStage(2), 500),
      // Logo part 3 slides in
      setTimeout(() => setStage(3), 800),
      // Text appears
      setTimeout(() => setStage(4), 1200),
      // Hold for 2 seconds then slide up
      setTimeout(() => setStage(5), 3200),
      // Complete animation
      setTimeout(() => onComplete(), 3800),
    ]

    return () => timers.forEach(clearTimeout)
  }, [onComplete])

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-gray-900 via-black to-gray-800 flex items-center justify-center">
      <div 
        className={`flex flex-col items-center transition-all duration-600 ease-out ${
          stage === 5 ? 'transform -translate-y-full scale-50 opacity-0' : ''
        }`}
      >
        {/* Logo */}
        <div className="flex items-center mb-6">
          <div className="w-16 h-16 relative">
            <svg viewBox="0 0 140 140" fill="none" className="w-full h-full">
              {/* Logo Part 1 */}
              <path 
                d="M18 74 L58 50 L58 90 L18 114 Z" 
                fill="white" 
                className={`transition-all duration-500 ease-out ${
                  stage >= 1 ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'
                }`}
                style={{ transformOrigin: 'center' }}
              />
              {/* Logo Part 2 */}
              <path 
                d="M66 70 L82 60 L82 80 Z" 
                fill="white" 
                className={`transition-all duration-500 ease-out ${
                  stage >= 2 ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'
                }`}
                style={{ transformOrigin: 'center' }}
              />
              {/* Logo Part 3 */}
              <g 
                className={`transition-all duration-500 ease-out ${
                  stage >= 3 ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'
                }`}
                style={{ transformOrigin: 'center' }}
              >
                <path d="M90 46 L130 22 L130 100 L90 124 Z" fill="white" />
                <path d="M130 22 L130 46 L114 56 L114 32 Z" fill="white" />
              </g>
            </svg>
          </div>
        </div>

        {/* Company Name */}
        <div 
          className={`transition-all duration-500 ease-out ${
            stage >= 4 ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
          }`}
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          <h1 className="text-4xl font-bold text-white tracking-wider">
            MANACQ AI
          </h1>
        </div>
      </div>
    </div>
  )
} 