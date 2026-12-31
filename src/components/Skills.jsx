import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { HackerText } from './HackerText'
import {
  SiHtml5, SiCss3, SiTailwindcss, SiJavascript,
  SiReact, SiNextdotjs, SiExpress, SiMongodb, SiNodedotjs,
  SiFigma, SiPostman, SiZap
} from 'react-icons/si'
import { FaGitAlt, FaGithub } from 'react-icons/fa'
import { BiLogoNetlify, BiLogoVisualStudio } from 'react-icons/bi'
import { IoLogoVercel } from 'react-icons/io5'

const FRONTEND_SKILLS = [
  { name: 'HTML5', icon: SiHtml5, color: 'text-[#E34F26]' },
  { name: 'CSS3', icon: SiCss3, color: 'text-[#1572B6]' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-[#06B6D4]' },
  { name: 'JavaScript', icon: SiJavascript, color: 'text-[#F7DF1E]' },
  { name: 'React', icon: SiReact, color: 'text-[#61DAFB]' },
  { name: 'Next.js', icon: SiNextdotjs, color: 'text-white' }
]

const BACKEND_SKILLS = [
  { name: 'Node.js', icon: SiNodedotjs, color: 'text-[#339933]' },
  { name: 'MongoDB', icon: SiMongodb, color: 'text-[#47A248]' },
  { name: 'Express.js', icon: SiExpress, color: 'text-gray-400' }
]

const TOOLS = [
  { name: 'Git', icon: FaGitAlt, color: 'text-[#F05032]' },
  { name: 'GitHub', icon: FaGithub, color: 'text-white' },
  { name: 'VS Code', icon: BiLogoVisualStudio, color: 'text-[#007ACC]' },
  { name: 'Kiro', icon: SiZap, color: 'text-[#FFD700]' },
  { name: 'Figma', icon: SiFigma, color: 'text-[#F24E1E]' },
  { name: 'Postman', icon: SiPostman, color: 'text-[#FF6C37]' },
  { name: 'Netlify', icon: BiLogoNetlify, color: 'text-[#00C7B7]' },
  { name: 'Vercel', icon: IoLogoVercel, color: 'text-white' }
]

const ALL_SKILLS = [...FRONTEND_SKILLS, ...BACKEND_SKILLS, ...TOOLS]
const MARQUEE_SKILLS = [...ALL_SKILLS, ...ALL_SKILLS]

const SkillCard = ({ skill, index, isInView }) => {
  const Icon = skill.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.45,
        delay: index * 0.04,
        ease: 'easeOut'
      }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-white/5 p-4 rounded-xl border border-white/10 hover:border-green-500/50 hover:shadow-lg hover:shadow-green-500/10 transition-all flex items-center gap-4 group"
    >
      <div className={`text-3xl ${skill.color} transition-transform group-hover:scale-110 duration-300`}>
        <Icon />
      </div>
      <span className="font-medium text-white/80 text-sm tracking-wide">{skill.name}</span>
    </motion.div>
  )
}

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <div className="py-6 md:py-8" ref={ref}>
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h3 className="text-3xl md:text-4xl font-bold italic text-white uppercase tracking-tighter">
            <HackerText text="Technical Expertise" speed={30} />
          </h3>
          <div className="w-16 h-1 bg-green-500 mx-auto mt-4 rounded-full shadow-[0_0_15px_rgba(34,197,94,0.5)]" />
        </motion.div>

        {/* Frontend Grid */}
        <div className="mb-10">
          <h4 className="text-sm font-semibold mb-6 text-white/40 uppercase tracking-[0.2em] border-l-2 border-green-500 pl-4">
            Frontend
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {FRONTEND_SKILLS.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} isInView={isInView} />
            ))}
          </div>
        </div>

        {/* Backend Grid */}
        <div className="mb-14">
          <h4 className="text-sm font-semibold mb-6 text-white/40 uppercase tracking-[0.2em] border-l-2 border-green-500 pl-4">
            Backend &amp; DB
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {BACKEND_SKILLS.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} isInView={isInView} />
            ))}
          </div>
        </div>

        {/* Infinite Marquee */}
        <div className="relative py-10 border-y border-white/5 bg-white/[0.005] overflow-hidden mb-14">
          <div className="flex">
            <motion.div
              animate={isInView ? { x: ['0%', '-50%'] } : undefined}
              transition={{ ease: 'linear', duration: 25, repeat: Infinity }}
              className="flex whitespace-nowrap gap-20 items-center will-change-transform"
            >
              {MARQUEE_SKILLS.map((skill, index) => (
                <div key={`${skill.name}-${index}`} className="flex items-center gap-4 opacity-40 hover:opacity-100 transition-opacity">
                  <skill.icon className={`text-4xl ${skill.color}`} />
                  <span className="text-white text-xs font-bold tracking-widest uppercase italic">{skill.name}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Tools Section */}
        <div className="text-center">
          <h4 className="text-[10px] font-bold mb-10 text-white/30 tracking-[0.4em] uppercase">Tools &amp; Environment</h4>
          <div className="flex flex-wrap justify-center gap-8">
            {TOOLS.map((tool, index) => {
              const ToolIcon = tool.icon
              return (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: index * 0.04 + 0.3 }}
                  className="group flex flex-col items-center gap-2"
                >
                  <ToolIcon className={`text-3xl ${tool.color} opacity-50 group-hover:opacity-100 transition-all`} />
                  <span className="text-[9px] text-white/20 group-hover:text-white/60 tracking-widest uppercase">{tool.name}</span>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Skills
