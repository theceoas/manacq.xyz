"use client"

import { useState, useEffect } from "react"

interface WordRotatorProps {
  words: string[]
  className?: string
}

export function WordRotator({ words, className = "" }: WordRotatorProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false)

      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % words.length)
        setIsVisible(true)
      }, 200)
    }, 2500)

    return () => clearInterval(interval)
  }, [words.length])

  const getColorClass = () => {
    switch (currentIndex) {
      case 0:
        return "text-brand-500"
      case 1:
        return "text-brand-400"
      case 2:
        return "text-brand-300"
      default:
        return "text-brand-500"
    }
  }

  return (
    <span
      className={`inline-block transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
      } ${getColorClass()} ${className}`}
    >
      {words[currentIndex]}
    </span>
  )
} 