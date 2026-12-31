import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useState } from "react";
import { ExternalLink, Github, ImageOff, FolderOpen } from "lucide-react";
import EmptyState from "./EmptyState";

// Self-hosted, compressed screenshots (previously loaded from a slow third-party host)
import redAvengersImg from "../assets/projects/red-avengers.webp";
import redAvengersMobileImg from "../assets/projects/red-avengers-mobile.webp";
import ben10Img from "../assets/projects/ben-10.webp";
import ben10MobileImg from "../assets/projects/ben-10-mobile.webp";
import portfolioImg from "../assets/projects/portfolio.webp";
import portfolioMobileImg from "../assets/projects/portfolio-mobile.webp";
import bloodHeroesImg from "../assets/projects/blood-heroes.webp";
import bloodHeroesMobileImg from "../assets/projects/blood-heroes-mobile.webp";
import homeNestImg from "../assets/projects/home-nest.webp";
import homeNestMobileImg from "../assets/projects/home-nest-mobile.webp";
import heroUiImg from "../assets/projects/hero-ui.webp";
import heroUiMobileImg from "../assets/projects/hero-ui-mobile.webp";
import mockflowImg from "../assets/projects/mockflow.webp";
import mockflowMobileImg from "../assets/projects/mockflow-mobile.webp";
import vortixImg from "../assets/projects/vortix.webp";
import vortixMobileImg from "../assets/projects/vortix-mobile.webp";
import { SpotlightCard } from "./SpotlightCard";
import { HackerText } from "./HackerText";
import { GithubConsistency } from "./GithubConsistency";

// Image with skeleton while loading and a graceful fallback if it fails
const ProjectImage = ({ src, mobileSrc, alt }) => {
  const [status, setStatus] = useState("loading");

  if (status === "error" || !src) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 to-[#0a101e] text-slate-500">
        <ImageOff size={28} strokeWidth={1.5} />
        <span className="text-xs">Preview unavailable</span>
      </div>
    );
  }

  return (
    <>
      {status === "loading" && <div className="absolute inset-0 bg-white/5 animate-pulse" />}
      <picture className="w-full h-full block">
        {mobileSrc && (
          <source
            media="(max-width: 640px)"
            srcSet={mobileSrc}
            type="image/webp"
          />
        )}
        <img
          src={src}
          alt={alt}
          width={1000}
          height={560}
          loading="lazy"
          decoding="async"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={`w-full h-full object-cover object-top transition-all duration-700 group-hover:scale-105 ${
            status === "loaded" ? "opacity-100" : "opacity-0"
          }`}
        />
      </picture>
    </>
  );
};

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const projects = [
    {
      title: "Red Avengers",
      category: "Full-Stack MERN",
      description:
        "A Smart AI-Integrated Blood Donation and Management System. Features an AI Eligibility Bot (Red Bot), real-time emergency alerts via Socket.io, and secure financial donations for blood camps.",
      image: redAvengersImg,

      mobileImage: redAvengersMobileImg,
      technologies: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Socket.io",
        "Groq AI",
        "Firebase",
      ],
      liveUrl: "https://red-avengers.vercel.app",
      githubUrl: "https://github.com/emon35410/red-avengers",
    },
    {
      title: "Ben 10 Universe",
      category: "Next.js & TypeScript",
      description:
        "A canon fan encyclopedia and Omnitrix research archive covering Ben 10, Alien Force, and Ultimate Alien. Features interactive alien transmutation dossiers, power stats, side-by-side comparison, and verified lore citations.",
      image: ben10Img,

      mobileImage: ben10MobileImg,
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "Lucide React",
      ],
      liveUrl: "https://ben-10-ten.vercel.app/",
      githubUrl: "https://github.com/emon35410/Ben-10",
    },
    {
      title: "Personal Portfolio",
      category: "Frontend Excellence",
      description:
        "A high-performance personal brand space engineered for seamless user experience. It features Lenis smooth scrolling, intricate Framer Motion animations, and a fully responsive design. Integrated with Formspree for robust lead generation and optimized with Tailwind CSS for industry-leading load speeds.",
      image: portfolioImg,

      mobileImage: portfolioMobileImg,
      technologies: [
        "React",
        "Tailwind CSS",
        "Framer Motion",
        "Lenis Scroll",
        "Formspree",
        "Lucide React",
      ],
      liveUrl: "https://portfolio-emon-10.netlify.app/",
      githubUrl: "https://github.com/emon35410/Portfolio-Emon",
    },
    {
      title: "Blood Heroes",
      category: "MERN Stack",
      description:
        "Connects blood donors and recipients with real-time requests. Features a complex dashboard for management with user role-based access control.",
      image: bloodHeroesImg,

      mobileImage: bloodHeroesMobileImg,
      technologies: ["React", "Node.js", "Express", "MongoDB"],
      liveUrl: "https://bloodherosemon.netlify.app/",
      githubUrl: "https://github.com/emon35410/BloodHeros-Client",
    },
    {
      title: "Home Nest",
      category: "Real Estate",
      description:
        "A premium property listing platform with secure authentication, property management for agents, and advanced search filters.",
      image: homeNestImg,

      mobileImage: homeNestMobileImg,
      technologies: ["React", "Node.js", "Firebase", "Tailwind"],
      liveUrl: "https://home-nest-mhe.netlify.app/",
      githubUrl: "https://github.com/emon35410/HomeNest-Client",
    },
    {
      title: "Hero UI",
      category: "Creative Design",
      description:
        "A sleek, tool-based web app focused on providing users with a smooth, dark-themed responsive interface and AOS animations.",
      image: heroUiImg,

      mobileImage: heroUiMobileImg,
      technologies: ["JavaScript", "Tailwind", "AOS"],
      liveUrl: "https://luminous-tanuki-c653df.netlify.app/",
      githubUrl: "https://github.com/emon35410/Assignment-8",
    },
    {
      title: "MockFlow API",
      category: "SaaS Product",
      description:
        "A developer-centric SaaS platform that allows users to instantly generate mock API endpoints from custom JSON data for rapid prototyping and testing.",
      image: mockflowImg,

      mobileImage: mockflowMobileImg, 
      technologies: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Tailwind CSS",
        "REST API",
      ],
      liveUrl: "https://emon-api-mocker-mvp.vercel.app/",
      githubUrl: "https://github.com/emon35410/Emon-API-Mocker-MVP", 
    },
    {
      title: "Vortix Lang",
      category: "Compiler Construction",
      description: "A custom programming language and interpreter built for Compiler Construction, featuring lexing, parsing, and execution capabilities with structured syntax. It also includes a fully functional web-based live editor.",
      image: vortixImg,

      mobileImage: vortixMobileImg, 
      technologies: [
        "C",
        "Flex",
        "Bison",
        "Python (Flask)",
        "Docker"
      ],
      liveUrl: "https://vortix-lang.onrender.com/",
      githubUrl: "https://github.com/emon35410/vortix-lang",
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <div className="py-6 md:py-8 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-4 italic tracking-tight">
            <HackerText text="Featured" speed={30} />{" "}
            <span className="text-green-500 underline decoration-2 underline-offset-8">
              <HackerText text="Work" speed={35} />
            </span>
          </h3>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
            A selection of my recent full-stack, compiler, and frontend developments,
            focusing on clean code and user experience.
          </p>
        </motion.div>

        {/* Project Grid with Spotlight & 3D Tilt */}
        {projects.length === 0 ? (
          <EmptyState
            icon={FolderOpen}
            title="No projects to display"
            message="Check back soon for new case studies and open-source releases."
          />
        ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 lg:gap-10"
        >
          {projects.map((project, index) => (
            <motion.div key={index} variants={cardVariants} className="h-full">
              <SpotlightCard
                enableTilt={true}
                spotlightColor="rgba(34, 197, 94, 0.18)"
                className="group h-full flex flex-col hover:border-green-500/40"
              >
                {/* Image Section */}
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <ProjectImage src={project.image} mobileSrc={project.mobileImage} alt={`${project.title} screenshot`} />

                  {/* Overlay for Quick Links on Hover */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-20">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub Source Code`}
                      className="p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white border border-white/20 transition-all hover:scale-110"
                    >
                      <Github size={20} />
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} Live Preview`}
                      className="p-3 bg-green-500 hover:bg-green-400 rounded-full text-black transition-all hover:scale-110 shadow-lg shadow-green-500/30"
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>

                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] text-green-400 border border-white/10 font-bold uppercase tracking-[0.1em]">
                    {project.category}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 flex flex-col flex-grow bg-gradient-to-b from-transparent to-[#0a101e]/90">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-2xl font-bold text-white group-hover:text-green-400 transition-colors">
                      {project.title}
                    </h4>
                  </div>

                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-medium text-gray-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/5 transition-all group-hover:border-green-500/20 group-hover:text-green-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons: Dual layout (always visible on mobile & desktop) */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Live Demo of ${project.title}`}
                      className="flex items-center justify-center gap-2 py-3 bg-green-500 hover:bg-green-400 text-black rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md shadow-green-500/10"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={13} strokeWidth={2.5} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Source Code of ${project.title}`}
                      className="flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-green-500/30 text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300"
                    >
                      <Github size={14} />
                      <span>Code</span>
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
        )}

        {/* GitHub Consistency & Repository Activity Card */}
        <GithubConsistency />
      </div>
    </div>
  );
};

export default Projects;
