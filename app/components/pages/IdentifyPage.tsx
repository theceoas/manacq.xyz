"use client"

import { useEffect, useRef } from "react"

export function IdentifyPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    let animationId: number
    let time = 0

    const animate = () => {
      time += 0.016
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const centerX = canvas.width / 2
      const centerY = canvas.height / 2

      // Pulsing central orb
      const pulseSize = 60 + Math.sin(time * 2) * 10
      const pulseOpacity = 0.3 + Math.sin(time * 2) * 0.1

      // Outer glow
      const gradient1 = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, pulseSize * 2)
      gradient1.addColorStop(0, `rgba(107, 46, 255, ${pulseOpacity * 0.3})`)
      gradient1.addColorStop(1, 'rgba(107, 46, 255, 0)')
      ctx.fillStyle = gradient1
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Central orb
      const gradient2 = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, pulseSize)
      gradient2.addColorStop(0, `rgba(107, 46, 255, ${pulseOpacity * 0.8})`)
      gradient2.addColorStop(0.7, `rgba(75, 31, 199, ${pulseOpacity * 0.4})`)
      gradient2.addColorStop(1, 'rgba(107, 46, 255, 0)')
      ctx.fillStyle = gradient2
      ctx.beginPath()
      ctx.arc(centerX, centerY, pulseSize, 0, Math.PI * 2)
      ctx.fill()

      // Scanning lines
      for (let i = 0; i < 8; i++) {
        const angle = (time * 0.5 + (i * Math.PI / 4)) % (Math.PI * 2)
        const length = 200 + Math.sin(time * 3 + i) * 50
        
        ctx.strokeStyle = `rgba(107, 46, 255, ${0.3 - Math.abs(Math.sin(time * 2 + i)) * 0.2})`
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(centerX, centerY)
        ctx.lineTo(
          centerX + Math.cos(angle) * length,
          centerY + Math.sin(angle) * length
        )
        ctx.stroke()
      }

      // Data points
      for (let i = 0; i < 12; i++) {
        const angle = (i * Math.PI / 6) + time * 0.2
        const distance = 150 + Math.sin(time * 1.5 + i) * 30
        const x = centerX + Math.cos(angle) * distance
        const y = centerY + Math.sin(angle) * distance
        const size = 3 + Math.sin(time * 2 + i) * 2
        const opacity = 0.6 + Math.sin(time * 1.5 + i) * 0.3

        ctx.fillStyle = `rgba(107, 46, 255, ${opacity})`
        ctx.beginPath()
        ctx.arc(x, y, size, 0, Math.PI * 2)
        ctx.fill()
      }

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

  return (
    <div className="relative w-full h-screen flex items-center justify-center pointer-events-none">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'transparent' }}
      />
      
      <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
        <div className="opacity-100 translate-y-0">
          <h2 
            className="text-2xl md:text-4xl lg:text-5xl font-normal mb-8 leading-[1.1]"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            <span className="block silver-text" data-text="Identify">Identify</span>
          </h2>
          
          <p 
            className="text-lg md:text-xl text-white/70 leading-relaxed max-w-3xl mx-auto font-normal silver-text"
            data-text="We help you identify high-impact AI opportunities and build a step-by-step AI Transformation strategy to bring them to life."
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            We help you identify high-impact AI opportunities and build a step-by-step AI Transformation strategy to bring them to life.
          </p>
        </div>
      </div>
      
      {/* Navigation Labels */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex gap-8 z-10">
        <span className="text-white font-medium">IDENTIFY</span>
        <span className="text-white/50">EDUCATE</span>
        <span className="text-white/50">DEVELOP</span>
      </div>
    </div>
  )
} 