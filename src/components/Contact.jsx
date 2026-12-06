import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
  FaGithub,
  FaLinkedin,
  FaCopy,
  FaCheck,
  FaPaperPlane,
  FaWhatsapp,
  FaExternalLinkAlt
} from 'react-icons/fa'

// Deployed Google Apps Script Web App URL (or override via VITE_CONTACT_SCRIPT_URL in .env)
const GOOGLE_SCRIPT_URL =
  import.meta.env.VITE_CONTACT_SCRIPT_URL ||
  'https://script.google.com/macros/s/AKfycbyxAYiWiaARtyWaQBUM6IIRRaF-4rNsjy60tsxWYKAaTcNbrou0Sk433oST3Gwz2wiXpg/exec'

const Contact = () => {
  const formRef = useRef()
  const [status, setStatus] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [copiedField, setCopiedField] = useState(null)

  const sendEmail = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setErrorMsg('')

    const form = formRef.current
    const name = form.name.value.trim()
    const email = form.email.value.trim()
    const message = form.message.value.trim()
    const honey = form._honey?.value || ''

    if (honey) {
      setStatus('success')
      form.reset()
      return
    }

    if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes('PASTE_YOUR_')) {
      setErrorMsg('Please add your deployed Google Apps Script Web App URL in Contact.jsx.')
      setStatus('error')
      return
    }

    const sentAt = new Date().toLocaleString('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short'
    })

    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        headers: {
          // text/plain avoids CORS preflight OPTIONS requests on Google Apps Script
          'Content-Type': 'text/plain;charset=utf-8'
        },
        body: JSON.stringify({
          name,
          email,
          message,
          sentAt
        })
      })

      const data = await response.json().catch(() => ({}))

      if (response.ok && data.ok !== false) {
        setStatus('success')
        form.reset()
        setTimeout(() => setStatus(''), 6000)
      } else {
        setErrorMsg(data.error || 'Something went wrong while sending. Please try again.')
        setStatus('error')
      }
    } catch {
      setErrorMsg('Network error. Please check your connection or email me directly.')
      setStatus('error')
    }
  }

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text)
    setCopiedField(fieldName)
    setTimeout(() => setCopiedField(null), 2500)
  }

  return (
    <section
      id='contact'
      className='py-14 sm:py-20 lg:py-28 bg-dark-200 relative overflow-hidden'
    >
      {/* Subtle Crimson Ambient Glows */}
      <div
        aria-hidden='true'
        className='absolute top-1/2 right-0 w-96 h-96 bg-purple/8 rounded-full blur-3xl pointer-events-none'
      />
      <div
        aria-hidden='true'
        className='absolute bottom-10 left-0 w-96 h-96 bg-pink/6 rounded-full blur-3xl pointer-events-none'
      />

      <div className='container mx-auto px-4 sm:px-10 lg:px-20 xl:px-24 max-w-360 relative z-10'>

        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.25 }}
          className='flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-10 sm:mb-14'
        >
          <h2 className='font-display font-normal uppercase text-[1.7rem] sm:text-3xl tracking-[0.04em] text-slate-900 dark:text-white shrink-0'>
            Get In <span className='text-gradient'>Touch</span>
          </h2>

          <div
            aria-hidden='true'
            className='hidden sm:block flex-1 h-px bg-slate-200 dark:bg-white/10'
          />

          <span className='text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-gray-400 shrink-0'>
            Open to Internships
          </span>
        </motion.div>

        {/* 2-Column Editorial Contact Layout */}
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start'>

          {/* Left Column: Direct Details & Social Platforms */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.12 }}
            className='lg:col-span-5'
          >
            <p className='text-[11px] font-bold uppercase tracking-[0.18em] text-purple mb-3'>
              Let&apos;s Connect
            </p>
            <h3 className='font-display font-normal uppercase text-3xl sm:text-4xl leading-[1.06] tracking-[0.02em] text-slate-900 dark:text-white mb-4'>
              Have an Opportunity or Project in Mind?
            </h3>
            <p className='text-sm sm:text-[15px] text-slate-600 dark:text-gray-300 leading-[1.65] mb-8'>
              Available for software engineering internships, full-stack web &amp; mobile projects, and technical collaborations. Send a message or reach out directly.
            </p>

            {/* Minimal Contact Info List */}
            <div className='divide-y divide-slate-200 dark:divide-white/10 border-y border-slate-200 dark:border-white/10'>

              {/* Email Row */}
              <div className='py-4 flex items-center justify-between gap-4 group'>
                <div className='flex items-center gap-3.5 min-w-0'>
                  <div className='w-10 h-10 rounded-none bg-purple/10 text-purple border border-purple/25 flex items-center justify-center text-sm shrink-0'>
                    <FaEnvelope />
                  </div>
                  <div className='min-w-0'>
                    <p className='text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-gray-400'>
                      Email Address
                    </p>
                    <a
                      href='mailto:umindudinal818@gmail.com'
                      className='text-xs sm:text-sm font-semibold text-slate-900 dark:text-white hover:text-purple transition-colors truncate block mt-0.5'
                    >
                      umindudinal818@gmail.com
                    </a>
                  </div>
                </div>
                <div className='flex items-center gap-1.5 shrink-0'>
                  <a
                    href='mailto:umindudinal818@gmail.com'
                    className='p-2 rounded-none border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-dark-100/70 text-slate-600 dark:text-gray-300 hover:text-purple hover:border-purple/50 transition-colors'
                    title='Open Mail Client'
                    aria-label='Open Mail Client'
                  >
                    <FaExternalLinkAlt className='text-xs' />
                  </a>
                  <button
                    type='button'
                    onClick={() => handleCopy('umindudinal818@gmail.com', 'email')}
                    className='p-2 rounded-none border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-dark-100/70 text-slate-600 dark:text-gray-300 hover:text-purple hover:border-purple/50 transition-colors cursor-pointer'
                    title='Copy Email'
                    aria-label='Copy Email'
                  >
                    {copiedField === 'email' ? (
                      <FaCheck className='text-emerald-400 text-xs' />
                    ) : (
                      <FaCopy className='text-xs' />
                    )}
                  </button>
                </div>
              </div>

              {/* Phone / WhatsApp Row */}
              <div className='py-4 flex items-center justify-between gap-4 group'>
                <div className='flex items-center gap-3.5 min-w-0'>
                  <div className='w-10 h-10 rounded-none bg-purple/10 text-purple border border-purple/25 flex items-center justify-center text-sm shrink-0'>
                    <FaPhone />
                  </div>
                  <div className='min-w-0'>
                    <p className='text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-gray-400'>
                      Phone / WhatsApp
                    </p>
                    <a
                      href='https://wa.me/94779648818'
                      target='_blank'
                      rel='noopener noreferrer'
                      className='text-xs sm:text-sm font-semibold text-slate-900 dark:text-white hover:text-emerald-400 transition-colors block mt-0.5'
                    >
                      +94 77 964 8818
                    </a>
                  </div>
                </div>
                <div className='flex items-center gap-1.5 shrink-0'>
                  <a
                    href='https://wa.me/94779648818'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='p-2 rounded-none border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-dark-100/70 text-emerald-500 dark:text-emerald-400 hover:border-emerald-500/50 transition-colors'
                    title='Chat on WhatsApp'
                    aria-label='Chat on WhatsApp'
                  >
                    <FaWhatsapp className='text-sm' />
                  </a>
                  <button
                    type='button'
                    onClick={() => handleCopy('+94 77 964 8818', 'phone')}
                    className='p-2 rounded-none border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-dark-100/70 text-slate-600 dark:text-gray-300 hover:text-purple hover:border-purple/50 transition-colors cursor-pointer'
                    title='Copy Phone Number'
                    aria-label='Copy Phone Number'
                  >
                    {copiedField === 'phone' ? (
                      <FaCheck className='text-emerald-400 text-xs' />
                    ) : (
                      <FaCopy className='text-xs' />
                    )}
                  </button>
                </div>
              </div>

              {/* Location Row */}
              <div className='py-4 flex items-center gap-3.5'>
                <div className='w-10 h-10 rounded-none bg-purple/10 text-purple border border-purple/25 flex items-center justify-center text-sm shrink-0'>
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <p className='text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-gray-400'>
                    Location
                  </p>
                  <p className='text-xs sm:text-sm font-semibold text-slate-900 dark:text-white mt-0.5'>
                    Track 09 Junction Medirigiriya, Polonnaruwa, Sri Lanka
                  </p>
                </div>
              </div>

            </div>

            {/* Social Links */}
            <div className='mt-6 grid grid-cols-2 gap-3'>
              <a
                href='https://github.com/umindudinal'
                target='_blank'
                rel='noopener noreferrer'
                className='p-4 rounded-none border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-dark-100/70 hover:border-purple/50 text-slate-900 dark:text-white hover:text-purple flex items-center justify-center gap-2.5 transition-colors text-xs font-bold uppercase tracking-[0.12em] group'
              >
                <FaGithub className='text-lg group-hover:scale-110 transition-transform' />
                <span>GitHub</span>
              </a>
              <a
                href='https://www.linkedin.com/in/umindu-dinal-212688375/'
                target='_blank'
                rel='noopener noreferrer'
                className='p-4 rounded-none border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-dark-100/70 hover:border-purple/50 text-slate-900 dark:text-white hover:text-purple flex items-center justify-center gap-2.5 transition-colors text-xs font-bold uppercase tracking-[0.12em] group'
              >
                <FaLinkedin className='text-lg text-[#0A66C2] group-hover:scale-110 transition-transform' />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Sharp Editorial Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.12 }}
            className='lg:col-span-7 rounded-none border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-dark-100/70 p-5 sm:p-10'
          >
            <div className='mb-6 pb-5 border-b border-slate-200 dark:border-white/10'>
              <h3 className='font-display font-normal uppercase text-2xl tracking-[0.04em] text-slate-900 dark:text-white'>
                Send Me a <span className='text-gradient'>Message</span>
              </h3>
              <p className='text-slate-500 dark:text-gray-400 text-xs sm:text-sm mt-1'>
                Fill out the form below and I&apos;ll respond as soon as possible.
              </p>
            </div>

            <form ref={formRef} onSubmit={sendEmail} className='space-y-5'>
              {/* Honeypot anti-spam field */}
              <input
                type='text'
                name='_honey'
                tabIndex={-1}
                autoComplete='off'
                className='hidden'
                aria-hidden='true'
              />

              <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
                <div>
                  <label
                    htmlFor='name'
                    className='block text-[10px] font-bold text-slate-600 dark:text-gray-400 uppercase tracking-[0.14em] mb-2'
                  >
                    Your Name
                  </label>
                  <input
                    type='text'
                    name='name'
                    id='name'
                    required
                    placeholder='e.g. S U Dinal'
                    className='w-full bg-white dark:bg-dark-200/90 border border-slate-300 dark:border-white/15 rounded-none px-4 py-3.5 outline-none text-slate-900 dark:text-white focus:border-purple focus:ring-1 focus:ring-purple transition-all text-base sm:text-sm'
                  />
                </div>

                <div>
                  <label
                    htmlFor='email'
                    className='block text-[10px] font-bold text-slate-600 dark:text-gray-400 uppercase tracking-[0.14em] mb-2'
                  >
                    Email Address
                  </label>
                  <input
                    type='email'
                    name='email'
                    id='email'
                    required
                    placeholder='e.g. dinal@example.com'
                    className='w-full bg-white dark:bg-dark-200/90 border border-slate-300 dark:border-white/15 rounded-none px-4 py-3.5 outline-none text-slate-900 dark:text-white focus:border-purple focus:ring-1 focus:ring-purple transition-all text-base sm:text-sm'
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor='message'
                  className='block text-[10px] font-bold text-slate-600 dark:text-gray-400 uppercase tracking-[0.14em] mb-2'
                >
                  Your Message
                </label>
                <textarea
                  rows='5'
                  name='message'
                  id='message'
                  required
                  placeholder='Write your project requirements, internship opportunity, or inquiry here...'
                  className='w-full bg-white dark:bg-dark-200/90 border border-slate-300 dark:border-white/15 rounded-none px-4 py-3.5 outline-none resize-none text-slate-900 dark:text-white focus:border-purple focus:ring-1 focus:ring-purple transition-all text-base sm:text-sm'
                />
              </div>

              {/* Status Banner */}
              {status === 'success' && (
                <div className='p-4 bg-emerald-500/15 border border-emerald-500/30 rounded-none text-emerald-500 dark:text-emerald-400 text-xs sm:text-sm font-medium flex items-center gap-2'>
                  <FaCheck /> Message sent successfully! I&apos;ll get back to you soon.
                </div>
              )}
              {status === 'error' && (
                <div className='p-4 bg-rose-500/15 border border-rose-500/30 rounded-none text-rose-500 dark:text-rose-400 text-xs sm:text-sm font-medium'>
                  {errorMsg || 'Something went wrong while sending. Please try again.'}
                </div>
              )}

              <button
                type='submit'
                disabled={status === 'sending'}
                className='w-full bg-linear-to-r from-purple to-pink text-white font-bold text-xs uppercase tracking-[0.16em] px-6 py-4 rounded-none shadow-lg shadow-purple/25 hover:shadow-purple/45 hover:brightness-110 transition duration-300 flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60'
              >
                <FaPaperPlane className='text-xs' />
                <span>{status === 'sending' ? 'Sending Message...' : 'Send Message'}</span>
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  )
}

export default Contact
