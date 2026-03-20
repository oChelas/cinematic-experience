'use client'

export function Vignette() {
  return (
    <div 
      className="pointer-events-none fixed inset-0 z-40 mix-blend-multiply"
      style={{
        background: 'radial-gradient(circle, rgba(0,0,0,0) 50%, rgba(5,5,5,1) 150%)'
      }}
    />
  )
}
