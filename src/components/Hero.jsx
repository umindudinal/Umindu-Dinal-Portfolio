import React, { useRef, useState } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'
import { assets, heroStats } from '../assets/assets'
import { FaArrowRight, FaMapMarkerAlt } from 'react-icons/fa'

const internshipRoles = [
  'Software Engineering',
  'Full-Stack Web',
  'Mobile Apps',
  'AI & IoT Systems',
];

const Hero = () => {
  const portraitRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const revealRadius = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 360, damping: 32, mass: 0.35 });
  const smoothY = useSpring(mouseY, { stiffness: 360, damping: 32, mass: 0.35 });
  const smoothRadius = useSpring(revealRadius, { stiffness: 280, damping: 28 });

  const cartoonClipPath = useMotionTemplate`circle(${smoothRadius}px at ${smoothX}px ${smoothY}px)`;
  const realMaskImage = useMotionTemplate`radial-gradient(circle at ${smoothX}px ${smoothY}px, transparent ${smoothRadius}px, black calc(${smoothRadius}px + 1px))`;

  const getTargetRadius = (rect) => (rect.width >= 480 ? 115 : 82);

  const handlePointerEnter = (clientX, clientY) => {
    const el = portraitRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    // Jump position on entry so the reveal circle opens directly under the cursor
    mouseX.set(x);
    mouseY.set(y);
    smoothX.jump(x);
    smoothY.jump(y);

    setIsHovered(true);
    revealRadius.set(getTargetRadius(rect));
  };

  const handlePointerMove = (clientX, clientY) => {
    const el = portraitRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set(clientX - rect.left);
    mouseY.set(clientY - rect.top);
    if (!isHovered) {
      setIsHovered(true);
      revealRadius.set(getTargetRadius(rect));
    }
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    revealRadius.set(0);
  };

  return (
    <section
      id='home'
      className='relative pt-20 sm:pt-28 lg:pt-28 pb-8 sm:pb-10 bg-dark-100 overflow-hidden'
    >
      {/* Ambient Radial Spotlight Behind Portrait */}
      <div
        aria-hidden="true"
        className="hero-spotlight absolute inset-0 pointer-events-none"
      />

      {/* Main Content Area */}
      <div className='container mx-auto px-4 sm:px-10 lg:px-20 xl:px-24 max-w-360 relative z-10 w-full'>

        {/* Giant PORTFOLIO Background Watermark */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 lg:-top-4 z-0 flex justify-center pointer-events-none select-none overflow-visible px-2"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="font-display font-normal uppercase text-[21vw] sm:text-[21vw] lg:text-[clamp(12rem,22vw,27rem)] leading-[1.06] tracking-[0.01em] py-1 hero-watermark-text whitespace-nowrap"
          >
            PORTFOLIO
          </motion.span>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-12 items-center lg:items-end gap-6 sm:gap-8 lg:gap-4 relative z-10 w-full pt-8 sm:pt-16 lg:pt-20 xl:pt-24'>

          {/* Left Column: Intro, Name, Role, Bio, Location & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className='lg:col-span-4 text-left lg:pb-6 xl:pb-8 z-20'
          >
            {/* Cursive Greeting */}
            <p className="font-script font-normal text-[1.9rem] sm:text-[2.5rem] lg:text-[2.65rem] leading-tight text-slate-800 dark:text-white mb-1 sm:mb-1.5 pl-0.5 select-none">
              Hello, I&apos;m
            </p>

            {/* Stacked Bold Display Name */}
            <h1 className='font-display font-normal uppercase text-[3.25rem] sm:text-[4.75rem] lg:text-[5.25rem] xl:text-[6rem] leading-[1.04] tracking-[0.01em] text-slate-900 dark:text-white dark:drop-shadow-[0_6px_24px_rgba(0,0,0,0.5)]'>
              <span className="block">Umindu</span>
              <span className="block">Dinal</span>
            </h1>

            {/* Accent Role Subtitle */}
            <p className="mt-3.5 sm:mt-4 text-sm sm:text-[17px] font-semibold uppercase tracking-[0.06em] text-purple leading-[1.35]">
              Full-Stack &amp; Mobile Developer,
              <br />
              AI &amp; Systems Engineer
            </p>

            {/* Concise Bio */}
            <p className='mt-3 text-gray-300 text-[13px] sm:text-[14px] max-w-sm leading-[1.6]'>
              IT undergraduate at <strong className="font-semibold text-white">ITUM (University of Moratuwa)</strong> building full-stack web apps, mobile apps, AI vision systems, and embedded IoT solutions.
            </p>

            {/* Location */}
            <div className="mt-4 flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] text-white">
              <FaMapMarkerAlt className="text-purple text-sm shrink-0" />
              <span>Polonnaruwa, Sri Lanka</span>
            </div>

            {/* Crisp Action Buttons */}
            <div className='mt-6 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3'>
              <a
                href="#projects"
                className='px-4 sm:px-6 py-3.5 bg-linear-to-r from-purple to-pink rounded-none font-bold text-[10px] sm:text-xs tracking-[0.12em] sm:tracking-[0.14em] uppercase text-white shadow-lg shadow-purple/25 hover:shadow-purple/45 hover:brightness-110 transition duration-300 inline-flex items-center justify-center gap-2'
              >
                <span>View Projects</span>
                <FaArrowRight className='text-[10px] sm:text-[11px]' />
              </a>

              <a
                href="/cv.pdf"
                download="Umindu_Dinal_CV.pdf"
                className='px-4 sm:px-6 py-3.5 rounded-none border border-slate-300 dark:border-white/25 hover:border-purple dark:hover:border-purple bg-white/60 dark:bg-dark-100/50 backdrop-blur-sm font-bold text-[10px] sm:text-xs tracking-[0.12em] sm:tracking-[0.14em] uppercase text-slate-900 dark:text-white hover:text-purple dark:hover:text-purple transition duration-300 inline-flex items-center justify-center'
                title="Download CV"
              >
                Download CV
              </a>
            </div>
          </motion.div>

          {/* Center Column: Interactive Portrait with Cursor-Following Cartoon Reveal Circle */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
            className='lg:col-span-4 flex justify-center items-end self-end relative z-10 order-first lg:order-0'
          >
            <div
              ref={portraitRef}
              onMouseEnter={(e) => handlePointerEnter(e.clientX, e.clientY)}
              onMouseMove={(e) => handlePointerMove(e.clientX, e.clientY)}
              onMouseLeave={handlePointerLeave}
              onTouchStart={(e) => {
                const touch = e.touches[0];
                if (touch) handlePointerEnter(touch.clientX, touch.clientY);
              }}
              onTouchMove={(e) => {
                const touch = e.touches[0];
                if (touch) handlePointerMove(touch.clientX, touch.clientY);
              }}
              onTouchEnd={handlePointerLeave}
              className="relative shrink-0 w-75 sm:w-100 lg:w-125 xl:w-145 max-w-none select-none cursor-crosshair"
              style={{
                maskImage: 'linear-gradient(to bottom, black 74%, transparent 99%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 74%, transparent 99%)',
              }}
            >
              {/* Base Real Portrait (Masked out inside the cursor circle so zero real pixels bleed behind cartoon) */}
              <motion.img
                src={assets.heroProfile}
                alt="Umindu Dinal"
                className="w-full h-auto object-contain object-bottom block pointer-events-none"
                style={{
                  maskImage: realMaskImage,
                  WebkitMaskImage: realMaskImage,
                }}
              />

              {/* Cartoon Portrait Revealed Inside Cursor Circle */}
              <motion.img
                src={assets.heroCartoonProfile}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none"
                style={{
                  clipPath: cartoonClipPath,
                  WebkitClipPath: cartoonClipPath,
                }}
              />

              {/* Subtle Glowing Lens Ring Following Cursor */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full z-20 overflow-visible"
              >
                <motion.circle
                  cx={smoothX}
                  cy={smoothY}
                  r={smoothRadius}
                  fill="none"
                  stroke="rgba(239, 68, 68, 0.75)"
                  strokeWidth={1.5}
                  initial={false}
                  animate={{ opacity: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.15 }}
                />
              </svg>
            </div>
          </motion.div>

          {/* Right Column: Stacked Stats */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            className='lg:col-span-4 lg:pb-12 xl:pb-16 z-20 flex lg:justify-end'
          >
            <div className="w-full lg:max-w-72.5">
              {/* 3 Vertical Stat Rows */}
              <div className="divide-y divide-slate-200 dark:divide-white/10">
                {heroStats.map((stat, idx) => (
                  <div key={idx} className="py-4 first:pt-0 last:pb-0 flex items-center gap-5">
                    <span className="font-display font-normal text-[2.5rem] sm:text-[2.75rem] lg:text-[3rem] leading-none text-gradient w-24 shrink-0 tracking-[0.02em]">
                      {stat.value}
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.12em] text-gray-400 leading-[1.45]">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Bottom Open-to-Internships Role Pills Bar */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
        className="relative z-20 container mx-auto px-4 sm:px-10 lg:px-20 xl:px-24 max-w-360 pt-7 sm:pt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
      >
        <span className="w-full sm:w-auto text-center sm:text-left text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-purple sm:mr-1 mb-0.5 sm:mb-0">
          Open to Internships in
        </span>
        {internshipRoles.map((role) => (
          <span
            key={role}
            className="px-3.5 sm:px-4 py-1.5 rounded-none border border-slate-300 dark:border-white/15 bg-white/70 dark:bg-dark-200/80 backdrop-blur-sm text-[11px] sm:text-xs font-medium text-slate-700 dark:text-gray-200 hover:border-purple/50 transition-colors"
          >
            {role}
          </span>
        ))}
      </motion.div>
    </section>
  )
}

export default Hero
