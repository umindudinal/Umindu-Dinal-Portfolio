import React from 'react'
import { motion } from 'framer-motion'
import { aboutInfo, assets } from '../assets/assets'
import { FaArrowRight } from 'react-icons/fa'

const profileMeta = [
  { label: 'Name', value: 'Umindu Dinal' },
  { label: 'Education', value: 'NDT · ITUM (Moratuwa)' },
  { label: 'Location', value: 'Polonnaruwa, Sri Lanka' },
];

const About = () => {
  return (
    <section
      id='about'
      className='py-14 sm:py-20 lg:py-28 bg-dark-200 relative overflow-hidden'
    >
      {/* Subtle Crimson Ambient Glow */}
      <div
        aria-hidden='true'
        className='absolute top-1/3 right-0 w-96 h-96 bg-purple/8 rounded-full blur-3xl pointer-events-none'
      />

      <div className='container mx-auto px-4 sm:px-10 lg:px-20 xl:px-24 max-w-360 relative z-10'>

        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.25 }}
          className='flex flex-wrap items-center justify-between gap-x-6 gap-y-2 mb-10 sm:mb-14'
        >
          <h2 className='font-display font-normal uppercase text-2xl sm:text-3xl tracking-[0.04em] text-slate-900 dark:text-white shrink-0'>
            About <span className='text-gradient'>Me</span>
          </h2>

          <div
            aria-hidden='true'
            className='hidden sm:block flex-1 h-px bg-slate-200 dark:bg-white/10'
          />

          <span className='text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-gray-400 shrink-0'>
            ITUM · Sri Lanka
          </span>
        </motion.div>

        {/* Top Horizontal Magazine Split: Narrative Left + Box-Free Cutout Right */}
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end'>

          {/* Left Column: Headline, Bio, Inline Meta & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.15 }}
            className='lg:col-span-7 lg:pb-10'
          >
            <p className='text-[11px] font-bold uppercase tracking-[0.18em] text-purple mb-3'>
              My Technical Background
            </p>

            <h3 className='font-display font-normal uppercase text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.04] tracking-[0.02em] text-slate-900 dark:text-white mb-6'>
              Building Scalable Web, Mobile, AI &amp; Embedded Systems.
            </h3>

            <div className='space-y-4 text-sm sm:text-[15px] text-slate-600 dark:text-gray-300 leading-[1.7] max-w-2xl mb-8'>
              <p>
                I&apos;m an IT undergraduate at{' '}
                <strong className='font-semibold text-slate-900 dark:text-white'>
                  ITUM (University of Moratuwa)
                </strong>{' '}
                with a strong interest in building clean, practical software across web, mobile, AI, and embedded systems.
              </p>
              <p>
                I build web and mobile apps using{' '}
                <strong className='font-semibold text-purple'>
                  React, Flutter &amp; Tailwind CSS
                </strong>
                , backend APIs with{' '}
                <strong className='font-semibold text-purple'>
                  Spring Boot, Java, Node.js &amp; MySQL
                </strong>
                , and desktop apps in{' '}
                <strong className='font-semibold text-purple'>
                  Java &amp; C#
                </strong>
                .
              </p>
              <p>
                I also enjoy working on computer vision projects with{' '}
                <strong className='font-semibold text-purple'>
                  YOLOv8, OpenCV &amp; TensorFlow
                </strong>{' '}
                and IoT hardware automation using{' '}
                <strong className='font-semibold text-purple'>
                  ATmega32 &amp; Embedded C
                </strong>
                .
              </p>
            </div>

            {/* Inline 3-Column Metadata Strip */}
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-slate-200 dark:border-white/10 mb-8'>
              {profileMeta.map((item) => (
                <div key={item.label}>
                  <p className='text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-gray-400'>
                    {item.label}
                  </p>
                  <p className='text-xs sm:text-[13px] font-semibold text-slate-900 dark:text-white mt-1'>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className='grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3'>
              <a
                href='#education'
                className='px-6 py-3.5 bg-linear-to-r from-purple to-pink rounded-none font-bold text-[11px] sm:text-xs tracking-[0.14em] uppercase text-white shadow-lg shadow-purple/25 hover:shadow-purple/45 hover:brightness-110 transition duration-300 inline-flex items-center justify-center gap-2.5'
              >
                <span>Education &amp; Journey</span>
                <FaArrowRight className='text-[11px]' />
              </a>

              <a
                href='#contact'
                className='px-6 py-3.5 rounded-none border border-slate-300 dark:border-white/25 hover:border-purple dark:hover:border-purple bg-white/60 dark:bg-dark-100/50 backdrop-blur-sm font-bold text-[11px] sm:text-xs tracking-[0.14em] uppercase text-slate-900 dark:text-white hover:text-purple dark:hover:text-purple transition duration-300 inline-flex items-center justify-center'
              >
                Get In Touch
              </a>
            </div>
          </motion.div>

          {/* Right Column: Box-Free Transparent Cutout Blending into Background */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.15 }}
            className='lg:col-span-5 flex justify-center lg:justify-end items-end self-end relative order-first lg:order-0'
          >
            <div className='relative w-full max-w-105 lg:max-w-120 flex justify-center items-end pt-10 sm:pt-14 lg:pt-16'>
              {/* Subtle Radial Spotlight Behind Cutout */}
              <div
                aria-hidden='true'
                className='hero-spotlight absolute inset-0 pointer-events-none'
              />
              {/* Giant UMINDU Watermark Behind Head */}
              <div
                aria-hidden='true'
                className='absolute inset-x-0 top-0 sm:-top-2 lg:-top-3 z-0 flex justify-center pointer-events-none select-none overflow-visible'
              >
                <motion.span
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  viewport={{ once: true, amount: 0.2 }}
                  className='font-display font-normal uppercase text-[22vw] sm:text-[7rem] lg:text-[7.25rem] xl:text-[8.25rem] leading-[1.06] tracking-[0.02em] py-1 hero-watermark-text whitespace-nowrap'
                >
                  UMINDU
                </motion.span>
              </div>
              <img
                src={assets.heroProfile}
                alt='Umindu Dinal'
                className='relative z-10 w-full h-auto object-contain object-bottom select-none pointer-events-none'
                style={{
                  maskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
                }}
              />
            </div>
          </motion.div>

        </div>

        {/* Bottom Full-Width 4-Column Pillars Strip (01 | 02 | 03 | 04) */}
        <div className='border-t border-slate-200 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'>
          {aboutInfo.map((data, index) => {
            const IconComp = data.icon;
            const formattedIndex = String(index + 1).padStart(2, '0');
            return (
              <motion.div
                key={data.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                viewport={{ once: true, amount: 0.15 }}
                className='py-7 sm:px-6 first:sm:pl-0 lg:px-6 lg:first:pl-0 lg:last:pr-0 border-b lg:border-b-0 lg:border-r lg:last:border-r-0 sm:odd:border-r border-slate-200 dark:border-white/10 hover:bg-purple/4 transition-colors duration-300 group'
              >
                <div className='flex items-center justify-between gap-3 mb-4'>
                  <span className='font-display font-normal text-3xl leading-none text-gradient tracking-wide'>
                    {formattedIndex}
                  </span>
                  <IconComp className='text-purple text-lg shrink-0 group-hover:scale-110 transition-transform duration-300' />
                </div>
                <h4 className='text-sm font-bold uppercase tracking-[0.05em] text-slate-900 dark:text-white mb-2 group-hover:text-purple transition-colors'>
                  {data.title}
                </h4>
                <p className='text-xs sm:text-[13px] text-slate-600 dark:text-gray-400 leading-[1.6]'>
                  {data.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  )
}

export default About
