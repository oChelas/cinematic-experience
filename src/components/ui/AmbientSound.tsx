'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'

export function AmbientSound() {
  const { scrollYProgress } = useScroll()
  const [started, setStarted] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  
  const ctxRef = useRef<AudioContext | null>(null)
  const gainNodeRef = useRef<GainNode | null>(null)
  const filterRef = useRef<BiquadFilterNode | null>(null)

  // Effect 1: Immutable AudioGraph Setup
  useEffect(() => {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext
    if (!AudioContext) return
    
    // Create ctx. Browsers automatically suspend this if no user gesture initiated it.
    const ctx = new AudioContext()
    ctxRef.current = ctx

    // Create a cinematic, brooding chord using multiple oscillators
    // Deep Root (C2 ~65.41 Hz)
    const osc1 = ctx.createOscillator()
    osc1.type = 'sine'
    osc1.frequency.value = 65.41
    
    // Perfect Fifth (G2 ~98.00 Hz)
    const osc2 = ctx.createOscillator()
    osc2.type = 'triangle'
    osc2.frequency.value = 98.00
    
    // Octave (C3 ~130.81 Hz)
    const osc3 = ctx.createOscillator()
    osc3.type = 'sine'
    osc3.frequency.value = 130.81

    // Slow LFO to modulate the Octave frequency for a "breathing" pulse
    const lfo = ctx.createOscillator()
    lfo.type = 'sine'
    lfo.frequency.value = 0.15 // Very slow 6.6-second cycle
    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 5 // Detune by +/- 5Hz
    lfo.connect(lfoGain)
    lfoGain.connect(osc3.frequency)

    // Warm, dark master filter
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 300 // Keep it muddy and soft
    filter.Q.value = 2
    filterRef.current = filter

    // Master volume
    const gainNode = ctx.createGain()
    gainNode.gain.value = 0.15 // Comfortable audible baseline
    gainNodeRef.current = gainNode

    osc1.connect(filter)
    osc2.connect(filter)
    osc3.connect(filter)
    filter.connect(gainNode)
    gainNode.connect(ctx.destination)
    
    osc1.start()
    osc2.start()
    osc3.start()
    lfo.start()

    return () => {
      // Only destroy audio on component unmount
      if (ctx.state !== 'closed') ctx.close()
    }
  }, []) // Empty dependency array guarantees this never re-runs and destroys audio!

  // Effect 2: User Gesture Resume tracking
  useEffect(() => {
    const handleGesture = () => {
      if (ctxRef.current) {
        if (ctxRef.current.state === 'suspended') {
          ctxRef.current.resume().then(() => {
            if (!started) setStarted(true)
          })
        } else if (ctxRef.current.state === 'running') {
          if (!started) setStarted(true)
        }
      }
    }

    const validGestures = ['click', 'touchstart', 'keydown']
    validGestures.forEach(event => window.addEventListener(event, handleGesture))

    return () => {
      validGestures.forEach(event => window.removeEventListener(event, handleGesture))
    }
  }, [started])

  // Process dynamic volume tracking
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (gainNodeRef.current && ctxRef.current && filterRef.current && !isMuted) {
      const targetGain = 0.15 + latest * 0.2 // Swells up to 0.35 max
      gainNodeRef.current.gain.setTargetAtTime(targetGain, ctxRef.current.currentTime, 0.1)
      
      const targetFreq = 300 + latest * 500 // Opens filter up to 800Hz
      filterRef.current.frequency.setTargetAtTime(targetFreq, ctxRef.current.currentTime, 0.1)
    }
  })

  // Kill volume entirely if muted
  useEffect(() => {
    if (gainNodeRef.current && ctxRef.current) {
      if (isMuted) {
        gainNodeRef.current.gain.setTargetAtTime(0, ctxRef.current.currentTime, 0.5)
      } else {
        const targetGain = 0.15 + scrollYProgress.get() * 0.2
        gainNodeRef.current.gain.setTargetAtTime(targetGain, ctxRef.current.currentTime, 0.5)
      }
    }
  }, [isMuted, scrollYProgress])

  return (
    <div className="fixed bottom-12 md:bottom-12 right-6 md:right-12 z-[150] mix-blend-difference">
      <button 
        onClick={() => setIsMuted(!isMuted)}
        className="flex items-end gap-[3px] h-6 cursor-pointer group px-2 py-1"
      >
        <span className="mr-4 text-[10px] md:text-xs font-mono tracking-[0.2em] text-[#888888] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-[-2px]">
          {isMuted ? 'SYS.MUTE_ENGAGED' : 'SYS.AUDIO_ACTIVE'}
        </span>

        {[0, 0.2, 0.4, 0.6].map((delay, i) => (
          <motion.div
            key={i}
            className="w-[2px] bg-white"
            initial={{ height: 2 }}
            animate={started && !isMuted ? { height: [4, 16, 4] } : { height: 2 }}
            transition={
              started && !isMuted 
                ? { duration: 1, repeat: Infinity, delay, ease: "easeInOut" } 
                : { duration: 0.3 }
            }
          />
        ))}
      </button>
    </div>
  )
}
