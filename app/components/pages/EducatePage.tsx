"use client"

import { useEffect, useRef } from "react"

export function EducatePage() {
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

    // Node positions
    const nodes = [
      { x: 0, y: 0, size: 40, phase: 0 },
      { x: 0, y: 0, size: 35, phase: Math.PI / 3 },
      { x: 0, y: 0, size: 30, phase: Math.PI * 2 / 3 },
      { x: 0, y: 0, size: 35, phase: Math.PI },
      { x: 0, y: 0, size: 40, phase: Math.PI * 4 / 3 }
    ]

    // Particles for flowing effect
    const particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      life: number
      maxLife: number
    }> = []

    const animate = () => {
      time += 0.016
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const centerX = canvas.width / 2
      const centerY = canvas.height / 2

      // Update node positions
      nodes.forEach((node, i) => {
        const angle = (i * Math.PI * 2 / nodes.length) + time * 0.3
        const radius = 120 + Math.sin(time * 0.5 + i) * 20
        node.x = centerX + Math.cos(angle) * radius
        node.y = centerY + Math.sin(angle) * radius
      })

      // Draw connections between nodes
      ctx.strokeStyle = 'rgba(107, 46, 255, 0.2)'
      ctx.lineWidth = 1
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const distance = Math.sqrt(
            Math.pow(nodes[i].x - nodes[j].x, 2) + Math.pow(nodes[i].y - nodes[j].y, 2)
          )
          if (distance < 200) {
            const opacity = 0.2 * (1 - distance / 200)
            ctx.strokeStyle = `rgba(107, 46, 255, ${opacity})`
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.stroke()
          }
        }
      }

      // Draw nodes
      nodes.forEach((node, i) => {
        const pulseSize = node.size + Math.sin(time * 2 + node.phase) * 5
        const pulseOpacity = 0.6 + Math.sin(time * 2 + node.phase) * 0.2

        // Node glow
        const gradient1 = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, pulseSize * 1.5)
        gradient1.addColorStop(0, `rgba(107, 46, 255, ${pulseOpacity * 0.4})`)
        gradient1.addColorStop(1, 'rgba(107, 46, 255, 0)')
        ctx.fillStyle = gradient1
        ctx.beginPath()
        ctx.arc(node.x, node.y, pulseSize * 1.5, 0, Math.PI * 2)
        ctx.fill()

        // Node core
        const gradient2 = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, pulseSize)
        gradient2.addColorStop(0, `rgba(107, 46, 255, ${pulseOpacity * 0.8})`)
        gradient2.addColorStop(0.7, `rgba(75, 31, 199, ${pulseOpacity * 0.4})`)
        gradient2.addColorStop(1, 'rgba(107, 46, 255, 0)')
        ctx.fillStyle = gradient2
        ctx.beginPath()
        ctx.arc(node.x, node.y, pulseSize, 0, Math.PI * 2)
        ctx.fill()
      })

      // Add new particles
      if (Math.random() < 0.3) {
        const sourceNode = nodes[Math.floor(Math.random() * nodes.length)]
        const targetNode = nodes[Math.floor(Math.random() * nodes.length)]
        
        particles.push({
          x: sourceNode.x,
          y: sourceNode.y,
          vx: (targetNode.x - sourceNode.x) * 0.02,
          vy: (targetNode.y - sourceNode.y) * 0.02,
          life: 0,
          maxLife: 100 + Math.random() * 50
        })
      }

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i]
        particle.x += particle.vx
        particle.y += particle.vy
        particle.life++

        if (particle.life > particle.maxLife) {
          particles.splice(i, 1)
          continue
        }

        const progress = particle.life / particle.maxLife
        const opacity = (1 - progress) * 0.8
        const size = (1 - progress) * 4 + 1

        ctx.fillStyle = `rgba(107, 46, 255, ${opacity})`
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, size, 0, Math.PI * 2)
        ctx.fill()
      }

      // Wave patterns
      for (let i = 0; i < 3; i++) {
        const waveRadius = 80 + i * 60 + Math.sin(time * 0.5 + i) * 20
        const waveOpacity = 0.1 - i * 0.02
        
        ctx.strokeStyle = `rgba(107, 46, 255, ${waveOpacity})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(centerX, centerY, waveRadius, 0, Math.PI * 2)
        ctx.stroke()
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
            <span className="block silver-text" data-text="Educate">Educate</span>
          </h2>
          
          <p 
            className="text-lg md:text-xl text-white/70 leading-relaxed max-w-3xl mx-auto font-normal silver-text"
            data-text="We train and support your team with the right tools and know-how to embed AI across your entire organization."
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            We train and support your team with the right tools and know-how to embed AI across your entire organization.
          </p>
        </div>
      </div>
      
      {/* Navigation Labels */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex gap-8 z-10">
        <span className="text-white/50">IDENTIFY</span>
        <span className="text-white font-medium">EDUCATE</span>
        <span className="text-white/50">DEVELOP</span>
      </div>
    </div>
  )
} 