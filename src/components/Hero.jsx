import { useEffect } from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { FileText, ArrowRight, Terminal as TerminalIcon, BadgeCheck, Fingerprint, ExternalLink } from 'lucide-react'
import Emon from '../assets/Emon-Image.webp'
import { HackerText } from './HackerText'
import { MagneticButton } from './MagneticButton'
import ParticleText from './ParticleText'
import ReflectiveCard from './ui/ReflectiveCard'

const HERO_ROLES = [
  "MERN Stack Developer",
  "Software Engineer",
  "Web Developer",
  "React Specialist"
]

// --- Typewriter Sub-Component ---
const Typewriter = ({ texts }) => {
  const textIndex = useMotionValue(0)
  const baseText = useTransform(textIndex, (latest) => texts[latest % texts.length] || "")
  const count = useMotionValue(0)
  const rounded = useTransform(count, (latest) => Math.round(latest))
  const displayText = useTransform(rounded, (latest) => baseText.get().slice(0, latest))

  useEffect(() => {
    const controls = animate(count, 60, {
      type: "tween",
      duration: 3,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse",
      repeatDelay: 1,
      onUpdate: (latest) => {
        if (latest === 0) {
          textIndex.set((textIndex.get() + 1) % texts.length)
        }
      },
    })
    return controls.stop
  }, [count, textIndex, texts])

  return <motion.span>{displayText}</motion.span>
}

// --- Main Hero Component ---
const Hero = () => {
  const handleContactClick = () => {
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      if (window.lenis) window.lenis.scrollTo(contactSection, { offset: -80, duration: 1.2 })
      else contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleOpenTerminal = () => {
    window.dispatchEvent(new KeyboardEvent('keydown', { key: '~' }))
  }

  return (
    <div className="min-h-[88svh] flex items-center pt-24 md:pt-20 pb-6 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Text Content Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="order-2 md:order-1"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-green-500 text-sm mb-3 flex items-center gap-2 font-medium tracking-widest cursor-default"
          >
            <span className="w-8 h-0.5 bg-green-500"></span>
            <HackerText text="MERN STACK DEVELOPER" speed={40} className="font-mono text-xs uppercase" />
          </motion.div>

          {/* Semantic H1 for Search Engines & Screen Readers */}
          <h1 className="sr-only">
            Mahmudul Hasan Emon — Web Developer, MERN Stack Developer &amp; Software Engineer at Metropolitan University, Sylhet
          </h1>

          {/* Interactive ParticleText Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="w-full h-[190px] sm:h-[230px] md:h-[260px] my-2 select-none"
          >
            <ParticleText
              text="Hi, I'm Emon"
              particleSize={2.2}
              density={4}
              color="#ffffff"
              highlightColor="#22c55e"
              highlightMode="motion"
              shape="circle"
              intro="gather"
              scatter={190}
              gatherDuration={1600}
              stagger={420}
              clickBurst
              burstStrength={1}
              pointerRepel={42}
              repelRadius={120}
              idleDrift={0.8}
              trigger="mount"
              fontSize="clamp(2.6rem, 6vw, 4.6rem)"
              fontWeight={800}
              fontFamily="inherit"
              glow
            />
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-xl md:text-3xl font-semibold mb-6 text-gray-400 min-h-[64px] sm:min-h-[40px] flex flex-wrap items-center"
          >
            I am a&nbsp;
            <span className="text-green-500 font-bold">
              <Typewriter texts={HERO_ROLES} />
            </span>
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="inline-block ml-1 w-1 h-7 md:h-9 bg-green-500"
            >
              |
            </motion.span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-white/70 mb-8 max-w-lg leading-relaxed text-lg"
          >
            Web Developer, MERN Stack Developer, and Intern Software Engineer specializing in modern, interactive, and high-performance web applications. Pursuing CSE at Metropolitan University, Sylhet (Batch 58).
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex gap-4 flex-wrap items-center"
          >
            {/* Contact Button */}
            <MagneticButton strength={0.25}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleContactClick}
                className="bg-green-500 px-6 py-3.5 rounded-xl text-black text-sm font-bold hover:bg-green-400 transition-all flex items-center gap-2 shadow-[0_10px_20px_rgba(34,197,94,0.2)]"
              >
                Contact Me
                <ArrowRight size={16} />
              </motion.button>
            </MagneticButton>
            
            {/* Resume Button — opens PDF directly in browser tab for instant reading */}
            <MagneticButton strength={0.25}>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/MAHMUDUL_HASAN_EMON.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/10 text-white px-6 py-3.5 rounded-xl text-sm font-bold hover:border-green-500/50 hover:bg-green-500/5 transition-all flex items-center gap-2"
              >
                <FileText size={16} />
                View Resume
                <ExternalLink size={13} className="opacity-70" />
              </motion.a>
            </MagneticButton>

            {/* Quick Terminal Launch Button */}
            <MagneticButton strength={0.25}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpenTerminal}
                className="border border-green-500/30 text-green-400 bg-green-500/5 px-4 py-3.5 rounded-xl text-sm font-mono font-medium hover:bg-green-500/10 hover:border-green-500/60 transition-all flex items-center gap-2"
                title="Open Interactive CLI (~)"
              >
                <TerminalIcon size={16} />
                <span className="hidden sm:inline">Terminal</span>
                <span className="text-[10px] bg-green-500/20 px-1.5 py-0.5 rounded text-green-300">~</span>
              </motion.button>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Reflective Metallic Profile Card Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="flex justify-center md:justify-end order-1 md:order-2 relative"
        >
          <div className="relative">
            <div className="absolute -inset-10 rounded-full bg-green-500/10 blur-[100px] pointer-events-none" />
            <ReflectiveCard
              theme="dark"
              tint="#d1fae5"
              metalness={1}
              roughness={0.28}
              blurStrength={6}
              shine={1.15}
              bevel={3.5}
              glare={0.55}
              enableTilt={true}
              tiltStrength={12}
              intro={true}
              width="clamp(290px, 86vw, 340px)"
              height="clamp(430px, 124vw, 490px)"
              radius={24}
              className="relative z-10"
            >
              {/* Top Metallic Header */}
              <div className="flex items-center justify-between gap-3 text-[12px] leading-5 mb-3">
                <span className="inline-flex items-center gap-1.5 font-medium text-white/95 tracking-wide">
                  <BadgeCheck className="h-4 w-4 text-emerald-400" strokeWidth={2} />
                  Verified Dev
                </span>
                <span className="inline-flex items-center gap-1.5 text-white/70 font-mono text-[11px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)] animate-pulse" />
                  Open for Work
                </span>
              </div>

              {/* Hero Portrait Frame */}
              <div className="relative flex-1 min-h-0 w-full overflow-hidden rounded-2xl border border-white/15 bg-slate-950/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_12px_24px_-12px_rgba(0,0,0,0.8)]">
                <img
                  src={Emon}
                  alt="Mahmudul Hasan Emon — Web & MERN Stack Developer"
                  fetchPriority="high"
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-cover object-[50%_75%] select-none pointer-events-none"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5">
                  <h3 className="m-0 text-[20px] sm:text-[22px] font-bold leading-tight tracking-[-0.02em] text-white drop-shadow">
                    Mahmudul Hasan Emon
                  </h3>
                  <p className="mb-0 mt-0.5 text-[12px] text-emerald-300/90 font-medium">
                    MERN Stack Developer &amp; Software Engineer
                  </p>
                </div>
              </div>

              {/* Bottom Metallic ID & Contact Strip */}
              <div className="mt-3.5 flex items-center justify-between gap-3">
                <div className="flex min-w-0 flex-col">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-white/45 font-mono">
                    Sylhet · MU CSE 58
                  </span>
                  <span className="overflow-hidden text-ellipsis whitespace-nowrap font-mono text-[13px] tracking-wide text-white/90">
                    @emon35410
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleContactClick}
                  title="Jump to Contact"
                  className="relative flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-white/[0.08] hover:bg-emerald-500/20 border border-white/15 hover:border-emerald-400/50 text-emerald-300 transition-all cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                >
                  <Fingerprint className="h-5 w-5" strokeWidth={1.7} />
                </button>
              </div>
            </ReflectiveCard>
          </div>
        </motion.div>

      </div>
    </div>
  )
}

export default Hero;
