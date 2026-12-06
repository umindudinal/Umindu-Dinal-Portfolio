import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaArrowUp, FaGithub, FaLinkedin } from 'react-icons/fa'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className='bg-dark-100 border-t border-slate-200 dark:border-white/10 py-10 lg:py-12 relative z-10 overflow-hidden'>
      {/* Subtle Crimson Ambient Glow */}
      <div
        aria-hidden='true'
        className='absolute bottom-0 right-1/4 w-96 h-96 bg-purple/6 rounded-full blur-3xl pointer-events-none'
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.15 }}
        className='container mx-auto px-4 sm:px-10 lg:px-20 xl:px-24 max-w-360 relative z-10'
      >

        {/* Main Footer Row */}
        <div className='flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-slate-200 dark:border-white/10'>

          {/* Brand & Short Tagline */}
          <div className='space-y-2.5'>
            <Link
              to='/'
              onClick={scrollToTop}
              className='inline-flex flex-col leading-none group'
            >
              <span className='text-sm sm:text-base font-extrabold uppercase tracking-[0.14em] text-purple group-hover:opacity-90 transition-opacity'>
                Umindu Dinal
              </span>
              <span className='text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500 dark:text-gray-400 mt-1'>
                Full-Stack &amp; AI Developer · ITUM
              </span>
            </Link>

            <p className='text-slate-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed max-w-md'>
              NDT Information Technology Undergraduate at Institute of Technology, University of Moratuwa (ITUM).
            </p>
          </div>

          {/* Social Links & Back To Top */}
          <div className='flex flex-wrap items-center gap-3 shrink-0'>
            <a
              href='https://github.com/umindudinal'
              target='_blank'
              rel='noopener noreferrer'
              className='w-10 h-10 rounded-none border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-dark-200/80 flex items-center justify-center text-slate-700 dark:text-gray-300 hover:text-purple hover:border-purple/50 transition-colors text-base'
              title='GitHub Profile'
              aria-label='GitHub Profile'
            >
              <FaGithub />
            </a>
            <a
              href='https://www.linkedin.com/in/umindu-dinal-212688375/'
              target='_blank'
              rel='noopener noreferrer'
              className='w-10 h-10 rounded-none border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-dark-200/80 flex items-center justify-center text-slate-700 dark:text-gray-300 hover:text-purple hover:border-purple/50 transition-colors text-base'
              title='LinkedIn Profile'
              aria-label='LinkedIn Profile'
            >
              <FaLinkedin />
            </a>

            <button
              type='button'
              onClick={scrollToTop}
              className='flex items-center gap-2 px-4 py-2.5 rounded-none border border-slate-300 dark:border-white/20 hover:border-purple bg-white/60 dark:bg-dark-200/60 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-800 dark:text-white hover:text-purple dark:hover:text-purple transition-colors cursor-pointer'
            >
              <span>Back to Top</span>
              <FaArrowUp className='text-[10px]' />
            </button>
          </div>

        </div>

        {/* Bottom Copyright Row */}
        <div className='pt-6 flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-slate-500 dark:text-gray-400'>
          <p>&copy; {new Date().getFullYear()} Umindu Dinal. All rights reserved.</p>
        </div>

      </motion.div>
    </footer>
  )
}

export default Footer
