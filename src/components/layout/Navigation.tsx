'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Magnetic } from '@/components/ui/Magnetic'
import { AuthModal } from '@/components/ui/AuthModal'
import { useAuth } from '@/context/AuthContext'
import Link from 'next/link'

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'The Fleet', href: '/fleet' },
  { name: 'Destinations', href: '#' },
  { name: 'Cabin Experience', href: '#' },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [showAuth, setShowAuth] = useState(false)
  const { user, logout } = useAuth()

  // Halt scroll functionality globally while the massive overlay is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      document.body.style.height = '100vh'
    } else {
      document.body.style.overflow = ''
      document.body.style.height = ''
    }
  }, [isOpen])

  return (
    <>
      {/* Fixed Sticky Header - Uses blend mode so it adapts to dark/light videos seamlessly */}
      <nav className="fixed top-0 left-0 w-full p-6 md:p-12 flex justify-between items-center z-[100] pointer-events-none mix-blend-difference text-white">
        <Magnetic>
          <Link href="/" className="text-xl font-bold tracking-widest uppercase text-white pointer-events-auto cursor-pointer">
            RailSpot
          </Link>
        </Magnetic>
        <Magnetic>
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="text-sm font-medium tracking-widest uppercase text-white hover:text-gray-300 transition-colors pointer-events-auto cursor-pointer relative"
          >
            {isOpen ? 'Close' : 'Menu'}
          </button>
        </Magnetic>
      </nav>

      {/* Cinematic Full-Screen Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] }} // Heavy exponential cinematic easing
            className="fixed inset-0 w-full h-screen bg-[#050505]/95 backdrop-blur-2xl z-[90] flex flex-col justify-center px-12 md:px-32"
          >
            <div className="flex flex-col gap-4 md:gap-8 mt-12 md:mt-24">
              {NAV_LINKS.map((link, i) => (
                <div key={i} className="overflow-hidden">
                  <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '100%' }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.1 * i }}
                  >
                    <Link 
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-5xl md:text-8xl font-bold tracking-tighter text-white hover:text-gray-500 transition-colors inline-block pb-2"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                </div>
              ))}
            </div>
            
            {/* Native Auth Button Injection */}
            <div className="overflow-hidden mt-8 md:mt-12">
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                exit={{ y: '100%' }}
                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.1 * NAV_LINKS.length }}
              >
                {user ? (
                  <button 
                    onClick={() => { logout(); setIsOpen(false) }}
                    className="text-3xl md:text-5xl font-bold tracking-tighter text-[#C1A892] hover:text-white transition-colors inline-block pb-2"
                  >
                    Disconnect [{user.name}]
                  </button>
                ) : (
                  <button 
                    onClick={() => setShowAuth(true)}
                    className="text-3xl md:text-5xl font-bold tracking-tighter text-[#C1A892] hover:text-white transition-colors inline-block pb-2"
                  >
                    Access Hub
                  </button>
                )}
              </motion.div>
            </div>
            
            {/* Social Footers */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="absolute bottom-12 left-12 md:left-32 flex gap-8 md:gap-12 text-xs md:text-sm uppercase tracking-widest text-[#888888]"
            >
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Auth Modal Portal */}
      <AnimatePresence>
        {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
      </AnimatePresence>
    </>
  )
}
