import { useState, useEffect, lazy, Suspense } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import Lenis from '@studio-freight/lenis'

// Above-the-fold & global components
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ScrollToTop from './components/ScrollToTop'
import LoadingScreen from './components/LoadingScreen'
import CustomCursor from './components/CustomCursor'
import CyberGridBackground from './components/CyberGridBackground'
import TerminalModal from './components/TerminalModal'
import { SuperheroFX } from './components/SuperheroFX'
import EmailModal from './components/EmailModal'

// Below-the-fold sections (code-split for faster initial paint)
const About = lazy(() => import('./components/About'))
const Experience = lazy(() => import('./components/Experience'))
const Skills = lazy(() => import('./components/Skills'))
const Projects = lazy(() => import('./components/Projects'))
const Education = lazy(() => import('./components/Education'))
const Publications = lazy(() => import('./components/Publications'))
const Achievements = lazy(() => import('./components/Achievements'))
const Moments = lazy(() => import('./components/Moments'))
const Contact = lazy(() => import('./components/Contact'))
const Footer = lazy(() => import('./components/Footer'))

function App() {
  const [isLoading, setIsLoading] = useState(() => {
    try {
      return !sessionStorage.getItem('emon_portfolio_loaded')
    } catch {
      return true
    }
  })

  useEffect(() => {
    // 1. Optimized Lenis Setup with proper RAF cleanup & tab-hidden pause
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      lerp: 0.1,
      wheelMultiplier: 1,
      infinite: false
    })

    window.lenis = lenis

    let rafId = 0
    function raf(time) {
      rafId = 0
      if (document.hidden) return
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    const handleVisibility = () => {
      if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(raf)
      }
    }

    document.addEventListener('visibilitychange', handleVisibility)
    rafId = requestAnimationFrame(raf)

    // 2. Snappy Welcome Loader (skips on reload within the same tab session)
    let timer = 0
    if (isLoading) {
      timer = setTimeout(() => {
        setIsLoading(false)
        try {
          sessionStorage.setItem('emon_portfolio_loaded', '1')
        } catch {
          // ignore storage quota/privacy mode errors
        }
      }, 1000)
    }

    return () => {
      if (timer) clearTimeout(timer)
      if (rafId) cancelAnimationFrame(rafId)
      document.removeEventListener('visibilitychange', handleVisibility)
      window.lenis = null
      lenis.destroy()
    }
  }, [isLoading])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative w-full max-w-full overflow-x-clip bg-[#020617] text-white font-body selection:bg-green-500/30 selection:text-green-400 min-h-screen">
        {/* 1. Global Utilities */}
        <CustomCursor />
        <ScrollToTop />
        <TerminalModal />
        <EmailModal />
        <SuperheroFX />

        {/* 2. Fixed Navbar */}
        {!isLoading && <Navbar />}

        {/* 3. Global Animated Background Layer */}
        <CyberGridBackground />
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              x: [0, 80, 0],
              y: [0, 40, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[-5%] left-[-5%] w-[40vw] h-[40vw] bg-green-500/10 blur-[120px] rounded-full will-change-transform"
          />

          <motion.div
            animate={{
              x: [0, -80, 0],
              y: [0, -40, 0],
              scale: [1.1, 1, 1.1]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-[-5%] right-[-5%] w-[50vw] h-[50vw] bg-blue-600/10 blur-[150px] rounded-full will-change-transform"
          />
        </div>

        {/* 4. Welcome Loading Screen */}
        <AnimatePresence mode="wait">
          {isLoading && <LoadingScreen key="loader" />}
        </AnimatePresence>

        {/* 5. Main Site Layout */}
        <div
          className={`relative z-10 transition-all duration-700 ease-out ${
            isLoading
              ? 'h-screen overflow-hidden scale-[0.98] opacity-0 blur-xl'
              : 'opacity-100 scale-100 blur-0'
          }`}
        >
          <main className="relative">
            <section id="home">
              <Hero />
            </section>

            {/* Content Wrapper for better spacing */}
            <Suspense fallback={<div className="min-h-screen" />}>
              <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 md:space-y-14 py-4">
                <section id="about">
                  <About />
                </section>

                <section id="experience">
                  <Experience />
                </section>

                <section id="skills">
                  <Skills />
                </section>

                <section id="projects">
                  <Projects />
                </section>

                <section id="education">
                  <Education />
                </section>

                <section id="publications">
                  <Publications />
                </section>

                <section id="recognitions">
                  <Achievements />
                </section>

                <section id="moments">
                  <Moments />
                </section>

                <section id="contact">
                  <Contact />
                </section>
              </div>
            </Suspense>
          </main>

          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </div>
      </div>
    </MotionConfig>
  )
}

export default App
