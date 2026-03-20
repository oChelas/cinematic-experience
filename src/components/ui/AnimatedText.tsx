'use client'
import { motion, useScroll, useVelocity, useSpring, useTransform, useMotionTemplate } from 'framer-motion'

export function AnimatedText({ 
  text, 
  className = "",
  delay = 0 
}: { 
  text: string, 
  className?: string,
  delay?: number 
}) {
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: delay + 0.04 * i },
    }),
  }

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      clipPath: "inset(0% 0% 0% 0%)",
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 60,
      clipPath: "inset(100% 0% 0% 0%)",
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 100,
      },
    },
  } as any

  const words = text.split(" ")

  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
  const shift = useTransform(smoothVelocity, [-1500, 0, 1500], [-8, 0, 8], { clamp: false })
  const filter = useMotionTemplate`drop-shadow(${shift}px 0px 0px rgba(255,0,0,0.8)) drop-shadow(calc(${shift}px * -1) 0px 0px rgba(0,255,255,0.8))`

  return (
    <motion.div
      className={`flex flex-wrap ${className}`}
      style={{ filter }}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {words.map((word, index) => (
        <span key={index} className="overflow-hidden inline-block mr-[0.25em] pb-2">
          <motion.span variants={child} className="inline-block">
            {word}
          </motion.span>
        </span>
      ))}
    </motion.div>
  )
}
