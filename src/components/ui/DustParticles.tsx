'use client'
import { useEffect, useRef } from 'react'

export function DustParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = canvas.width = window.innerWidth
    let height = canvas.height = window.innerHeight

    const particles: any[] = []
    for(let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.5 + 0.5,
        dx: (Math.random() - 0.5) * 0.1,
        dy: (Math.random() - 1) * 0.3 - 0.1,
        alpha: Math.random() * 0.4 + 0.1
      })
    }

    let mouse = { x: -1000, y: -1000 }
    const handleMouse = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    window.addEventListener('mousemove', handleMouse)

    let reqId: number
    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      particles.forEach(p => {
        // basic drift
        p.x += p.dx
        p.y += p.dy
        
        // repel
        const dist = Math.hypot(mouse.x - p.x, mouse.y - p.y)
        if (dist < 80) {
          const angle = Math.atan2(p.y - mouse.y, p.x - mouse.x)
          p.x += Math.cos(angle) * 1.5
          p.y += Math.sin(angle) * 1.5
        }

        if (p.x < 0 || p.x > width || p.y < 0) {
            p.x = Math.random() * width
            p.y = height + 10
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`
        ctx.fill()
      })
      reqId = requestAnimationFrame(draw)
    }
    draw()

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(reqId)
      window.removeEventListener('mousemove', handleMouse)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas ref={canvasRef} className="fixed inset-0 z-30 pointer-events-none opacity-50 mix-blend-screen" />
  )
}
