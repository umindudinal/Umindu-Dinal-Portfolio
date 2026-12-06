import React from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { projects } from '../assets/assets'
import {
  FaArrowLeft,
  FaArrowRight,
  FaExternalLinkAlt,
  FaGithub,
  FaCheck
} from 'react-icons/fa'

const ProjectDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const projectIndex = projects.findIndex(
    (p) => p.id === id || p.title.toLowerCase().replace(/\s+/g, '-') === id
  )
  const project = projects[projectIndex]

  const handleBackToProjects = () => {
    navigate('/')
    setTimeout(() => {
      const el = document.getElementById('projects')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }, 100)
  }

  if (!project) {
    return (
      <div className='min-h-screen bg-dark-100 flex flex-col items-center justify-center px-6 text-center pt-24'>
        <h2 className='font-display font-normal uppercase text-4xl tracking-[0.04em] text-slate-900 dark:text-white mb-3'>
          Project Not Found
        </h2>
        <p className='text-slate-600 dark:text-gray-400 text-sm sm:text-base mb-8 max-w-md'>
          The project you are looking for does not exist or has been moved.
        </p>
        <Link
          to='/'
          className='inline-flex items-center gap-2.5 px-6 py-3.5 bg-linear-to-r from-purple to-pink text-white text-xs font-bold uppercase tracking-[0.15em] rounded-xs hover:brightness-110 transition'
        >
          <FaArrowLeft className='text-[11px]' /> Back to Home
        </Link>
      </div>
    )
  }

  const prevIdx = (projectIndex - 1 + projects.length) % projects.length
  const nextIdx = (projectIndex + 1) % projects.length
  const prevProject = projects[prevIdx]
  const nextProject = projects[nextIdx]

  const formattedIndex = String(projectIndex + 1).padStart(2, '0')
  const totalProjects = String(projects.length).padStart(2, '0')
  const prevFormatted = String(prevIdx + 1).padStart(2, '0')
  const nextFormatted = String(nextIdx + 1).padStart(2, '0')

  const categoryLabel =
    project.displayCategory ||
    (Array.isArray(project.category) ? project.category.join(' · ') : project.category)

  return (
    <motion.div
      key={project.id}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className='min-h-screen bg-dark-100 pt-24 sm:pt-28 pb-20 relative overflow-hidden'
    >
      {/* Subtle Crimson Ambient Spotlight */}
      <div
        aria-hidden='true'
        className='hero-spotlight absolute inset-x-0 top-0 h-135 pointer-events-none opacity-80'
      />

      <div className='container mx-auto px-4 sm:px-10 lg:px-20 xl:px-24 max-w-360 relative z-10'>

        {/* Top Breadcrumb & Counter Bar */}
        <div className='flex flex-wrap justify-between items-center gap-4 pb-5 sm:pb-6 mb-7 sm:mb-10 border-b border-slate-200 dark:border-white/10'>
          <button
            type='button'
            onClick={handleBackToProjects}
            className='inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-600 dark:text-gray-300 hover:text-purple dark:hover:text-purple transition-colors group cursor-pointer'
          >
            <FaArrowLeft className='text-[10px] group-hover:-translate-x-1 transition-transform duration-200' />
            <span>Back to Projects</span>
          </button>

          <span className='font-display font-normal text-lg tracking-[0.06em] text-slate-400 dark:text-gray-500'>
            PROJECT <span className='text-gradient'>{formattedIndex}</span> / {totalProjects}
          </span>
        </div>

        {/* Split Hero Showcase */}
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-14 lg:pb-20'>

          {/* Left: Title, Summary, Metadata Strip & CTAs */}
          <div className='lg:col-span-6 relative'>
            {/* Eyebrow Index + Category */}
            <div className='flex items-center gap-3 mb-3'>
              <span className='font-display font-normal text-2xl leading-none text-gradient tracking-wide'>
                {formattedIndex}
              </span>
              {categoryLabel && (
                <>
                  <span className='w-6 h-px bg-purple/50' aria-hidden='true' />
                  <span className='text-[11px] font-bold uppercase tracking-[0.16em] text-purple'>
                    {categoryLabel}
                  </span>
                </>
              )}
            </div>

            <h1 className='font-display font-normal uppercase text-3xl sm:text-5xl xl:text-[3.6rem] leading-[0.98] tracking-[0.02em] text-slate-900 dark:text-white mb-4 sm:mb-5'>
              {project.title}
            </h1>

            <p className='text-sm sm:text-base text-slate-600 dark:text-gray-300 leading-[1.7] max-w-xl mb-8'>
              {project.description}
            </p>

            {/* Inline 3-Column Metadata Strip */}
            <div className='grid grid-cols-2 sm:grid-cols-3 gap-5 py-5 border-y border-slate-200 dark:border-white/10 mb-8'>
              {project.role && (
                <div>
                  <p className='text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-500 dark:text-gray-400'>
                    Role
                  </p>
                  <p className='text-xs sm:text-sm font-semibold text-slate-900 dark:text-white mt-1'>
                    {project.role}
                  </p>
                </div>
              )}

              {project.duration && (
                <div>
                  <p className='text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-500 dark:text-gray-400'>
                    Year
                  </p>
                  <p className='text-xs sm:text-sm font-semibold text-slate-900 dark:text-white mt-1'>
                    {project.duration}
                  </p>
                </div>
              )}

              {categoryLabel && (
                <div className='col-span-2 sm:col-span-1'>
                  <p className='text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-500 dark:text-gray-400'>
                    Domain
                  </p>
                  <p className='text-xs sm:text-sm font-semibold text-slate-900 dark:text-white mt-1'>
                    {categoryLabel}
                  </p>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            {(project.demo || project.code) && (
              <div className='flex flex-wrap items-center gap-3'>
                {project.demo && (
                  <a
                    href={project.demo}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='px-6 py-3.5 bg-linear-to-r from-purple to-pink rounded-xs font-bold text-[11px] sm:text-xs tracking-[0.15em] uppercase text-white shadow-lg shadow-purple/25 hover:brightness-110 transition inline-flex items-center gap-2.5'
                  >
                    <span>Live Demo</span>
                    <FaExternalLinkAlt className='text-[11px]' />
                  </a>
                )}

                {project.code && (
                  <a
                    href={project.code}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='px-6 py-3.5 rounded-xs border border-slate-300 dark:border-white/25 hover:border-purple dark:hover:border-purple bg-white/60 dark:bg-dark-200/60 backdrop-blur-sm font-bold text-[11px] sm:text-xs tracking-[0.15em] uppercase text-slate-900 dark:text-white hover:text-purple dark:hover:text-purple transition inline-flex items-center gap-2.5'
                  >
                    <FaGithub className='text-sm' />
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Right: Framed Showcase Screenshot */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className='lg:col-span-6 order-first lg:order-0'
          >
            <div className='relative rounded-sm overflow-hidden border border-slate-200 dark:border-white/12 bg-dark-200 shadow-2xl shadow-black/30'>
              <img
                src={project.image}
                alt={project.title}
                className='w-full h-auto object-cover'
              />
            </div>
          </motion.div>

        </div>

        {/* Box-Free Editorial Case Study Sections */}
        <div className='divide-y divide-slate-200 dark:divide-white/10 border-t border-slate-200 dark:border-white/10'>

          {/* 01: Overview & Engineering Summary */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.15 }}
            className='py-12 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start'
          >
            <div className='lg:col-span-4 flex items-baseline gap-3.5'>
              <span className='font-display font-normal text-3xl leading-none text-gradient tracking-wide'>
                01
              </span>
              <h2 className='font-display font-normal uppercase text-2xl sm:text-[1.75rem] tracking-[0.04em] text-slate-900 dark:text-white'>
                Overview
              </h2>
            </div>

            <div className='lg:col-span-8 space-y-6'>
              <p className='text-slate-600 dark:text-gray-300 leading-[1.8] text-sm sm:text-base whitespace-pre-line'>
                {project.longDescription || project.description}
              </p>

              {project.highlights && (
                <div className='border-l-2 border-purple pl-5 py-1'>
                  <p className='text-[10px] font-bold uppercase tracking-[0.16em] text-purple mb-1.5'>
                    Engineering Takeaway
                  </p>
                  <p className='text-slate-700 dark:text-gray-200 text-sm sm:text-base leading-[1.7] italic'>
                    {project.highlights}
                  </p>
                </div>
              )}
            </div>
          </motion.section>

          {/* 02: Key Features */}
          {project.features && project.features.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, amount: 0.1 }}
              className='py-12 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start'
            >
              <div className='lg:col-span-4'>
                <div className='flex items-baseline gap-3.5'>
                  <span className='font-display font-normal text-3xl leading-none text-gradient tracking-wide'>
                    02
                  </span>
                  <h2 className='font-display font-normal uppercase text-2xl sm:text-[1.75rem] tracking-[0.04em] text-slate-900 dark:text-white'>
                    Key Features
                  </h2>
                </div>
                <p className='text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-gray-400 mt-2'>
                  {project.features.length} Core Capabilities
                </p>
              </div>

              <div className='lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5'>
                {project.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className='flex items-start gap-3 py-2 border-b border-slate-200/70 dark:border-white/6'
                  >
                    <FaCheck className='text-purple text-[11px] mt-1.5 shrink-0' />
                    <span className='text-slate-700 dark:text-gray-200 text-xs sm:text-sm leading-relaxed'>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {/* 03: Technologies Used */}
          {project.tech && project.tech.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, amount: 0.15 }}
              className='py-12 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start'
            >
              <div className='lg:col-span-4 flex items-baseline gap-3.5'>
                <span className='font-display font-normal text-3xl leading-none text-gradient tracking-wide'>
                  03
                </span>
                <h2 className='font-display font-normal uppercase text-2xl sm:text-[1.75rem] tracking-[0.04em] text-slate-900 dark:text-white'>
                  Tech Stack
                </h2>
              </div>

              <div className='lg:col-span-8 flex flex-wrap gap-2.5'>
                {project.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className='px-3.5 py-1.5 rounded-xs border border-slate-300 dark:border-white/15 bg-white/60 dark:bg-white/2 text-[11px] font-semibold uppercase tracking-[0.11em] text-slate-700 dark:text-gray-200'
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.section>
          )}

        </div>

        {/* Minimal Prev / Next Project Footer Navigation */}
        <div className='pt-8 sm:pt-10 border-t border-slate-200 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6'>
          <Link
            to={`/project/${prevProject.id}`}
            className='group flex items-center gap-4 p-4 sm:p-0 sm:py-3 rounded-sm sm:rounded-none border border-slate-200 dark:border-white/10 sm:border-0'
          >
            <FaArrowLeft className='text-slate-400 group-hover:text-purple group-hover:-translate-x-1 transition-all shrink-0' />
            <div className='min-w-0'>
              <p className='text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-gray-400'>
                Previous · {prevFormatted}
              </p>
              <p className='font-display font-normal uppercase text-lg sm:text-xl tracking-[0.03em] text-slate-900 dark:text-white group-hover:text-purple transition-colors line-clamp-1 mt-0.5'>
                {prevProject.title}
              </p>
            </div>
          </Link>

          <Link
            to={`/project/${nextProject.id}`}
            className='group flex items-center justify-end gap-4 p-4 sm:p-0 sm:py-3 rounded-sm sm:rounded-none border border-slate-200 dark:border-white/10 sm:border-0 text-right'
          >
            <div className='min-w-0'>
              <p className='text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-gray-400'>
                Next · {nextFormatted}
              </p>
              <p className='font-display font-normal uppercase text-lg sm:text-xl tracking-[0.03em] text-slate-900 dark:text-white group-hover:text-purple transition-colors line-clamp-1 mt-0.5'>
                {nextProject.title}
              </p>
            </div>
            <FaArrowRight className='text-slate-400 group-hover:text-purple group-hover:translate-x-1 transition-all shrink-0' />
          </Link>
        </div>

      </div>
    </motion.div>
  )
}

export default ProjectDetails
