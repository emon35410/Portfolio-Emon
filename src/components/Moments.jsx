import { useState, useEffect, useCallback, useRef } from 'react'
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
import CardSwap from './ui/CardSwap'

import thesisSupervisorImg from '../assets/gallery/thesis-group-with-supervisor.webp'
import thesisTeamImg from '../assets/gallery/thesis-team.webp'
import research360Img from '../assets/gallery/research-360.webp'
import photographyContestImg from '../assets/gallery/photography-contest.webp'

const moments = [
  {
    id: 'thesis-supervisor',
    title: 'Thesis Defense with Supervisor',
    category: 'Thesis Defense',
    date: 'Dec 2026',
    caption:
      'Captured with our thesis supervisor Muhammad Muzammil right after successfully defending our B.Sc. CSE thesis on evaluating commercial and open-source Vision–Language Models for clinical decision support on handwritten prescriptions in Bangladesh.',
    image: thesisSupervisorImg,
    alt: 'Mahmudul Hasan Emon with thesis supervisor and teammates after B.Sc. thesis defense',
    objectPosition: 'object-[50%_35%]',
    icon: GraduationCap
  },
  {
    id: 'thesis-team',
    title: 'B.Sc. Thesis Research Team',
    category: 'Thesis',
    date: 'Dec 2026',
    caption:
      'Standing proudly with my thesis teammates Mostofa & Nishat holding our completed hardbound B.Sc. CSE thesis reports at Metropolitan University, Sylhet — marking the culmination of months of hospital data collection, pharmacist validation, and VLM benchmarking.',
    image: thesisTeamImg,
    alt: 'Mahmudul Hasan Emon with B.Sc. thesis teammates holding bound thesis reports',
    objectPosition: 'object-[50%_28%]',
    icon: Users
  },
  {
    id: 'research-360',
    title: 'Research 360° Bootcamp',
    category: 'Bootcamp',
    date: 'Feb 2026',
    caption:
      'Successfully completed the intensive 7-day Research 360° bootcamp organized by Metropolitan University Research Society (MURS) and received the Certificate of Completion covering methodology, ethics, and academic publishing.',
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
    caption:
      'Participated in "Stories in Frames" — a visual storytelling seminar and photography contest hosted by the Metropolitan University Photographic Society (MUPS) — and received the Certificate of Participation on stage.',
    image: photographyContestImg,
    alt: 'Mahmudul Hasan Emon receiving Stories in Frames photography certificate',
    objectPosition: 'object-center',
    icon: Camera
  }
]

const swapItems = moments.map((item) => {
  const Icon = item.icon
  return {
    title: item.title,
    date: item.date,
    image: item.image,
    alt: item.alt,
    objectPosition: item.objectPosition,
    icon: <Icon size={13} />
  }
})

const Moments = () => {
  const [frontIndex, setFrontIndex] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const swapRef = useRef(null)

  const handleClose = useCallback(() => setLightboxIndex(null), [])

  const handlePrevLightbox = useCallback((e) => {
    e?.stopPropagation()
    setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + moments.length) % moments.length))
  }, [])

  const handleNextLightbox = useCallback((e) => {
    e?.stopPropagation()
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % moments.length))
  }, [])

  useEffect(() => {
    if (lightboxIndex === null) {
      document.body.style.overflow = ''
      return
    }

    document.body.style.overflow = 'hidden'
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose()
      else if (e.key === 'ArrowLeft') handlePrevLightbox()
      else if (e.key === 'ArrowRight') handleNextLightbox()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [lightboxIndex, handleClose, handlePrevLightbox, handleNextLightbox])

  const currentMoment = moments[frontIndex] || moments[0]
  const CurrentIcon = currentMoment.icon
  const activeLightbox = lightboxIndex !== null ? moments[lightboxIndex] : null

  const lightbox = (
    <AnimatePresence>
      {activeLightbox && (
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
                  {activeLightbox.category}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {lightboxIndex + 1} / {moments.length}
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
                src={activeLightbox.image}
                alt={activeLightbox.alt}
                className="block max-h-[65vh] w-auto max-w-full object-contain rounded-xl shadow-lg"
              />

              <button
                type="button"
                onClick={handlePrevLightbox}
                aria-label="Previous photo"
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/70 hover:bg-emerald-500/30 border border-white/20 hover:border-emerald-400/60 text-white flex items-center justify-center backdrop-blur-md transition-all active:scale-95"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={handleNextLightbox}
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
                  {activeLightbox.title}
                </h4>
                <span className="text-[11px] font-mono text-emerald-400">{activeLightbox.date}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                {activeLightbox.caption}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )

  return (
    <div className="py-6 md:py-8 relative overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(640px,100vw)] h-[440px] bg-emerald-500/5 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-2 sm:px-4">
        {/* Section Header (Always on Top) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col items-center text-center mb-8 lg:mb-10"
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

        {/* Responsive Grid: Image 1st on Mobile, Description 2nd; Side-by-Side on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Interactive 3D CardSwap Stack (1st on Mobile, Right on Desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-7 w-full h-[380px] sm:h-[460px] md:h-[520px] relative">
            <CardSwap
              ref={swapRef}
              items={swapItems}
              width={360}
              height={420}
              cardDistance={50}
              verticalDistance={46}
              depth={85}
              skewAmount={5}
              visibleCards={4}
              delay={4200}
              autoplay={lightboxIndex === null}
              pauseOnHover
              draggable
              cardRadius={22}
              theme="dark"
              onChange={(idx) => setFrontIndex(idx)}
              onCardClick={(idx) => {
                if (idx === frontIndex) setLightboxIndex(idx)
              }}
            />
          </div>

          {/* Active Moment Description & Controls (2nd on Mobile, Left on Desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="order-2 lg:order-1 lg:col-span-5 flex flex-col items-center lg:items-start text-left"
          >
            {/* Active Card Info Panel */}
            <div className="w-full max-w-lg p-5 sm:p-6 rounded-3xl bg-[#070d1b]/90 border border-white/10 shadow-xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMoment.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono font-bold uppercase tracking-wider">
                      <CurrentIcon size={11} />
                      {currentMoment.category}
                    </span>
                    <span className="text-xs font-mono text-emerald-400">
                      {currentMoment.date}
                    </span>
                  </div>

                  <h4 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {currentMoment.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 mt-2.5 leading-relaxed">
                    {currentMoment.caption}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Controls Row */}
              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => swapRef.current?.prev()}
                    aria-label="Previous moment"
                    className="w-9 h-9 rounded-xl bg-white/5 hover:bg-emerald-500/20 border border-white/10 hover:border-emerald-500/40 text-white flex items-center justify-center transition-all active:scale-95"
                  >
                    <ChevronLeft size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => swapRef.current?.next()}
                    aria-label="Next moment"
                    className="w-9 h-9 rounded-xl bg-white/5 hover:bg-emerald-500/20 border border-white/10 hover:border-emerald-500/40 text-white flex items-center justify-center transition-all active:scale-95"
                  >
                    <ChevronRight size={17} />
                  </button>
                  <span className="text-xs font-mono text-slate-400 ml-1">
                    {frontIndex + 1} / {moments.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(frontIndex)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-300 text-xs font-semibold transition-all active:scale-95"
                >
                  <Expand size={13} />
                  <span>Full View</span>
                </button>
              </div>
            </div>

            <p className="text-[11px] font-mono text-slate-500 mt-3.5 text-center lg:text-left">
              Drag or fling the front card · click any card behind to bring it forward
            </p>
          </motion.div>
        </div>
      </div>

      {/* Portal Lightbox */}
      {typeof document !== 'undefined' && createPortal(lightbox, document.body)}
    </div>
  )
}

export default Moments
