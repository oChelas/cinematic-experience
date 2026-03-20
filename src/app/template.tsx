'use client'
import { motion } from 'framer-motion'
import { ReactNode } from 'react'

export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98, filter: 'blur(8px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      transition={{ ease: [0.76, 0, 0.24, 1], duration: 1.2 }}
      className="w-full min-h-screen"
    >
      {children}
    </motion.div>
  )
}
