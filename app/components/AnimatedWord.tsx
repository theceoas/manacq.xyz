"use client"

import { motion, AnimatePresence } from "framer-motion"

interface AnimatedWordProps {
  words: string[]
  currentIndex: number
  className?: string
}

export function AnimatedWord({ words, currentIndex, className = "" }: AnimatedWordProps) {
  return (
    <div className={`relative h-[1.1em] ${className}`}>
      <AnimatePresence mode="wait">
        <motion.em
          key={currentIndex}
          className="block not-italic md:italic text-brand-300 absolute inset-0"
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -30, opacity: 0 }}
          transition={{ 
            duration: 0.5, 
            ease: [0.22, 1, 0.36, 1] 
          }}
        >
          {words[currentIndex]}
        </motion.em>
      </AnimatePresence>
    </div>
  )
} 