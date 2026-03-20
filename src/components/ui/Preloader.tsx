'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

export function Preloader() {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Simulate complex asset loading dynamically
    let current = 0
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 10) + 2
      if (current >= 100) {
        current = 100
        clearInterval(interval)
        setTimeout(() => setLoading(false), 600)
      }
      setProgress(current)
    }, 150)
    
    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-black text-white px-8"
        >
          <div className="absolute top-1/2 flex flex-col items-center -translate-y-1/2">
             <div className="text-[12vw] font-bold tracking-tighter leading-none mb-4">{progress}%</div>
             <div className="text-xs md:text-sm tracking-[0.4em] uppercase text-[#888888]">getting on the train</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
