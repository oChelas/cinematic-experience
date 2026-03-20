'use client'
import { Magnetic } from '@/components/ui/Magnetic'
import { InteractiveGlobe } from '@/components/ui/InteractiveGlobe'
import Link from 'next/link'

export function GlobeFooter() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex flex-col justify-end bg-black">
      {/* Background WebGL Globe */}
      <InteractiveGlobe />
      
      {/* Content Overlay */}
      <div className="relative z-10 container mx-auto px-8 pb-16 flex flex-col md:flex-row justify-between items-end h-full">
        <div className="max-w-xl">
          <h2 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-6">
            Global Reach.
          </h2>
          <p className="text-xl text-[#888888] font-light mb-12">
            Seamless travel across continents. With dedicated routes and unprecedented engineering, your destination is closer than ever.
          </p>
          <Magnetic>
            <button className="bg-white text-black px-8 py-4 rounded-full font-medium transition-transform">
              Begin the Journey ↗
            </button>
          </Magnetic>
        </div>
        
        {/* Minimal Footer Links */}
        <div className="flex gap-12 text-sm uppercase tracking-widest text-[#888888] mt-12 md:mt-0 shadow-xl mix-blend-difference pointer-events-auto">
          <div className="flex flex-col gap-4">
            <Magnetic><Link href="#" className="hover:text-white transition-colors block">Contact</Link></Magnetic>
            <Magnetic><Link href="/fleet" className="hover:text-white transition-colors block">Fleet</Link></Magnetic>
          </div>
          <div className="flex flex-col gap-4">
            <Magnetic><Link href="#" className="hover:text-white transition-colors block">Privacy</Link></Magnetic>
            <Magnetic><Link href="#" className="hover:text-white transition-colors block">Terms</Link></Magnetic>
          </div>
        </div>
      </div>
    </section>
  )
}
