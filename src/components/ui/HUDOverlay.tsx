'use client'
import { motion, useScroll, useTransform } from 'framer-motion'

export function HUDOverlay() {
  const { scrollYProgress } = useScroll()
  const lat = useTransform(scrollYProgress, [0, 1], [34.0522, 48.8566])
  const lon = useTransform(scrollYProgress, [0, 1], [-118.2437, 2.3522])

  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex-col justify-between p-8 mix-blend-difference hidden md:flex">
      {/* Top Left / Right Crosshairs */}
      <div className="flex justify-between w-full">
        <div className="text-white text-xs opacity-50 font-mono tracking-widest leading-none">+</div>
        <div className="text-white text-xs opacity-50 font-mono tracking-widest leading-none">+</div>
      </div>
      
      {/* Middle side specs */}
      <div className="absolute top-1/2 -translate-y-1/2 left-8 -rotate-90 origin-left text-white text-[10px] opacity-30 font-mono tracking-widest uppercase">
        <motion.span>SYS_VELOCITY_N</motion.span>
      </div>
      <div className="absolute top-1/2 -translate-y-1/2 right-8 rotate-90 origin-right text-white text-[10px] opacity-30 font-mono tracking-widest uppercase flex gap-4">
        <span>LAT: <motion.span>{(useTransform(lat, v => v.toFixed(4)) as any)}</motion.span></span>
        <span>LON: <motion.span>{(useTransform(lon, v => v.toFixed(4)) as any)}</motion.span></span>
      </div>

      {/* Bottom Left / Right Crosshairs */}
      <div className="flex justify-between w-full items-end">
        <div className="text-white text-xs opacity-50 font-mono tracking-widest leading-none">+</div>
        <div className="text-white text-xs opacity-50 font-mono tracking-widest leading-none">+</div>
      </div>
    </div>
  )
}
