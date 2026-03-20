'use client'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect, useState } from 'react'

export function MouseParallax({ 
  children, 
  offset = 30, // Default subtle offset
  className = ""
}: { 
  children: React.ReactNode, 
  offset?: number,
  className?: string
}) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springConfig = { damping: 30, stiffness: 200, mass: 0.8 }
  const mouseXSpring = useSpring(x, springConfig)
  const mouseYSpring = useSpring(y, springConfig)

  const translateX = useTransform(mouseXSpring, [-1, 1], [-offset, offset])
  const translateY = useTransform(mouseYSpring, [-1, 1], [-offset, offset])

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window
      // Normalize values between -1 and 1
      const xVal = (e.clientX / innerWidth) * 2 - 1
      const yVal = (e.clientY / innerHeight) * 2 - 1
      
      x.set(xVal)
      y.set(yVal)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [x, y])

  if (!mounted) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      style={{ x: translateX, y: translateY }}
    >
      {children}
    </motion.div>
  )
}
