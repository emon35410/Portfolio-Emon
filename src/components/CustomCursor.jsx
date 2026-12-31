import { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

const CURSOR_COLORS = {
  cyber: {
    dot: 'bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.8)]',
    glowHover: 'bg-green-500/15',
    glowNormal: 'bg-green-500/5',
    ring: 'border-green-500/30'
  },
  thor: {
    dot: 'bg-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.9)]',
    glowHover: 'bg-sky-400/25',
    glowNormal: 'bg-sky-400/10',
    ring: 'border-sky-400/40'
  },
  spiderman: {
    dot: 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.9)]',
    glowHover: 'bg-red-500/25',
    glowNormal: 'bg-red-500/10',
    ring: 'border-red-500/40'
  },
  batman: {
    dot: 'bg-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.9)]',
    glowHover: 'bg-amber-400/25',
    glowNormal: 'bg-amber-400/10',
    ring: 'border-amber-400/40'
  }
}

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(pointer: fine) and (min-width: 768px)').matches
      : false
  )
  const [isHovered, setIsHovered] = useState(false)
  const [heroMode, setHeroMode] = useState(() => localStorage.getItem('emon_hero_mode') || 'cyber')

  const mouseX = useSpring(0, { stiffness: 150, damping: 20 })
  const mouseY = useSpring(0, { stiffness: 150, damping: 20 })

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (min-width: 768px)')
    const onChange = (e) => setEnabled(e.matches)
    setEnabled(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const handleHeroMode = (e) => setHeroMode(e.detail)
    window.addEventListener('hero-mode-changed', handleHeroMode)
    return () => window.removeEventListener('hero-mode-changed', handleHeroMode)
  }, [enabled])

  useEffect(() => {
    if (!enabled) return

    const moveCursor = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    const handleHover = (e) => {
      const target = e.target
      const interactive = !!(
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('button') ||
        target.classList.contains('cursor-pointer') ||
        target.closest('.group')
      )
      setIsHovered((prev) => (prev === interactive ? prev : interactive))
    }

    window.addEventListener('mousemove', moveCursor, { passive: true })
    window.addEventListener('mouseover', handleHover, { passive: true })

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mouseover', handleHover)
    }
  }, [enabled, mouseX, mouseY])

  if (!enabled) return null

  const currentTheme = CURSOR_COLORS[heroMode] || CURSOR_COLORS.cyber

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden" aria-hidden="true">
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          scale: isHovered ? 2.5 : 1
        }}
        className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 transition-transform duration-500 ease-out"
      >
        <div className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${currentTheme.dot}`} />
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[40px] transition-all duration-700 ${
            isHovered ? `w-40 h-40 ${currentTheme.glowHover}` : `w-24 h-24 ${currentTheme.glowNormal}`
          }`}
        />
      </motion.div>

      <motion.div
        style={{ x: mouseX, y: mouseY }}
        className={`absolute top-0 left-0 w-4 h-4 rounded-full border -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
          currentTheme.ring
        } ${isHovered ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  )
}

export default CustomCursor
