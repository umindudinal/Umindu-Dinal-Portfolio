import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaGithub, FaLinkedin, FaSun, FaMoon } from 'react-icons/fa'
import { FaXmark } from 'react-icons/fa6'
import { useTheme } from '../context/ThemeContext'

const navLinks = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Education', id: 'education' },
  { name: 'Contact', id: 'contact' },
];

const Navbar = () => {
  const { toggleTheme, isDark } = useTheme();
  const [showMenu, setShowMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Section active state detection
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 200;

      sections.forEach(section => {
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setShowMenu(false);
    setActiveSection(sectionId);

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark-100/90 backdrop-blur-xl border-b border-slate-200/80 dark:border-white/10 py-3.5 shadow-lg shadow-black/10'
          : 'bg-dark-100/70 backdrop-blur-md border-b border-slate-200/50 dark:border-white/5 py-4'
      }`}
    >
      <div className='container mx-auto flex justify-between items-center max-w-360 px-4 sm:px-10 lg:px-20 xl:px-24'>

        {/* Left: Editorial Brand Name & Role Subtitle */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className='flex flex-col leading-none group'
        >
          <span className='text-sm sm:text-[15px] font-extrabold uppercase tracking-[0.14em] text-purple group-hover:opacity-90 transition-opacity'>
            Umindu Dinal
          </span>
          <span className='text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500 dark:text-gray-400 mt-1'>
            Full-Stack &amp; AI Developer
          </span>
        </Link>

        {/* Center: Uppercase Navigation Links */}
        <nav aria-label="Primary Navigation" className='hidden lg:flex items-center space-x-7 xl:space-x-9'>
          {navLinks.map((link) => {
            const isActive = activeSection === link.id && location.pathname === '/';
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`relative text-[11px] font-semibold uppercase tracking-[0.16em] transition duration-300 py-1.5 ${
                  isActive
                    ? 'text-slate-900 dark:text-white'
                    : 'text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>{link.name}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className='absolute left-0 -bottom-0.5 w-full h-0.5 bg-linear-to-r from-purple to-pink'
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Status Badge + Theme Toggle (Desktop) */}
        <div className='hidden lg:flex items-center gap-4'>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className='flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-800 dark:text-white hover:text-purple dark:hover:text-purple transition-colors'
          >
            <span>Open to Internships</span>
            <svg
              className="w-3.5 h-3.5 text-purple shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
          </a>

          <span className="h-4 w-px bg-slate-300 dark:bg-white/15" aria-hidden="true" />

          {/* Minimal Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            className="p-2 rounded-none border border-slate-300/80 dark:border-white/15 text-slate-700 dark:text-gray-200 hover:border-purple/60 hover:bg-purple/10 transition-all duration-300 cursor-pointer flex items-center justify-center group"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.div
                  key="sun"
                  initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-amber-400 group-hover:scale-110 transition-transform"
                >
                  <FaSun className="text-sm" />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ rotate: 90, scale: 0.5, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: -90, scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-purple group-hover:scale-110 transition-transform"
                >
                  <FaMoon className="text-sm" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile Actions: Theme Toggle + Menu Button */}
        <div className="flex lg:hidden items-center gap-2.5">
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            className="p-2.5 text-slate-700 dark:text-gray-200 rounded-none border border-slate-300/80 dark:border-white/15 transition hover:border-purple/50 flex items-center justify-center cursor-pointer"
          >
            {isDark ? (
              <FaSun className="text-amber-400 text-sm" />
            ) : (
              <FaMoon className="text-purple text-sm" />
            )}
          </button>

          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 text-slate-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white rounded-none border border-slate-300/80 dark:border-white/15 transition cursor-pointer"
            aria-label="Toggle Menu"
          >
            {showMenu ? <FaXmark className="text-lg" /> : <FaBars className="text-lg" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className='lg:hidden container mx-auto px-4 sm:px-10 pt-3 pb-4'
          >
            <div className='rounded-none border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-dark-100/95 backdrop-blur-xl p-5 flex flex-col space-y-1.5 items-center text-center shadow-2xl'>
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`w-full py-2.5 rounded-none text-xs font-bold uppercase tracking-[0.16em] transition duration-200 ${
                    activeSection === link.id
                      ? 'text-purple bg-purple/8'
                      : 'text-slate-800 dark:text-gray-200 hover:text-purple hover:bg-slate-100 dark:hover:bg-white/5'
                  }`}
                >
                  <span>{link.name}</span>
                </a>
              ))}

              {/* Open to Internships Link in Mobile Menu */}
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, 'contact')}
                className="w-full py-2.5 flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-purple border-t border-slate-200 dark:border-white/10 mt-2 pt-3"
              >
                <span>Open to Internships</span>
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
                </svg>
              </a>

              {/* Theme Toggle in Mobile Menu */}
              <div className="pt-3 flex items-center justify-between border-t border-slate-200 dark:border-white/10 w-full px-1">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-600 dark:text-gray-400">Appearance:</span>
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-none border border-slate-300 dark:border-white/15 text-xs font-medium text-slate-800 dark:text-gray-200 hover:border-purple hover:text-purple cursor-pointer transition"
                >
                  {isDark ? (
                    <>
                      <FaSun className="text-amber-400 text-sm" />
                      <span>Light Mode</span>
                    </>
                  ) : (
                    <>
                      <FaMoon className="text-purple text-sm" />
                      <span>Dark Mode</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-3 flex items-center gap-5 border-t border-slate-200 dark:border-white/10 w-full justify-center">
                <a
                  href="https://github.com/umindudinal"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2 text-slate-600 dark:text-gray-300 hover:text-purple text-lg transition"
                >
                  <FaGithub />
                </a>
                <a
                  href="https://www.linkedin.com/in/umindu-dinal-212688375/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 text-slate-600 dark:text-gray-300 hover:text-purple text-lg transition"
                >
                  <FaLinkedin />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
