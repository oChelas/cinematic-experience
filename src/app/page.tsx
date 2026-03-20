import { SmoothScroll } from '@/components/layout/SmoothScroll'
import { HeroScroll } from '@/components/sections/HeroScroll'
import { TrainMorph } from '@/components/sections/TrainMorph'
import { DestinationTicker } from '@/components/sections/DestinationTicker'
import { GlobeFooter } from '@/components/sections/GlobeFooter'
import { AnimatedText } from '@/components/ui/AnimatedText'
import { Magnetic } from '@/components/ui/Magnetic'
import { KineticMarquee } from '@/components/ui/KineticMarquee'

export default function Home() {
  return (
    <SmoothScroll>
      <main className="bg-background text-foreground min-h-screen">
        {/* Section 1: Hero Canvas Sequence */}
        <HeroScroll />

        {/* Section 2: Spacer / Typography info */}
        <section className="h-screen flex items-center justify-center px-6 bg-background mix-blend-difference z-20 relative">
          <div className="max-w-4xl flex flex-col items-center">
            <AnimatedText 
              text="Redefining luxury travel." 
              className="text-3xl md:text-5xl font-light leading-tight justify-center text-center mb-2" 
            />
            <AnimatedText 
              text="Every aspect of the journey is crafted around your comfort, time, and ambition." 
              className="text-xl md:text-3xl font-light leading-tight text-muted justify-center text-center" 
            />
          </div>
        </section>

        {/* Marquee Spacer */}
        <KineticMarquee text="RAILSPOT • NO FRICTION • FULL VELOCITY • " />

        {/* Section 3: Mid-page Train Morph Sequence */}
        <TrainMorph />

        {/* Section 3.5: Slot Machine Ticker */}
        <DestinationTicker />

        {/* Section 4: Video Globe Footer */}
        <GlobeFooter />
      </main>
    </SmoothScroll>
  )
}
