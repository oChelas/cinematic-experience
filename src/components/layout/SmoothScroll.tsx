'use client'
import { ReactLenis } from '@studio-freight/react-lenis'
import { motion, useScroll, useSpring } from 'framer-motion'

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const Lenis = ReactLenis as any;
  const { scrollYProgress } = useScroll()
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  return (
    <>
      <motion.div 
        className="fixed top-0 right-0 w-[4px] h-full bg-white z-[9999] origin-top mix-blend-difference pointer-events-none"
        style={{ scaleY }}
      />
      <Lenis root options={{ lerp: 0.05, duration: 1.5, smoothWheel: true }}>
        {children}
      </Lenis>
    </>
  )
}
