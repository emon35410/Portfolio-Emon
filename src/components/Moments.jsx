import { useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  GraduationCap,
  Microscope,
  Sparkles,
  Users,
  X
} from 'lucide-react'
import { HackerText } from './HackerText'

import thesisSupervisorImg from '../assets/gallery/thesis-group-with-supervisor.webp'
import thesisTeamImg from '../assets/gallery/thesis-team.webp'
import research360Img from '../assets/gallery/research-360.webp'
import photographyContestImg from '../assets/gallery/photography-contest.webp'

const moments = [
  {
    id: 'thesis-supervisor',
    title: 'Thesis Defense',
    category: 'Defense',
    date: 'Dec 2026',
    caption: 'With supervisor Muhammad Muzammil after defending our B.Sc. thesis.',
    image: thesisSupervisorImg,
    alt: 'Mahmudul Hasan Emon with thesis supervisor and teammates after B.Sc. thesis defense',
    objectPosition: 'object-[50%_35%]',
    icon: GraduationCap
  },
  {
    id: 'thesis-team',
    title: 'Thesis Team',
    category: 'Thesis',
    date: 'Dec 2026',
    caption: 'With teammates Mostofa & Nishat holding our B.Sc. thesis reports.',
    image: thesisTeamImg,
    alt: 'Mahmudul Hasan Emon with B.Sc. thesis teammates holding bound thesis reports',
    objectPosition: 'object-[50%_28%]',
    icon: Users
  },
  {
    id: 'research-360',
    title: 'Research 360°',
    category: 'Bootcamp',
    date: 'Feb 2026',
    caption: 'Completed the 7-day Research 360° bootcamp and received certificate.',
    image: research360Img,
    alt: 'Mahmudul Hasan Emon receiving Research 360 bootcamp completion certificate',
    objectPosition: 'object-[50%_30%]',
    icon: Microscope
  },
  {
    id: 'stories-in-frames',
    title: 'Stories in Frames',
    category: 'Photography',
    date: 'Dec 2025',
    caption: 'Participated in Stories in Frames contest and received certificate.',
    image: photographyContestImg,
    alt: 'Mahmudul Hasan Emon receiving Stories in Frames photography certificate',
    objectPosition: 'object-center',
    icon: Camera
  }
]

const Moments = () => {
  const [selectedIndex, setSelectedIndex] = useState(null)

  const handleClose = useCallback(() => setSelectedIndex(null), [])

  const handlePrev = useCallback((e) => {
    e?.stopPropagation()
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + moments.length) % moments.length))
  }, [])

  const handleNext = useCallback((e) => {
    e?.stopPropagation()
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % moments.length))
  }, [])

  useEffect(() => {
    if (selectedIndex === null) {
      document.body.style.overflow = ''
      return
    }

    document.body.style.overflow = 'hidden'
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose()
      else if (e.key === 'ArrowLeft') handlePrev()
      else if (e.key === 'ArrowRight') handleNext()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedIndex, handleClose, handlePrev, handleNext])

  const activeMoment = selectedIndex !== null ? moments[selectedIndex] : null

  const lightbox = (
    <AnimatePresence>
      {activeMoment && (
        <motion.div
          key="moments-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100000] flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="moment-lightbox-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-[#070d1b] border border-white/10 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-white/10 bg-[#0a101e] shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono font-bold uppercase tracking-wider shrink-0">
                  {activeMoment.category}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {selectedIndex + 1} / {moments.length}
                </span>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close photo viewer"
                className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors shrink-0"
              >
                <X size={17} />
              </button>
            </div>

            {/* Full Uncropped Photo Stage */}
            <div className="relative bg-black/80 flex items-center justify-center p-3 sm:p-5 min-h-[260px]">
              <img
                src={activeMoment.image}
                alt={activeMoment.alt}
                className="block max-h-[65vh] w-auto max-w-full object-contain rounded-xl shadow-lg"
              />

              {/* Prev / Next Navigation Buttons */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photo"
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/70 hover:bg-emerald-500/30 border border-white/20 hover:border-emerald-400/60 text-white flex items-center justify-center backdrop-blur-md transition-all active:scale-95"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photo"
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/70 hover:bg-emerald-500/30 border border-white/20 hover:border-emerald-400/60 text-white flex items-center justify-center backdrop-blur-md transition-all active:scale-95"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Caption Footer */}
            <div className="px-4 sm:px-6 py-3.5 bg-[#0a101e] border-t border-white/10 shrink-0">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 id="moment-lightbox-title" className="text-sm sm:text-base font-bold text-white">
                  {activeMoment.title}
                </h4>
                <span className="text-[11px] font-mono text-emerald-400">{activeMoment.date}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                {activeMoment.caption}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )

  return (
    <div className="py-12 md:py-16 relative overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(600px,100vw)] h-[420px] bg-emerald-500/5 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-2 sm:px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col items-center mb-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold tracking-widest uppercase mb-3">
            <Sparkles size={12} className="animate-spin" style={{ animationDuration: '8s' }} />
            <span>Beyond the Code</span>
          </div>

          <h3 className="text-3xl sm:text-4xl md:text-5xl font-black italic text-white tracking-tight">
            <HackerText text="Moments & Highlights" speed={28} />
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 to-green-400 mt-4 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {moments.map((item, idx) => {
            const Icon = item.icon

            return (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                onClick={() => setSelectedIndex(idx)}
                className="group relative text-left rounded-3xl overflow-hidden bg-[#070d1b] border border-white/10 hover:border-emerald-500/40 shadow-xl hover:shadow-emerald-500/10 transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/60"
                aria-label={`View ${item.title} in full screen`}
              >
                {/* Image Container */}
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover ${item.objectPosition} group-hover:scale-105 transition-transform duration-700 ease-out`}
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/40 to-transparent opacity-95 group-hover:opacity-85 transition-opacity duration-300" />

                  {/* Top Row: Category Badge + Expand Hint */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-emerald-500/30 text-emerald-300 text-[10px] font-mono font-bold uppercase tracking-wider">
                      <Icon size={10} className="shrink-0" />
                      {item.category}
                    </span>

                    <span className="w-7 h-7 rounded-lg bg-black/50 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/75 group-hover:text-emerald-400 group-hover:border-emerald-500/40 transition-all">
                      <Expand size={13} />
                    </span>
                  </div>

                  {/* Bottom Text Overlay — Compact Title + Full Short Caption */}
                  <div className="absolute bottom-0 inset-x-0 p-3.5 sm:p-4">
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <h4 className="text-sm font-bold text-white leading-tight group-hover:text-emerald-300 transition-colors">
                        {item.title}
                      </h4>
                      <span className="text-[10px] font-mono text-emerald-400/90 shrink-0">
                        {item.date}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300/90 leading-snug">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Render Lightbox in document.body to bypass parent transform/filter stacking context */}
      {typeof document !== 'undefined' && createPortal(lightbox, document.body)}
    </div>
  )
}

export default Moments
