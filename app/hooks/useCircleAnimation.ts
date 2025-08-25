import { useState, useEffect } from 'react'

export function useCircleAnimation(currentPage: number) {
  const [circleComplete, setCircleComplete] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    // Check if we're transitioning from ProcessPage (page 2) to IdentifyPage (page 3)
    if (currentPage === 3) {
      setIsTransitioning(true)
      // Trigger circle completion animation
      const timer = setTimeout(() => {
        setCircleComplete(true)
        setIsTransitioning(false)
      }, 100) // Small delay to ensure page transition has started
      
      return () => clearTimeout(timer)
    } else {
      setCircleComplete(false)
      setIsTransitioning(false)
    }
  }, [currentPage])

  return { circleComplete, isTransitioning }
} 