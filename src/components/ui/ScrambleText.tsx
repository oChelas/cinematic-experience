'use client'
import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const CHARS = '!<>-_\\/[]{}—=+*^?#________'

export function ScrambleText({ text, className = "" }: { text: string, className?: string }) {
  const [displayText, setDisplayText] = useState(text.replace(/./g, ' '))
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" })

  useEffect(() => {
    if (!isInView) return
    
    let frame = 0
    let interval: NodeJS.Timeout
    
    const scramble = () => {
      let finalStr = ""
      const length = text.length
      
      for(let i=0; i<length; i++) {
        if(text[i] === ' ') {
          finalStr += ' '
          continue
        }
        if(frame >= i * 2) {
          finalStr += text[i]
        } else {
          finalStr += CHARS[Math.floor(Math.random() * CHARS.length)]
        }
      }
      setDisplayText(finalStr)
      if (frame >= length * 2) {
        clearInterval(interval)
      }
      frame++
    }

    interval = setInterval(scramble, 40)
    return () => clearInterval(interval)
  }, [isInView, text])

  return (
    <motion.span ref={ref} className={`font-mono tracking-widest inline-block ${className}`}>
      {displayText}
    </motion.span>
  )
}
