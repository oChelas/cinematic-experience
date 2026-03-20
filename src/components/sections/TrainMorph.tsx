'use client'
import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import { useImageSequence } from '@/hooks/useImageSequence'
import { MouseParallax } from '@/components/ui/MouseParallax'
import { ScrambleText } from '@/components/ui/ScrambleText'

const FRAME_COUNT = 120; // sequence 2 has 120 frames

export function TrainMorph() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const offscreenRef = useRef<HTMLCanvasElement | null>(null)
  
  useEffect(() => {
    offscreenRef.current = document.createElement('canvas')
  }, [])

  const { loaded, imagesRef } = useImageSequence('/sequence-2', FRAME_COUNT, 'ezgif-frame-', 3)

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
      
      const isPortrait = canvas.height > canvas.width;
      const scaleCover = Math.max(canvas.width / img.width, canvas.height / img.height)
      
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      if (isPortrait) {
        // Mobile layout: perfectly cover height, no letterbox edges
        const xC = (canvas.width / 2) - (img.width / 2) * scaleCover
        const yC = (canvas.height / 2) - (img.height / 2) * scaleCover
        ctx.globalAlpha = 1.0;
        ctx.filter = 'none'
        ctx.drawImage(img, xC, yC, img.width * scaleCover, img.height * scaleCover)
        return
      }
      
      // Desktop Layout: Dual pass with edge feathering
      const scaleFit = Math.min(canvas.width / img.width, canvas.height / img.height)
      const xCover = (canvas.width / 2) - (img.width / 2) * scaleCover
      const yCover = (canvas.height / 2) - (img.height / 2) * scaleCover
      const xFit = (canvas.width / 2) - (img.width / 2) * scaleFit
      const yFit = (canvas.height / 2) - (img.height / 2) * scaleFit
      
      // Draw Blurred Background
      ctx.globalAlpha = 1.0;
      ctx.filter = 'blur(40px)'
      ctx.drawImage(img, xCover, yCover, img.width * scaleCover, img.height * scaleCover)
      
      // Draw Crisp Masked Foreground
      if (offscreenRef.current) {
        const off = offscreenRef.current;
        off.width = canvas.width;
        off.height = canvas.height;
        const octx = off.getContext('2d');
        if (octx) {
          octx.clearRect(0, 0, off.width, off.height);
          octx.drawImage(img, xFit, yFit, img.width * scaleFit, img.height * scaleFit);
          
          const rectW = img.width * scaleFit;
          const rectH = img.height * scaleFit;
          const fade = 120; // Soft edge width
          
          octx.globalCompositeOperation = 'destination-out';
          
          // Feather Left
          const gl = octx.createLinearGradient(xFit, 0, xFit + fade, 0);
          gl.addColorStop(0, '#000'); gl.addColorStop(1, 'transparent');
          octx.fillStyle = gl; octx.fillRect(xFit - 1, yFit - 1, fade + 2, rectH + 2);
          
          // Feather Right
          const gr = octx.createLinearGradient((xFit + rectW) - fade, 0, xFit + rectW, 0);
          gr.addColorStop(0, 'transparent'); gr.addColorStop(1, '#000');
          octx.fillStyle = gr; octx.fillRect((xFit + rectW) - fade - 1, yFit - 1, fade + 2, rectH + 2);
          
          // Feather Top
          const gt = octx.createLinearGradient(0, yFit, 0, yFit + fade);
          gt.addColorStop(0, '#000'); gt.addColorStop(1, 'transparent');
          octx.fillStyle = gt; octx.fillRect(xFit - 1, yFit - 1, rectW + 2, fade + 2);
          
          // Feather Bottom
          const gb = octx.createLinearGradient(0, (yFit + rectH) - fade, 0, yFit + rectH);
          gb.addColorStop(0, 'transparent'); gb.addColorStop(1, '#000');
          octx.fillStyle = gb; octx.fillRect(xFit - 1, (yFit + rectH) - fade - 1, rectW + 2, fade + 2);
          
          // Composite back to main
          ctx.filter = 'none'
          ctx.drawImage(off, 0, 0)
        }
      }
    }
  }

  useEffect(() => {
    if (loaded) drawImage(0)
  }, [loaded])

  useMotionValueEvent(frameIndex, "change", (latest) => {
    drawImage(Math.round(latest))
  })

  // Adjust transform ranges for multiple features sequentially
  const text1Opacity = useTransform(scrollYProgress, [0.05, 0.25, 0.35, 0.45], [0, 1, 1, 0])
  const text1Y = useTransform(scrollYProgress, [0.05, 0.25], [50, 0])
  
  const text2Opacity = useTransform(scrollYProgress, [0.4, 0.5, 0.6, 0.7], [0, 1, 1, 0])
  const text2Y = useTransform(scrollYProgress, [0.4, 0.5], [50, 0])

  const text3Opacity = useTransform(scrollYProgress, [0.65, 0.75, 0.85, 0.95], [0, 1, 1, 0])
  const text3Y = useTransform(scrollYProgress, [0.65, 0.75], [50, 0])

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-background">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        
        {/* Spec 1 */}
        <motion.div style={{ opacity: text1Opacity, y: text1Y }} className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-start pt-32 md:pt-48 px-6 md:px-16 mix-blend-difference">
          <MouseParallax offset={15}>
            <ScrambleText text="MACH 2.5" className="text-4xl md:text-8xl font-bold tracking-tighter text-white uppercase mb-4" />
            <p className="text-lg md:text-3xl text-gray-300 font-light max-w-sm">
              Magnetic levitation combined with hyper-tube propulsion.
            </p>
          </MouseParallax>
        </motion.div>

        {/* Spec 2 */}
        <motion.div style={{ opacity: text2Opacity, y: text2Y }} className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-start items-end pt-32 md:pt-48 px-6 md:px-16 text-right mix-blend-difference">
          <MouseParallax offset={15}>
            <ScrambleText text="HYPER-TUBE" className="text-4xl md:text-8xl font-bold tracking-tighter text-white uppercase mb-4" />
            <p className="text-lg md:text-3xl text-gray-300 font-light max-w-sm ml-auto">
              Zero-friction vacuum sealed transit mapping the globe.
            </p>
          </MouseParallax>
        </motion.div>

        {/* Spec 3 */}
        <motion.div style={{ opacity: text3Opacity, y: text3Y }} className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-end pb-32 md:pb-48 px-6 md:px-16 mix-blend-difference">
          <MouseParallax offset={15}>
            <div className="flex flex-col mb-4">
              <ScrambleText text="OASIS" className="text-4xl md:text-8xl font-bold tracking-tighter text-white uppercase leading-none" />
              <ScrambleText text="CLASS" className="text-4xl md:text-8xl font-bold tracking-tighter text-white uppercase leading-none" />
            </div>
            <p className="text-lg md:text-3xl text-gray-300 font-light max-w-sm">
              Reclining suites designed for optimal decompression.
            </p>
          </MouseParallax>
        </motion.div>
      </div>
    </section>
  )
}
