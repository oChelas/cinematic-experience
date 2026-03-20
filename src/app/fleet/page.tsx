import { AnimatedText } from '@/components/ui/AnimatedText'
import Link from 'next/link'

export default function FleetPage() {
  return (
    <main className="h-screen w-full flex flex-col items-center justify-center bg-background text-white relative overflow-hidden px-12 md:px-24">
      <div className="max-w-4xl flex flex-col items-center text-center mix-blend-difference relative z-20">
        <AnimatedText text="The Vanguard Fleet." className="text-6xl md:text-8xl font-bold tracking-tighter uppercase mb-8" />
        <p className="text-2xl font-light text-[#888888] mb-16 max-w-2xl">
          Six hyper-tubes. Mach 2.5 capable. Zero friction. A network engineered for the absolute edge of human ambition.
        </p>
        <Link href="/">
          <button className="bg-white text-black px-8 py-4 rounded-full font-medium transition-transform uppercase tracking-widest text-sm hover:scale-105 active:scale-95">
            Return to Terminal 
          </button>
        </Link>
      </div>
    </main>
  )
}
