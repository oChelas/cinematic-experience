'use client'
import { motion, useScroll, useVelocity, useSpring, useTransform, useAnimationFrame, useMotionValue } from 'framer-motion'
import { useRef } from 'react'

export function KineticMarquee({ text = "RAILSPOT • NO FRICTION • FULL VELOCITY • " }) {
  const baseVelocity = -2
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], { clamp: false })

  const directionFactor = useRef<number>(1)

  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000)

    if (velocityFactor.get() < 0) {
      directionFactor.current = -1
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get()
    
    // Wrap around logic assuming 4 exact spans and 25% boundary width
    let newX = baseX.get() + moveBy * 10
    if (newX <= -50) newX = 0
    if (newX > 0) newX = -50

    baseX.set(newX)
  })

  return (
    <div className="overflow-hidden whitespace-nowrap flex w-full pointer-events-none py-12 mix-blend-difference bg-black">
      <motion.div className="flex whitespace-nowrap text-6xl md:text-9xl font-bold tracking-tighter uppercase text-white" style={{ x: useTransform(baseX, v => `${v}%`) }}>
        <span className="block pr-12">{text}</span>
        <span className="block pr-12">{text}</span>
        <span className="block pr-12">{text}</span>
        <span className="block pr-12">{text}</span>
      </motion.div>
    </div>
  )
}
