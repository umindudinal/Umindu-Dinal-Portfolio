import React from 'react'
import { motion } from 'framer-motion'
import { workData } from '../assets/assets'
import { FaGraduationCap, FaMapMarkerAlt, FaExternalLinkAlt } from 'react-icons/fa'

const educationItems = workData.filter((item) => item.category === 'Education');

const Work = () => {
  return (
    <section
      id='education'
      className='py-14 sm:py-20 lg:py-28 bg-dark-100 relative overflow-hidden'
    >
      {/* Subtle Crimson Ambient Glow */}
      <div
        aria-hidden='true'
        className='absolute top-1/2 left-0 w-96 h-96 bg-purple/6 rounded-full blur-3xl pointer-events-none'
      />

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

        {/* Side-by-Side 2-Column Editorial Education Cards */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch'>
          {educationItems.map((item, index) => {
            const formattedIndex = String(index + 1).padStart(2, '0');
            const isOngoing = item.duration.toLowerCase().includes('present');

            return (
              <motion.article
                key={item.role + index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true, amount: 0.12 }}
                className='flex flex-col rounded-none border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-dark-200/80 hover:border-purple/50 transition-colors duration-300 group relative overflow-hidden h-full'
              >
                {/* Crimson Top Accent Bar */}
                <div
                  aria-hidden='true'
                  className='h-0.75 w-full bg-linear-to-r from-purple to-pink shrink-0'
                />

                <div className='p-6 sm:p-8 flex flex-col flex-1'>
                  {/* Top Row: Index + Duration + Status Badge */}
                  <div className='flex flex-wrap items-center justify-between gap-3 pb-5 mb-5 border-b border-slate-200 dark:border-white/10'>
                    <div className='flex items-center gap-3.5'>
                      <span className='font-display font-normal text-4xl leading-none text-gradient tracking-wide'>
                        {formattedIndex}
                      </span>
                      <span className='px-2.5 py-1 rounded-none bg-purple/10 text-purple border border-purple/30 text-[10px] font-bold uppercase tracking-[0.14em]'>
                        {item.duration}
                      </span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-none border text-[10px] font-bold uppercase tracking-[0.14em] ${
                        isOngoing
                          ? 'border-purple/40 bg-purple/10 text-purple'
                          : 'border-emerald-500/35 bg-emerald-500/10 text-emerald-500 dark:text-emerald-400'
                      }`}
                    >
                      {isOngoing && (
                        <span className='w-1.5 h-1.5 bg-purple animate-pulse inline-block' />
                      )}
                      <span>{isOngoing ? 'In Progress' : 'Completed'}</span>
                    </span>
                  </div>

                  {/* Institution & Location */}
                  <div className='space-y-1.5 mb-3'>
                    <div className='flex items-start gap-2 text-purple text-xs font-bold uppercase tracking-[0.12em] leading-snug'>
                      <FaGraduationCap className='text-sm shrink-0 mt-0.5' />
                      <span>{item.company}</span>
                    </div>
                    {item.location && (
                      <p className='text-xs text-slate-500 dark:text-gray-400 flex items-center gap-1.5'>
                        <FaMapMarkerAlt className='text-purple/80 text-[11px] shrink-0' />
                        <span>{item.location}</span>
                      </p>
                    )}
                  </div>

                  {/* Qualification Title */}
                  <h3 className='font-display font-normal uppercase text-2xl sm:text-[1.7rem] leading-[1.1] tracking-[0.02em] text-slate-900 dark:text-white group-hover:text-purple transition-colors mb-4'>
                    {item.role}
                  </h3>

                  {/* Description */}
                  <p className='text-sm text-slate-600 dark:text-gray-300 leading-[1.7] mb-6'>
                    {item.description}
                  </p>

                  {/* Bottom Tags & Official Portal Link */}
                  <div className='mt-auto pt-5 border-t border-slate-200 dark:border-white/10 space-y-5'>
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

                    {item.url && (
                      <div>
                        <a
                          href={item.url}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-slate-800 dark:text-white hover:text-purple dark:hover:text-purple transition-colors group/link'
                        >
                          <span>Official Program Portal</span>
                          <FaExternalLinkAlt className='text-[10px] text-purple group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform' />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  )
}

export default Work
