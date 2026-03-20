'use client'
import { useState, useEffect, useRef } from 'react'

export function useImageSequence(folderPath: string, frameCount: number, prefix: string = 'ezgif-frame-', padLength: number = 3) {
  const [loaded, setLoaded] = useState(false)
  const imagesRef = useRef<HTMLImageElement[]>([])

  useEffect(() => {
    let isMounted = true;
    const loadImages = async () => {
      const promises = []
      for (let i = 1; i <= frameCount; i++) {
        const img = new Image()
        const paddedIndex = String(i).padStart(padLength, '0')
        img.src = `${folderPath}/${prefix}${paddedIndex}.jpg`
        promises.push(
          new Promise((resolve) => {
            img.onload = () => resolve(img)
            img.onerror = () => resolve(null) // Handle missing frames gracefully
          })
        )
        if (isMounted) imagesRef.current.push(img)
      }
      await Promise.all(promises)
      if (isMounted) setLoaded(true)
    }
    loadImages()
    
    return () => { isMounted = false; }
  }, [folderPath, frameCount, prefix, padLength])

  return { loaded, imagesRef }
}
