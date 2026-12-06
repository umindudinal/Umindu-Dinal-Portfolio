import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaReact,
  FaJava,
  FaPython,
  FaJs,
  FaGitAlt,
  FaBrain,
  FaMicrochip,
  FaPhp,
  FaHtml5,
  FaNodeJs,
  FaDatabase,
  FaServer,
  FaCss3,
  FaDesktop,
  FaWindows,
  FaFileCode,
  FaPlug
} from 'react-icons/fa'
import {
  SiSpringboot,
  SiTailwindcss,
  SiMysql,
  SiDotnet,
  SiFlutter,
  SiDart,
  SiTensorflow,
  SiOpencv,
  SiVite,
  SiFirebase,
  SiStreamlit,
  SiFramer,
  SiSupabase,
  SiPostgresql,
  SiSqlite,
  SiLeaflet,
  SiPostman,
  SiJsonwebtokens,
  SiHibernate,
  SiApachemaven,
  SiReactrouter
} from 'react-icons/si'

const techStack = [
  // Languages (8)
  { name: 'Java 21', category: 'Languages', icon: FaJava, color: 'text-amber-400', level: 'Core Lang' },
  { name: 'Python', category: 'Languages', icon: FaPython, color: 'text-blue-400', level: 'Core Lang' },
  { name: 'C#', category: 'Languages', icon: SiDotnet, color: 'text-purple-400', level: 'Core Lang' },
  { name: 'JavaScript', category: 'Languages', icon: FaJs, color: 'text-yellow-400', level: 'Core Lang' },
  { name: 'Dart', category: 'Languages', icon: SiDart, color: 'text-sky-400', level: 'Core Lang' },
  { name: 'Embedded C', category: 'Languages', icon: FaMicrochip, color: 'text-rose-400', level: 'Microcontroller' },
  { name: 'PHP', category: 'Languages', icon: FaPhp, color: 'text-indigo-400', level: 'Web Lang' },
  { name: 'SQL', category: 'Languages', icon: FaDatabase, color: 'text-cyan-400', level: 'Query Lang' },

  // Frontend & Mobile (8)
  { name: 'React 19', category: 'Frontend', icon: FaReact, color: 'text-cyan-400', level: 'Web UI' },
  { name: 'Flutter', category: 'Frontend', icon: SiFlutter, color: 'text-sky-400', level: 'Mobile UI' },
  { name: 'Tailwind CSS 4', category: 'Frontend', icon: SiTailwindcss, color: 'text-sky-400', level: 'Styling' },
  { name: 'React Router 7', category: 'Frontend', icon: SiReactrouter, color: 'text-rose-400', level: 'Navigation' },
  { name: 'Vite 7', category: 'Frontend', icon: SiVite, color: 'text-purple-400', level: 'Build Tool' },
  { name: 'Framer Motion', category: 'Frontend', icon: SiFramer, color: 'text-pink-400', level: 'Animations' },
  { name: 'HTML5', category: 'Frontend', icon: FaHtml5, color: 'text-orange-400', level: 'Markup' },
  { name: 'CSS3', category: 'Frontend', icon: FaCss3, color: 'text-blue-400', level: 'Styling' },

  // Desktop & GUI (4)
  { name: 'Java Swing', category: 'Desktop', icon: FaDesktop, color: 'text-amber-500', level: 'Desktop GUI' },
  { name: 'Windows Forms', category: 'Desktop', icon: FaWindows, color: 'text-blue-400', level: 'Desktop GUI' },
  { name: '.NET Framework', category: 'Desktop', icon: SiDotnet, color: 'text-purple-400', level: 'Desktop Apps' },
  { name: 'CustomTkinter', category: 'Desktop', icon: FaPython, color: 'text-emerald-400', level: 'Python GUI' },

  // Backend & Architecture (7)
  { name: 'Spring Boot 3', category: 'Backend', icon: SiSpringboot, color: 'text-emerald-400', level: 'Backend API' },
  { name: 'Node.js & Express', category: 'Backend', icon: FaNodeJs, color: 'text-emerald-500', level: 'REST API' },
  { name: 'RESTful APIs', category: 'Backend', icon: FaServer, color: 'text-indigo-300', level: 'Architecture' },
  { name: 'Hibernate & JPA', category: 'Backend', icon: SiHibernate, color: 'text-amber-300', level: 'ORM Persistence' },
  { name: 'JDBC & ADO.NET', category: 'Backend', icon: FaPlug, color: 'text-teal-400', level: 'DB Connectivity' },
  { name: 'JWT Auth', category: 'Backend', icon: SiJsonwebtokens, color: 'text-pink-400', level: 'Security' },
  { name: 'Firebase FCM', category: 'Backend', icon: SiFirebase, color: 'text-amber-500', level: 'Push / Cloud' },

  // Databases & Storage (6)
  { name: 'MySQL 8.0+', category: 'Databases', icon: SiMysql, color: 'text-sky-500', level: 'RDBMS' },
  { name: 'PostgreSQL', category: 'Databases', icon: SiPostgresql, color: 'text-sky-400', level: 'RDBMS' },
  { name: 'Supabase', category: 'Databases', icon: SiSupabase, color: 'text-emerald-400', level: 'Cloud DB' },
  { name: 'MS SQL Server', category: 'Databases', icon: FaDatabase, color: 'text-red-400', level: 'RDBMS' },
  { name: 'SQLite', category: 'Databases', icon: SiSqlite, color: 'text-blue-300', level: 'Embedded DB' },
  { name: 'File Persistence', category: 'Databases', icon: FaFileCode, color: 'text-purple', level: 'File Storage' },

  // AI, Tools & Embedded (9)
  { name: 'YOLOv8', category: 'Tools & ML', icon: FaBrain, color: 'text-purple', level: 'Vision ML' },
  { name: 'TensorFlow / Keras', category: 'Tools & ML', icon: SiTensorflow, color: 'text-orange-500', level: 'Deep Learning' },
  { name: 'Leaflet & GIS', category: 'Tools & ML', icon: SiLeaflet, color: 'text-emerald-400', level: 'GIS Mapping' },
  { name: 'Apache Maven', category: 'Tools & ML', icon: SiApachemaven, color: 'text-rose-400', level: 'Build Tool' },
  { name: 'Streamlit', category: 'Tools & ML', icon: SiStreamlit, color: 'text-rose-500', level: 'AI Web Apps' },
  { name: 'Postman', category: 'Tools & ML', icon: SiPostman, color: 'text-orange-400', level: 'API Testing' },
  { name: 'Git & GitHub', category: 'Tools & ML', icon: FaGitAlt, color: 'text-orange-500', level: 'Version Control' },
  { name: 'OpenCV & EasyOCR', category: 'Tools & ML', icon: SiOpencv, color: 'text-red-400', level: 'Computer Vision' },
  { name: 'ATmega32 & Proteus', category: 'Tools & ML', icon: FaMicrochip, color: 'text-yellow-500', level: 'Embedded IoT' },
];

const categories = [
  { id: 'Languages', label: 'Languages' },
  { id: 'Frontend', label: 'Frontend & Mobile' },
  { id: 'Desktop', label: 'Desktop & GUI' },
  { id: 'Backend', label: 'Backend & APIs' },
  { id: 'Databases', label: 'Databases' },
  { id: 'Tools & ML', label: 'AI, Tools & IoT' },
];

const gridVariants = {
  enter: (dir) => ({
    opacity: 0,
    x: dir >= 0 ? 18 : -18,
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.18,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.02,
    },
  },
  exit: (dir) => ({
    opacity: 0,
    x: dir >= 0 ? -14 : 14,
    transition: {
      duration: 0.1,
      ease: [0.4, 0, 1, 1],
    },
  }),
};

const cardVariants = {
  enter: {
    opacity: 0,
    y: 10,
    scale: 0.97,
  },
  center: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.18,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    transition: { duration: 0.08 },
  },
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('Languages');
  const [direction, setDirection] = useState(1);

  const handleCategoryChange = (nextId) => {
    if (nextId === activeCategory) return;
    const prevIdx = categories.findIndex((c) => c.id === activeCategory);
    const nextIdx = categories.findIndex((c) => c.id === nextId);
    setDirection(nextIdx >= prevIdx ? 1 : -1);
    setActiveCategory(nextId);
  };

  const filteredTech = techStack.filter((item) => item.category === activeCategory);

  return (
    <section
      id='skills'
      className='py-14 sm:py-20 lg:py-28 bg-dark-100 relative overflow-hidden'
    >
      {/* Subtle Crimson Ambient Glow */}
      <div
        aria-hidden='true'
        className='absolute top-1/2 right-0 w-96 h-96 bg-purple/6 rounded-full blur-3xl pointer-events-none'
      />

      <div className='container mx-auto px-4 sm:px-10 lg:px-20 xl:px-24 max-w-360 relative z-10'>

        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.25 }}
          className='flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-7 sm:mb-8'
        >
          <h2 className='font-display font-normal uppercase text-[1.7rem] sm:text-3xl tracking-[0.04em] text-slate-900 dark:text-white shrink-0'>
            Skills &amp; <span className='text-gradient'>Technologies</span>
          </h2>

          <div
            aria-hidden='true'
            className='hidden sm:block flex-1 h-px bg-slate-200 dark:bg-white/10'
          />

          <span className='text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-gray-400 shrink-0'>
            {techStack.length} Core Technologies
          </span>
        </motion.div>

        {/* Minimal Editorial Category Filter Tabs (Horizontal swipe on mobile) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.25 }}
          className='flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap sm:overflow-visible items-center gap-x-2 sm:gap-x-5 gap-y-2 border-b border-slate-200 dark:border-white/10 mb-8 sm:mb-12'
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type='button'
                onClick={() => handleCategoryChange(cat.id)}
                className={`relative shrink-0 whitespace-nowrap px-2.5 pb-3 pt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.15em] transition-colors duration-300 cursor-pointer ${
                  isActive
                    ? 'text-slate-900 dark:text-white'
                    : 'text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId='activeSkillGlow'
                    transition={{ type: 'spring', stiffness: 520, damping: 35 }}
                    className='absolute inset-x-0 top-0 bottom-0.5 rounded-none bg-purple/8 dark:bg-purple/10 -z-10'
                  />
                )}
                <span className='relative z-10'>{cat.label}</span>
                {isActive && (
                  <motion.span
                    layoutId='activeSkillCategory'
                    transition={{ type: 'spring', stiffness: 520, damping: 35 }}
                    className='absolute left-0 -bottom-px w-full h-0.5 bg-linear-to-r from-purple to-pink'
                  />
                )}
              </button>
            );
          })}
        </motion.div>

        {/* Sharp Editorial Technology Grid with Directional Slide & Cascade */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.1 }}
          className='min-h-52 overflow-hidden'
        >
          <AnimatePresence mode='wait' initial={false} custom={direction}>
            <motion.div
              key={activeCategory}
              custom={direction}
              variants={gridVariants}
              initial='enter'
              animate='center'
              exit='exit'
              className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 py-1'
            >
              {filteredTech.map((tech, idx) => {
                const IconComp = tech.icon;
                const formattedIndex = String(idx + 1).padStart(2, '0');
                return (
                  <motion.div
                    key={tech.name}
                    variants={cardVariants}
                    whileHover={{ y: -4 }}
                    className='rounded-none border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-dark-200/80 hover:border-purple/50 p-3.5 sm:p-5 transition-colors duration-300 flex flex-col justify-between group cursor-default relative overflow-hidden'
                  >
                    <div className='flex items-start justify-between gap-2'>
                      <div className={`text-2xl sm:text-3xl ${tech.color} group-hover:scale-110 transition-transform duration-300`}>
                        <IconComp />
                      </div>
                      <span className='font-display font-normal text-base sm:text-lg leading-none text-slate-300 dark:text-white/15 group-hover:text-purple/70 transition-colors'>
                        {formattedIndex}
                      </span>
                    </div>

                    <div className='mt-4 sm:mt-5'>
                      <h3 className='text-xs sm:text-sm font-bold uppercase tracking-[0.04em] text-slate-900 dark:text-white group-hover:text-purple transition-colors line-clamp-1'>
                        {tech.name}
                      </h3>
                      <p className='text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-gray-400 mt-1'>
                        {tech.level}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  )
}

export default Skills
