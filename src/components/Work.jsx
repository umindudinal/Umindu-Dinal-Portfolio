import React from 'react'
import { motion } from 'framer-motion'
import { workData } from '../assets/assets'
import { FaGraduationCap, FaMapMarkerAlt, FaExternalLinkAlt } from 'react-icons/fa'

const educationItems = workData.filter((item) => item.category === 'Education');

const Work = () => {
  return (
    <section
      id='education'
      className='py-14 sm:py-20 lg:py-24 bg-dark-100 relative overflow-hidden'
    >
      <div className='container mx-auto px-4 sm:px-10 lg:px-20 xl:px-24 max-w-360 relative z-10'>

        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.25 }}
          className='flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-8 sm:mb-12'
        >
          <h2 className='font-display font-normal uppercase text-[1.7rem] sm:text-3xl tracking-[0.04em] text-slate-900 dark:text-white shrink-0'>
            <span className='text-gradient'>Education</span>
          </h2>

          <div
            aria-hidden='true'
            className='hidden sm:block flex-1 h-px bg-slate-200 dark:bg-white/10'
          />

          <span className='text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-gray-400 shrink-0'>
            Academic Background
          </span>
        </motion.div>

        {/* Clean Minimal Education List */}
        <div className='divide-y divide-slate-200 dark:divide-white/10 border-y border-slate-200 dark:border-white/10'>
          {educationItems.map((item, index) => {
            const formattedIndex = String(index + 1).padStart(2, '0');
            return (
              <motion.div
                key={item.role + index}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true, amount: 0.15 }}
                className='py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start'
              >
                {/* Left Column: Index, Duration & Location */}
                <div className='lg:col-span-4 flex items-start gap-4'>
                  <span className='font-display font-normal text-4xl leading-none text-gradient shrink-0 tracking-wide'>
                    {formattedIndex}
                  </span>
                  <div className='space-y-1.5 pt-0.5'>
                    <span className='inline-block px-2.5 py-1 bg-purple/10 text-purple rounded-none text-[10px] font-bold uppercase tracking-[0.14em] border border-purple/30'>
                      {item.duration}
                    </span>
                    {item.location && (
                      <p className='text-xs text-slate-500 dark:text-gray-400 flex items-center gap-1.5 pt-1'>
                        <FaMapMarkerAlt className='text-purple text-[11px] shrink-0' />
                        <span>{item.location}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Right Column: Qualification, Institution, Brief Focus & Tags */}
                <div className='lg:col-span-8'>
                  <div className='flex items-center gap-2 text-purple text-xs font-semibold uppercase tracking-[0.14em] mb-1.5'>
                    <FaGraduationCap className='text-sm shrink-0' />
                    {item.url ? (
                      <a
                        href={item.url}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-flex items-center gap-1.5 hover:underline'
                      >
                        <span>{item.company}</span>
                        <FaExternalLinkAlt className='text-[10px]' />
                      </a>
                    ) : (
                      <span>{item.company}</span>
                    )}
                  </div>

                  <h3 className='font-display font-normal uppercase text-2xl sm:text-3xl tracking-[0.02em] text-slate-900 dark:text-white mb-3'>
                    {item.role}
                  </h3>

                  <p className='text-sm sm:text-[15px] text-slate-600 dark:text-gray-300 leading-[1.65] max-w-2xl mb-5'>
                    {item.description}
                  </p>

                  {item.skills && (
                    <div className='flex flex-wrap items-center gap-2'>
                      {item.skills.map((skillTag, idx) => (
                        <span
                          key={idx}
                          className='px-2.5 py-1 rounded-none border border-slate-300 dark:border-white/12 bg-white/60 dark:bg-white/2 text-[10px] font-semibold uppercase tracking-widest text-slate-600 dark:text-gray-300'
                        >
                          {skillTag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  )
}

export default Work
