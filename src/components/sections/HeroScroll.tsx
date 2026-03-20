'use client'
import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import { useImageSequence } from '@/hooks/useImageSequence'
import { MouseParallax } from '@/components/ui/MouseParallax'
import { AnimatedText } from '@/components/ui/AnimatedText'

const FRAME_COUNT = 120; // ezgif-frame-001 to 120

export function HeroScroll() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { loaded, imagesRef } = useImageSequence('/sequence-1', FRAME_COUNT, 'ezgif-frame-', 3)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1])

  const drawImage = (index: number) => {
    if (!canvasRef.current || !imagesRef.current[index]) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const img = imagesRef.current[index]

    if (ctx && img.complete) {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height)
      const x = (canvas.width / 2) - (img.width / 2) * scale
      const y = (canvas.height / 2) - (img.height / 2) * scale
      
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale)
    }
  }

  useEffect(() => {
    if (loaded) drawImage(0)
  }, [loaded])

  useMotionValueEvent(frameIndex, "change", (latest) => {
    drawImage(Math.round(latest))
  })

  // Text animation transforms based on scroll progress
  const opacityText = useTransform(scrollYProgress, [0, 0.2, 0.4], [1, 1, 0])
  
  return (
    <section ref={containerRef} className="relative h-[300vh] bg-background">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* Full Bleed Train Canvas Sequence */}
        <div className="absolute inset-0 w-full h-full z-10">
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover opacity-80" />
          <div className="absolute inset-0 bg-black/40 pointer-events-none" />
          
          {/* Subtle Screen Glare */}
          <div className="absolute top-0 right-0 w-[200%] h-[100%] bg-gradient-to-bl from-white/5 to-transparent -rotate-45 translate-x-[30%] -translate-y-[10%] pointer-events-none mix-blend-overlay" />
        </div>

        {/* Top Left Floating Text */}
        <div className="absolute top-[15%] md:top-[20%] left-[6%] md:left-[10%] z-20 mix-blend-difference">
          <AnimatedText text="We are" className="text-5xl md:text-[8rem] font-bold tracking-tighter text-white leading-[0.85]" />
          <div className="h-0 md:h-2"></div>
          <AnimatedText text="movement" className="text-5xl md:text-[8rem] font-bold tracking-tighter text-white leading-[0.85]" delay={0.1} />
        </div>

        {/* Bottom Right Floating Text */}
        <div className="absolute top-[40%] md:top-auto md:bottom-[20%] right-[6%] md:right-[10%] z-20 mix-blend-difference text-right">
          <AnimatedText text="We are" className="text-5xl md:text-[8rem] font-bold tracking-tighter text-white leading-[0.85]" delay={0.2} />
          <div className="h-0 md:h-2"></div>
          <AnimatedText text="distinction" className="text-5xl md:text-[8rem] font-bold tracking-tighter text-white leading-[0.85]" delay={0.3} />
        </div>

        {/* Bottom Left Small Manifesto */}
        <div className="absolute bottom-[28%] md:bottom-[15%] left-[6%] md:left-[10%] z-20 max-w-[200px] md:max-w-[280px]">
          <h3 className="text-lg md:text-3xl font-bold text-white mb-2 md:mb-6 leading-tight tracking-tight">Your<br />freedom to<br />enjoy life</h3>
          <p className="text-[10px] md:text-sm text-[#888888] leading-relaxed hidden md:block">
            Every journey is designed around your comfort, time, and ambitions — so you can focus on what truly matters, while we take care of everything else.
          </p>
        </div>

        {/* Bottom Right Call To Action Array */}
        <div className="absolute bottom-[5%] md:bottom-[15%] right-[6%] md:right-[10%] z-20 flex flex-col items-end gap-2 md:gap-4 opacity-70">
          <div className="hidden md:block w-32 md:w-64 h-[1px] bg-white opacity-40 mb-2"></div>
          <div className="flex gap-4 md:gap-12 text-[10px] md:text-[11px] font-bold tracking-[0.2em] uppercase text-white">
            <span className="flex items-center gap-2">
              <motion.svg 
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              >
                <path d="M12 5v14M19 12l-7 7-7-7"/>
              </motion.svg>
              Scroll<span className="hidden md:inline">&nbsp;Down</span>
            </span>
            <span className="hidden md:block">To Start The Journey</span>
          </div>
        </div>

        {/* Absolute Center Booking Button (Anchored slightly underneath the window) */}
        <div className="absolute bottom-[15%] md:bottom-[8%] left-1/2 -translate-x-1/2 z-30 w-full px-6 md:w-auto">
          <button className="bg-white text-black w-full md:w-auto px-5 md:px-8 py-4 rounded-full font-bold tracking-widest text-[11px] md:text-xs uppercase flex items-center justify-center gap-3 hover:scale-105 active:scale-95 transition-transform">
            Book the Journey
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
        </div>

      </div>
    </section>
  )
}
