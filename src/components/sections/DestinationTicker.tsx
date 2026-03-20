'use client'
import { motion } from 'framer-motion'

const STATIONS = [
  "Lisbon Oriente",
  "Porto Campanhã",
  "Faro",
  "Coimbra-B",
  "Aveiro",
  "Braga",
  "Évora",
]

// Quadruple the list to ensure perfectly flawless infinite cycling using a central viewport
const DUP_STATIONS = [...STATIONS, ...STATIONS, ...STATIONS, ...STATIONS]

export function DestinationTicker() {
  return (
    <section className="py-24 md:py-32 w-full bg-background flex flex-col md:flex-row items-center justify-center relative z-20 mix-blend-difference overflow-hidden">
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 w-full max-w-6xl px-6 md:px-12">
        
        {/* Left Side */}
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 shrink-0">
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white whitespace-nowrap">
            Travel anywhere
          </h2>
          
          {/* Desktop Connector */}
          <div className="hidden md:flex items-center gap-4 text-[#888888] opacity-70">
            <div className="w-16 h-[1px] bg-[#888888]"></div>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="3" width="16" height="16" rx="2"/>
              <path d="M4 11h16"/><path d="M12 3v8"/><path d="m8 19-2 3"/><path d="m16 19 2 3"/>
              <path d="M2 19h20"/><path d="M8 15h.01"/><path d="M16 15h.01"/>
            </svg>
            <div className="w-16 h-[1px] bg-[#888888]"></div>
          </div>

          {/* Mobile Connector */}
          <div className="flex md:hidden flex-col items-center gap-3 text-[#888888] opacity-70 my-2">
            <div className="w-[1px] h-6 bg-[#888888]"></div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 4v16M18 14l-6 6-6-6"/>
            </svg>
            <div className="w-[1px] h-6 bg-[#888888]"></div>
          </div>
        </div>

        {/* Right Side Slot Machine Ticker */}
        <div 
          className="relative h-[120px] md:h-[160px] w-full max-w-[400px] overflow-hidden shrink-0"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent, black 35%, black 65%, transparent)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 35%, black 65%, transparent)'
          }}
        >
          <motion.div
            initial={{ y: '-25%' }}
            animate={{ y: '-50%' }}
            transition={{ ease: "linear", duration: 8, repeat: Infinity }}
            className="absolute top-0 w-full flex flex-col"
          >
            {DUP_STATIONS.map((station, i) => (
              <div key={i} className="py-2 md:py-3 text-3xl md:text-5xl font-bold tracking-tighter text-white whitespace-nowrap text-center md:text-left">
                {station}
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  )
}
