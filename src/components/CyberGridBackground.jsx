import { useEffect, useRef } from 'react'

export const CyberGridBackground = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    let animationFrameId = 0
    let resizeTimer = 0
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const isMobile = width < 768
    const maxParticles = isMobile ? 28 : 55
    const particleCount = Math.min(Math.floor((width * height) / 22000), maxParticles)
    const maxDistance = isMobile ? 110 : 140
    const maxDistanceSq = maxDistance * maxDistance
    const mouse = { x: -1000, y: -1000, radius: 180, radiusSq: 180 * 180 }

    class Particle {
      constructor() {
        this.reset()
      }

      reset() {
        this.x = Math.random() * width
        this.y = Math.random() * height
        this.vx = (Math.random() - 0.5) * 0.4
        this.vy = (Math.random() - 0.5) * 0.4
        this.radius = Math.random() * 1.5 + 1
        this.baseAlpha = Math.random() * 0.35 + 0.15
        this.alpha = this.baseAlpha
      }

      update() {
        this.x += this.vx
        this.y += this.vy

        if (this.x < 0 || this.x > width) this.vx *= -1
        if (this.y < 0 || this.y > height) this.vy *= -1

        const dx = mouse.x - this.x
        const dy = mouse.y - this.y
        const distSq = dx * dx + dy * dy

        if (distSq < mouse.radiusSq && distSq > 0.01) {
          const dist = Math.sqrt(distSq)
          const force = (mouse.radius - dist) / mouse.radius
          this.x -= (dx / dist) * force * 1.5
          this.y -= (dy / dist) * force * 1.5
          this.alpha = Math.min(this.baseAlpha + 0.4, 0.8)
        } else {
          this.alpha = this.baseAlpha
        }
      }

      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(34, 197, 94, ${this.alpha})`
        ctx.fill()
      }
    }

    const particles = Array.from({ length: particleCount }, () => new Particle())

    const handleMouseMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }

    const handleMouseLeave = () => {
      mouse.x = -1000
      mouse.y = -1000
    }

    const handleResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        width = canvas.width = window.innerWidth
        height = canvas.height = window.innerHeight
      }, 150)
    }

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i]
        if (!reducedMotion) p1.update()
        p1.draw()

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const distSq = dx * dx + dy * dy

          if (distSq < maxDistanceSq) {
            const dist = Math.sqrt(distSq)
            const lineAlpha = (1 - dist / maxDistance) * 0.18
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(34, 197, 94, ${lineAlpha})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }
    }

    const loop = () => {
      animationFrameId = 0
      if (document.hidden) return
      renderFrame()
      animationFrameId = requestAnimationFrame(loop)
    }

    const handleVisibility = () => {
      if (!document.hidden && !reducedMotion && !animationFrameId) {
        animationFrameId = requestAnimationFrame(loop)
      }
    }

    if (!isMobile) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true })
      window.addEventListener('mouseleave', handleMouseLeave)
    }
    window.addEventListener('resize', handleResize, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)

    if (reducedMotion) {
      renderFrame()
    } else {
      animationFrameId = requestAnimationFrame(loop)
    }

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId)
      clearTimeout(resizeTimer)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-70"
      aria-hidden="true"
    />
  )
}

export default CyberGridBackground
