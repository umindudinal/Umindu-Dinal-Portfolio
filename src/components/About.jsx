import React from 'react'
import { motion } from 'framer-motion'
import { aboutInfo, assets } from '../assets/assets'
import { FaArrowRight } from 'react-icons/fa'

const profileMeta = [
  { label: 'Name', value: 'Umindu Dinal' },
  { label: 'Education', value: 'ITUM (University of Moratuwa)' },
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
        className='absolute top-1/3 left-0 w-96 h-96 bg-purple/8 rounded-full blur-3xl pointer-events-none'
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

        {/* 2-Column Editorial Layout */}
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start'>

          {/* Left Column: Framed Portrait & Minimal Metadata Strip */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.15 }}
            className='lg:col-span-5'
          >
            {/* Sharp Editorial Portrait Frame */}
            <div className='relative rounded-sm overflow-hidden border border-slate-200 dark:border-white/10 bg-dark-300 group'>
              <img
                src={assets.aboutProfile}
                alt='Umindu Dinal'
                className='w-full aspect-4/5 object-cover object-top transition-transform duration-700 ease-out group-hover:scale-103'
              />
              <div
                aria-hidden='true'
                className='absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-transparent pointer-events-none'
              />

              {/* Bottom Caption Overlay */}
              <div className='absolute bottom-5 left-5 right-5 z-10'>
                <p className='text-[10px] font-bold uppercase tracking-[0.16em] text-purple'>
                  NDT in Information Technology
                </p>
                <p
                  className='text-sm sm:text-base font-bold mt-1 leading-snug'
                  style={{ color: '#ffffff' }}
                >
                  Institute of Technology University of Moratuwa (ITUM)
                </p>
              </div>
            </div>

            {/* Minimal Key Details Strip */}
            <div className='mt-5 divide-y divide-slate-200 dark:divide-white/10 border-y border-slate-200 dark:border-white/10'>
              {profileMeta.map((item) => (
                <div
                  key={item.label}
                  className='py-3 flex items-center justify-between gap-4'
                >
                  <span className='text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-gray-400'>
                    {item.label}
                  </span>
                  <span className='text-xs sm:text-[13px] font-semibold text-slate-900 dark:text-white text-right'>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Editorial Narrative & 4 Numbered Capability Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.15 }}
            className='lg:col-span-7'
          >
            {/* Eyebrow & Display Statement */}
            <p className='text-[11px] font-bold uppercase tracking-[0.18em] text-purple mb-3'>
              My Technical Background
            </p>
            <h3 className='font-display font-normal uppercase text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.06] tracking-[0.02em] text-slate-900 dark:text-white mb-6'>
              Building Scalable Web, Mobile, AI &amp; Embedded Systems.
            </h3>

            {/* Narrative Paragraphs */}
            <div className='space-y-4 text-sm sm:text-[15px] text-slate-600 dark:text-gray-300 leading-[1.7] max-w-2xl'>
              <p>
                I am an IT Undergraduate at{' '}
                <strong className='font-semibold text-slate-900 dark:text-white'>
                  ITUM (University of Moratuwa)
                </strong>
                , specializing in software engineering, full-stack web architecture, AI computer vision, and embedded systems.
              </p>
              <p>
                My engineering stack spans cross-platform web &amp; mobile applications with{' '}
                <strong className='font-semibold text-purple'>
                  React 19, Flutter &amp; Tailwind CSS
                </strong>
                , robust backend APIs using{' '}
                <strong className='font-semibold text-purple'>
                  Spring Boot 3, Java 21, Node.js &amp; MySQL
                </strong>
                , and{' '}
                <strong className='font-semibold text-purple'>
                  Java Swing &amp; C# .NET
                </strong>{' '}
                desktop software.
              </p>
              <p>
                I also build deep learning &amp; computer vision pipelines (
                <strong className='font-semibold text-purple'>
                  YOLOv8, OpenCV, TensorFlow
                </strong>
                ) and embedded microcontroller automation (
                <strong className='font-semibold text-purple'>
                  ATmega32, Embedded C &amp; Proteus
                </strong>
                ).
              </p>
            </div>

            {/* 4 Numbered Capability Pillars */}
            <div className='mt-9 grid grid-cols-1 sm:grid-cols-2 gap-4'>
              {aboutInfo.map((data, index) => {
                const IconComp = data.icon;
                const formattedIndex = String(index + 1).padStart(2, '0');
                return (
                  <motion.div
                    key={data.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    viewport={{ once: true, amount: 0.15 }}
                    className='rounded-sm border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-dark-100/70 hover:border-purple/50 p-5 transition-colors duration-300 group'
                  >
                    <div className='flex items-center justify-between gap-3'>
                      <span className='font-display font-normal text-2xl leading-none text-gradient tracking-wide'>
                        {formattedIndex}
                      </span>
                      <IconComp className='text-purple text-lg shrink-0 group-hover:scale-110 transition-transform duration-300' />
                    </div>
                    <h4 className='text-sm font-bold uppercase tracking-[0.05em] text-slate-900 dark:text-white mt-3.5 mb-1.5 group-hover:text-purple transition-colors'>
                      {data.title}
                    </h4>
                    <p className='text-xs sm:text-[13px] text-slate-600 dark:text-gray-400 leading-[1.6]'>
                      {data.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Editorial Action Row */}
            <div className='mt-8 grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3'>
              <a
                href='#education'
                className='px-6 py-3.5 bg-linear-to-r from-purple to-pink rounded-xs font-bold text-[11px] sm:text-xs tracking-[0.14em] uppercase text-white shadow-lg shadow-purple/25 hover:shadow-purple/45 hover:brightness-110 transition duration-300 inline-flex items-center justify-center gap-2.5'
              >
                <span>Education &amp; Journey</span>
                <FaArrowRight className='text-[11px]' />
              </a>

              <a
                href='#contact'
                className='px-6 py-3.5 rounded-xs border border-slate-300 dark:border-white/25 hover:border-purple dark:hover:border-purple bg-white/60 dark:bg-dark-100/50 backdrop-blur-sm font-bold text-[11px] sm:text-xs tracking-[0.14em] uppercase text-slate-900 dark:text-white hover:text-purple dark:hover:text-purple transition duration-300 inline-flex items-center justify-center'
              >
                Get In Touch
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default About
