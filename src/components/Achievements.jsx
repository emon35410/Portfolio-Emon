import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Camera,
  HeartPulse,
  Users,
  Award,
  Microscope,
  ChevronLeft,
  ChevronRight,
  Layout,
  RotateCw
} from 'lucide-react'
import { HackerText } from './HackerText'
import FlipCard from './ui/FlipCard'

// Asset imports
import researchCert from '../assets/certificates/626.webp'
import medicalCert from '../assets/certificates/medical-cert.webp'
import volunteerCert from '../assets/certificates/volunteer-cert.webp'
import photoCert from '../assets/certificates/photography-cert.webp'
import innovationCert from '../assets/certificates/149.webp'
import webDevCert from '../assets/certificates/PH-12-certificate_page-0001.webp'
import research360Cert from '../assets/certificates/Research_360_Degree.webp'

const Achievements = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(3)

  const data = [
    {
      title: "Research 360°: A Complete Guide",
      provider: "Metropolitan University (MURS)",
      icon: <Microscope className="text-cyan-400" size={20} />,
      image: research360Cert,
      desc: "Completed an intensive 5-day research workshop covering the end-to-end academic research process, from methodology selection to ethical considerations and scholarly writing."
    },
    {
      title: "A Path to Academic Excellence",
      provider: "SUST Research Society",
      icon: <Microscope className="text-amber-400" size={20} />,
      image: researchCert,
      desc: "Successfully completed an intensive research workshop covering fundamental ethics, systematic literature review, and the strategic process of academic publishing in high-impact journals."
    },
    {
      title: "Complete Web Development (Level 1)",
      provider: "Programming Hero",
      icon: <Layout className="text-violet-400" size={20} />,
      image: webDevCert,
      desc: "Specialized in modern frontend development, mastering HTML5, CSS3, and JavaScript. Built multiple responsive projects using React, focusing on component-based architecture and interactive interfaces."
    },
    {
      title: "Innovation Through Research",
      provider: "Metropolitan University (MURS)",
      icon: <Award className="text-yellow-500" size={20} />,
      image: innovationCert,
      desc: "Participated in a live online workshop focused on higher education pathways and scholarships through research innovation, conducted on 14 January 2026."
    },
    {
      title: "Stories in Frames",
      provider: "MU Photographic Society",
      icon: <Camera className="text-pink-400" size={20} />,
      image: photoCert,
      desc: "Participated in an advanced visual storytelling seminar that explored the nuances of photo journalism, composition techniques, and the art of capturing compelling narratives."
    },
    {
      title: "Volunteer of the Year",
      provider: "MU CSE Society",
      icon: <Users className="text-green-400" size={20} />,
      image: volunteerCert,
      desc: "Recognized for exceptional leadership and proactive contributions in organizing departmental events, technical seminars, and fostering a collaborative computer science community."
    },
    {
      title: "Diagnosis Coding: ICD-10-CM",
      provider: "Centers for Medicare & Medicaid Services",
      icon: <HeartPulse className="text-blue-400" size={20} />,
      image: medicalCert,
      desc: "Achieved professional certification in the ICD-10-CM coding system, focusing on precise medical data classification and international clinical documentation standards."
    }
  ]

  useEffect(() => {
    const handleResize = () => {
      setItemsPerPage(window.innerWidth < 768 ? 1 : 3)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = data.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(data.length / itemsPerPage)

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1)
    }
  }, [totalPages, currentPage])

  return (
    <section id="achievements" className="py-6 relative overflow-hidden">
      {/* Background Glow */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-20%] right-[-10%] w-[70%] h-[70%] bg-green-500/10 blur-[150px] rounded-full pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center mb-12 text-center"
        >
          <Award className="text-green-500 mb-4" size={28} />
          <h2 className="text-4xl md:text-5xl font-black text-white italic tracking-tighter">
            <HackerText text="Verified" speed={30} />{" "}
            <span className="text-green-500">
              <HackerText text="Excellence" speed={35} />
            </span>
          </h2>
          <p className="text-xs sm:text-sm font-mono text-slate-400 mt-3 flex items-center gap-1.5">
            <RotateCw size={13} className="text-emerald-400" />
            <span>Click or drag any certificate to flip for details</span>
          </p>
        </motion.div>

        {/* FlipCard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 min-h-[340px]">
          <AnimatePresence mode="popLayout">
            {currentItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="w-full flex justify-center"
              >
                <FlipCard
                  width="100%"
                  height={330}
                  radius={24}
                  axis="y"
                  flipOnClick
                  draggable
                  tilt
                  tiltMax={10}
                  glare
                  glareOpacity={0.2}
                  hoverScale={1.02}
                  perspective={1100}
                  stiffness={170}
                  damping={20}
                  background="#081021"
                  color="#f8fafc"
                  shadow
                  shadowColor="#000000"
                  shadowOpacity={0.45}
                  ariaLabel={`${item.title} certificate — click or drag to flip`}
                  front={
                    <div className="relative w-full h-full flex flex-col bg-[#081021]">
                      {/* Certificate Image */}
                      <div className="relative flex-1 min-h-0 p-3 pb-2 flex items-center justify-center bg-[#040915]">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-contain rounded-xl shadow-lg"
                        />
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-emerald-500/30 text-emerald-300 text-[10px] font-mono font-semibold">
                          <RotateCw size={10} />
                          Flip
                        </span>
                      </div>

                      {/* Compact Front Caption Bar */}
                      <div className="px-4 py-3 border-t border-white/10 bg-[#081021] flex items-center gap-2.5 shrink-0">
                        <div className="p-1.5 bg-white/5 rounded-lg border border-white/10 shrink-0">
                          {item.icon}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold text-emerald-400/80 uppercase tracking-wider truncate">
                            {item.provider}
                          </p>
                          <h3 className="text-sm font-bold text-white truncate">
                            {item.title}
                          </h3>
                        </div>
                      </div>
                    </div>
                  }
                  back={
                    <div className="relative w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-[#0a1428] via-[#070d1b] to-[#050a14]">
                      {/* Ambient Back Glow */}
                      <div className="absolute -top-10 -right-10 w-36 h-36 bg-emerald-500/15 blur-3xl rounded-full pointer-events-none" />

                      <div className="relative z-10">
                        <div className="flex items-center gap-2.5 mb-4">
                          <div className="p-2.5 bg-emerald-500/10 rounded-xl border border-emerald-500/25 shrink-0">
                            {item.icon}
                          </div>
                          <p className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest leading-snug">
                            {item.provider}
                          </p>
                        </div>

                        <h3 className="text-lg font-extrabold text-white mb-3 leading-snug">
                          {item.title}
                        </h3>

                        <p className="text-slate-300 text-xs sm:text-[13px] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>

                      <div className="relative z-10 pt-3 mt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-emerald-400/80">
                        <span>Verified Credential</span>
                        <span className="inline-flex items-center gap-1">
                          <RotateCw size={11} />
                          Flip back
                        </span>
                      </div>
                    </div>
                  }
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Pagination - Mobile Friendly Tap Areas */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 md:gap-8 mt-12 pb-4">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-4 rounded-full bg-white/5 border border-white/10 text-white disabled:opacity-20 hover:bg-green-500/20 active:scale-90 transition-all"
              aria-label="Previous Page"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2.5">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${currentPage === i + 1 ? 'w-10 bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'w-2 bg-white/20'}`}
                />
              ))}
            </div>

            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-4 rounded-full bg-white/5 border border-white/10 text-white disabled:opacity-20 hover:bg-green-500/20 active:scale-90 transition-all"
              aria-label="Next Page"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default Achievements
