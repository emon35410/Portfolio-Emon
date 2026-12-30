import { useEffect } from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { Download, ArrowRight, Terminal as TerminalIcon } from 'lucide-react'
import Emon from '../assets/Emon.webp'
import { HackerText } from './HackerText'
import { MagneticButton } from './MagneticButton'
import ParticleText from './ParticleText'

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
    <div className="min-h-screen min-h-[100svh] flex items-center pt-28 md:pt-24 pb-12 bg-transparent overflow-hidden">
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
              <Typewriter texts={[
                "MERN Stack Developer",
                "Software Engineer",
                "Web Developer",
                "React Specialist"
              ]} />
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
            
            {/* Resume Button */}
            <MagneticButton strength={0.25}>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/MAHMUDUL_HASAN_EMON.pdf" 
                download="MAHMUDUL_HASAN_EMON.pdf" 
                className="border border-white/10 text-white px-6 py-3.5 rounded-xl text-sm font-bold hover:border-green-500/50 hover:bg-green-500/5 transition-all flex items-center gap-2"
              >
                <Download size={16} />
                Download Resume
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

        {/* Profile Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="flex justify-center md:justify-end order-1 md:order-2 relative"
        >
          <div className="relative group">
            <div className="absolute -inset-10 rounded-full bg-green-500/10 blur-[100px] pointer-events-none" />

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-64 h-80 md:w-80 md:h-[460px] bg-white/5 rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl z-10"
            >
              <img
                src={Emon}
                alt="Mahmudul Hasan Emon, MERN Stack Developer"
                width={320}
                height={460}
                decoding="async"
                className="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/80 via-transparent to-transparent" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute -bottom-4 -left-4 bg-green-500 px-5 py-2.5 rounded-2xl shadow-xl hidden lg:block z-20"
            >
              <p className="text-[10px] text-black uppercase tracking-[0.2em] font-black">Open for Work</p>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </div>
  )
}

export default Hero;
