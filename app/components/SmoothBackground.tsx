"use client"

import { useEffect, useRef } from "react"

export function SmoothBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const prefersReducedMotion = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Check for reduced motion preference
    prefersReducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Animation variables
    let animationId: number
    let time = 0

    // Wave parameters
    const waves = [
      { amplitude: 0.3, frequency: 0.002, speed: 0.5, phase: 0 },
      { amplitude: 0.2, frequency: 0.003, speed: 0.3, phase: Math.PI / 3 },
      { amplitude: 0.15, frequency: 0.004, speed: 0.7, phase: Math.PI / 2 }
    ]

    // Gradient parameters
    const gradients = [
      { x: 0.3, y: 0.2, radius: 0.8, opacity: 0.08 },
      { x: 0.7, y: 0.8, radius: 0.6, opacity: 0.06 },
      { x: 0.5, y: 0.5, radius: 1.0, opacity: 0.04 }
    ]

    const animate = () => {
      if (prefersReducedMotion.current) {
        // Static background for reduced motion
        drawStaticBackground(ctx, canvas.width, canvas.height)
        return
      }

      time += 0.016 // ~60fps
      
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw base gradient
      drawBaseGradient(ctx, canvas.width, canvas.height, time)
      
      // Draw animated gradients
      drawAnimatedGradients(ctx, canvas.width, canvas.height, time, gradients)
      
      // Draw waves
      drawWaves(ctx, canvas.width, canvas.height, time, waves)

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [])

  const drawStaticBackground = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    // Static gradient matching loading page colors
    const gradient = ctx.createLinearGradient(0, 0, width, height)
    gradient.addColorStop(0, '#374151') // from-gray-700
    gradient.addColorStop(0.5, '#000000') // via-black
    gradient.addColorStop(1, '#1F2937') // to-gray-800
    
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, width, height)

    // Static purple glow
    const radialGradient = ctx.createRadialGradient(
      width * 0.5, height * 0.3, 0,
      width * 0.5, height * 0.3, width * 0.8
    )
    radialGradient.addColorStop(0, 'rgba(107, 46, 255, 0.08)')
    radialGradient.addColorStop(1, 'rgba(107, 46, 255, 0)')
    
    ctx.fillStyle = radialGradient
    ctx.fillRect(0, 0, width, height)
  }

  const drawBaseGradient = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
    // Animated base gradient with loading page colors
    const gradient = ctx.createLinearGradient(0, 0, width, height)
    const shift = Math.sin(time * 0.001) * 0.1
    
    // Clamp values to valid range (0.0 to 1.0)
    const stop1 = Math.max(0, Math.min(1, 0 + shift))
    const stop2 = Math.max(0, Math.min(1, 0.5 + shift))
    const stop3 = Math.max(0, Math.min(1, 1 + shift))
    
    gradient.addColorStop(stop1, '#374151') // from-gray-700
    gradient.addColorStop(stop2, '#000000') // via-black  
    gradient.addColorStop(stop3, '#1F2937') // to-gray-800
    
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, width, height)
  }

  const drawAnimatedGradients = (
    ctx: CanvasRenderingContext2D, 
    width: number, 
    height: number, 
    time: number, 
    gradients: Array<{x: number, y: number, radius: number, opacity: number}>
  ) => {
    gradients.forEach((grad, index) => {
      // Clamp position values to keep gradients within bounds
      const xOffset = Math.sin(time * 0.0005 + index) * 0.1
      const yOffset = Math.cos(time * 0.0003 + index) * 0.1
      const x = width * Math.max(0, Math.min(1, grad.x + xOffset))
      const y = height * Math.max(0, Math.min(1, grad.y + yOffset))
      const radius = width * grad.radius * Math.max(0.5, Math.min(1.5, 1 + Math.sin(time * 0.001 + index) * 0.1))
      
      const radialGradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
      radialGradient.addColorStop(0, `rgba(107, 46, 255, ${grad.opacity})`)
      radialGradient.addColorStop(0.7, `rgba(75, 31, 199, ${grad.opacity * 0.5})`)
      radialGradient.addColorStop(1, 'rgba(107, 46, 255, 0)')
      
      ctx.fillStyle = radialGradient
      ctx.fillRect(0, 0, width, height)
    })
  }

  const drawWaves = (
    ctx: CanvasRenderingContext2D, 
    width: number, 
    height: number, 
    time: number, 
    waves: Array<{amplitude: number, frequency: number, speed: number, phase: number}>
  ) => {
    // Draw multiple wave layers
    waves.forEach((wave, index) => {
      ctx.beginPath()
      ctx.moveTo(0, height)
      
      for (let x = 0; x <= width; x += 2) {
        const waveHeight = Math.sin(x * wave.frequency + time * wave.speed + wave.phase) * wave.amplitude * height
        const y = height * 0.7 + waveHeight + index * 20
        ctx.lineTo(x, y)
      }
      
      ctx.lineTo(width, height)
      ctx.closePath()
      
      // Create gradient for wave
      const waveGradient = ctx.createLinearGradient(0, height * 0.6, 0, height)
      waveGradient.addColorStop(0, `rgba(26, 19, 48, ${0.3 - index * 0.1})`)
      waveGradient.addColorStop(1, `rgba(35, 31, 75, ${0.1 - index * 0.05})`)
      
      ctx.fillStyle = waveGradient
      ctx.fill()
    })
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: '#374151' }}
    />
  )
} 