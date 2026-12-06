import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects, projectCategories } from '../assets/assets'
import ProjectCard from './ProjectCard'
import { FaArrowRight } from 'react-icons/fa'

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
      staggerChildren: 0.03,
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
    y: 12,
    scale: 0.97,
  },
  center: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    transition: { duration: 0.08 },
  },
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState(
    projectCategories[0]?.id || 'Mobile Application'
  );
  const [direction, setDirection] = useState(1);

  const handleCategoryChange = (nextId) => {
    if (nextId === activeCategory) return;
    const prevIdx = projectCategories.findIndex((c) => c.id === activeCategory);
    const nextIdx = projectCategories.findIndex((c) => c.id === nextId);
    setDirection(nextIdx >= prevIdx ? 1 : -1);
    setActiveCategory(nextId);
  };

  const filteredProjects = projects.filter((project) => {
    if (Array.isArray(project.category)) {
      return project.category.includes(activeCategory);
    }
    return project.category === activeCategory;
  });

  return (
    <section
      id='projects'
      className='py-14 sm:py-20 lg:py-28 bg-dark-200 relative overflow-hidden'
    >
      <div className='container mx-auto px-4 sm:px-10 lg:px-20 xl:px-24 max-w-360 relative z-10'>

        {/* Editorial Section Header with Hairline & GitHub Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.25 }}
          className='flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-7 sm:mb-8'
        >
          <h2 className='font-display font-normal uppercase text-[1.7rem] sm:text-3xl tracking-[0.04em] text-slate-900 dark:text-white shrink-0'>
            Featured <span className='text-gradient'>Projects</span>
          </h2>

          <div
            aria-hidden='true'
            className='hidden sm:block flex-1 h-px bg-slate-200 dark:bg-white/10'
          />

          <a
            href='https://github.com/umindudinal?tab=repositories'
            target='_blank'
            rel='noopener noreferrer'
            className='text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600 dark:text-gray-300 hover:text-purple dark:hover:text-purple transition-colors inline-flex items-center gap-2 shrink-0 group'
          >
            <span>View All on GitHub</span>
            <FaArrowRight className='text-[10px] group-hover:translate-x-1 transition-transform' />
          </a>
        </motion.div>

        {/* Minimal Editorial Category Filter Tabs (Horizontal swipe on mobile) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.25 }}
          className='flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap sm:overflow-visible items-center gap-x-2 sm:gap-x-5 gap-y-2 border-b border-slate-200 dark:border-white/10 mb-8 sm:mb-12'
        >
          {projectCategories.map((cat) => {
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
                    layoutId='activeProjectGlow'
                    transition={{ type: 'spring', stiffness: 520, damping: 35 }}
                    className='absolute inset-x-0 top-0 bottom-0.5 rounded-t-xs bg-purple/8 dark:bg-purple/10 -z-10'
                  />
                )}
                <span className='relative z-10'>{cat.label}</span>
                {isActive && (
                  <motion.span
                    layoutId='activeProjectCategory'
                    transition={{ type: 'spring', stiffness: 520, damping: 35 }}
                    className='absolute left-0 -bottom-px w-full h-0.5 bg-linear-to-r from-purple to-pink'
                  />
                )}
              </button>
            );
          })}
        </motion.div>

        {/* 3-Column Editorial Projects Grid with Directional Slide & Cascade */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.08 }}
          className='overflow-hidden'
        >
          <AnimatePresence mode='wait' initial={false} custom={direction}>
            <motion.div
              key={activeCategory}
              custom={direction}
              variants={gridVariants}
              initial='enter'
              animate='center'
              exit='exit'
              className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 items-stretch py-1'
            >
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  variants={cardVariants}
                  className='h-full flex flex-col will-change-transform'
                >
                  <ProjectCard {...project} index={idx} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  )
}

export default Projects
