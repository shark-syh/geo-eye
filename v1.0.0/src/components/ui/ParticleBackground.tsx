import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  z: number
  size: number
  speedX: number
  speedY: number
  alphaPhase: number
  alphaSpeed: number
}

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const mouseRef = useRef({ x: null as number | null, y: null as number | null, radius: 240 })
  const animationRef = useRef<number | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initParticles()
    }

    const initParticles = () => {
      particlesRef.current = []
      const count = Math.floor((canvas.width * canvas.height) / 10000)
      for (let i = 0; i < count; i++) {
        particlesRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          z: Math.random() * 0.9 + 0.4,
          size: 0,
          speedX: 0,
          speedY: 0,
          alphaPhase: Math.random() * Math.PI * 2,
          alphaSpeed: 0.008,
        })
        const p = particlesRef.current[i]
        p.size = p.z * 2.8
        p.speedX = (Math.random() - 0.5) * 0.35 * p.z
        p.speedY = (Math.random() - 0.5) * 0.35 * p.z
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const particles = particlesRef.current
      const mouse = mouseRef.current

      particles.forEach((p) => {
        p.x += p.speedX
        p.y += p.speedY

        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1

        p.alphaPhase += p.alphaSpeed

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - p.x
          const dy = mouse.y - p.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          if (distance < mouse.radius && distance > 0) {
            const force = (mouse.radius - distance) / mouse.radius
            p.x -= (dx / distance) * force * 0.4 * p.z
            p.y -= (dy / distance) * force * 0.4 * p.z
          }
        }

        const baseAlpha = 0.15 + Math.sin(p.alphaPhase) * 0.05
        const finalAlpha = baseAlpha * p.z
        ctx.fillStyle = `rgba(4, 31, 20, ${finalAlpha})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.closePath()
        ctx.fill()
      })

      const maxDistance = 140
      for (let a = 0; a < particles.length; a++) {
        if (mouse.x !== null && mouse.y !== null) {
          const dxMouse = particles[a].x - mouse.x
          const dyMouse = particles[a].y - mouse.y
          const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse)
          if (distMouse < mouse.radius) {
            const ratio = distMouse / mouse.radius
            const alpha = Math.pow(1 - ratio, 2) * 0.25 * particles[a].z
            ctx.strokeStyle = `rgba(4, 31, 20, ${alpha})`
            ctx.lineWidth = 0.6
            ctx.beginPath()
            ctx.moveTo(particles[a].x, particles[a].y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.stroke()
          }
        }

        for (let b = a + 1; b < particles.length; b++) {
          if (Math.abs(particles[a].z - particles[b].z) > 0.3) continue

          const dx = particles[a].x - particles[b].x
          const dy = particles[a].y - particles[b].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < maxDistance) {
            const ratio = distance / maxDistance
            const alpha = Math.pow(1 - ratio, 2.5) * 0.18 * Math.min(particles[a].z, particles[b].z)
            ctx.strokeStyle = `rgba(4, 31, 20, ${alpha})`
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(particles[a].x, particles[a].y)
            ctx.lineTo(particles[b].x, particles[b].y)
            ctx.stroke()
          }
        }
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX
      mouseRef.current.y = e.clientY
    }

    const handleMouseLeave = () => {
      mouseRef.current.x = null
      mouseRef.current.y = null
    }

    resizeCanvas()
    animate()

    window.addEventListener('resize', resizeCanvas)
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  )
}
