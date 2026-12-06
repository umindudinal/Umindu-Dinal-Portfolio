import React from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaExternalLinkAlt, FaGithub } from 'react-icons/fa'

const ProjectCard = ({
  id,
  index = 0,
  title,
  description,
  image,
  tech = [],
  code,
  demo,
  displayCategory,
  role,
}) => {
  const MAX_TECH = 3;
  const visibleTech = tech.slice(0, MAX_TECH);
  const remainingCount = tech.length - MAX_TECH;
  const formattedIndex = String(index + 1).padStart(2, '0');
  const subtitle = [displayCategory, role].filter(Boolean).join(' · ');

  return (
    <article className='group flex flex-col h-full w-full'>
      {/* Framed Preview Screenshot */}
      <Link
        to={`/project/${id}`}
        className='block relative overflow-hidden rounded-[4px] border border-slate-200 dark:border-white/10 group-hover:border-purple/50 bg-dark-300 aspect-16/10 transition-colors duration-300'
      >
        <img
          src={image}
          alt={title}
          className='w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-103 will-change-transform'
        />
      </Link>

      {/* Index Number, Title, Subtitle & Action Links */}
      <div className='mt-5 flex items-start justify-between gap-3'>
        <Link to={`/project/${id}`} className='flex items-start gap-3.5 min-w-0 flex-1'>
          <span className='font-display font-normal text-3xl sm:text-[2.15rem] leading-none text-gradient shrink-0 tracking-wide'>
            {formattedIndex}
          </span>
          <div className='min-w-0'>
            <h3
              className='text-sm sm:text-[15px] font-bold uppercase tracking-[0.04em] text-slate-900 dark:text-white group-hover:text-purple transition-colors line-clamp-1'
              title={title}
            >
              {title}
            </h3>
            {subtitle && (
              <p className='text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500 dark:text-gray-400 mt-0.5 line-clamp-1'>
                {subtitle}
              </p>
            )}
          </div>
        </Link>

        <div className='flex items-center gap-2.5 shrink-0 pt-1'>
          {demo && (
            <a
              href={demo}
              target='_blank'
              rel='noopener noreferrer'
              className='text-slate-400 hover:text-purple transition-colors text-xs'
              title='Live Demo'
              aria-label={`${title} Live Demo`}
            >
              <FaExternalLinkAlt />
            </a>
          )}
          {code && (
            <a
              href={code}
              target='_blank'
              rel='noopener noreferrer'
              className='text-slate-400 hover:text-purple transition-colors text-sm'
              title='Source Code'
              aria-label={`${title} Source Code`}
            >
              <FaGithub />
            </a>
          )}
          <Link
            to={`/project/${id}`}
            className='text-slate-600 dark:text-gray-300 group-hover:text-purple group-hover:translate-x-1 transition-all duration-300 text-sm'
            title='View Project Details'
            aria-label={`View ${title} details`}
          >
            <FaArrowRight />
          </Link>
        </div>
      </div>

      {/* Concise Project Summary */}
      <p className='mt-3.5 text-[13px] text-slate-600 dark:text-gray-400 leading-[1.6] line-clamp-3'>
        {description}
      </p>

      {/* Outlined Tech Tags */}
      <div className='mt-auto pt-4 flex flex-wrap items-center gap-2'>
        {visibleTech.map((item, idx) => (
          <span
            key={idx}
            className='px-2.5 py-1 rounded-[2px] border border-slate-300 dark:border-white/12 bg-white/60 dark:bg-white/[0.02] text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-600 dark:text-gray-300'
          >
            {item}
          </span>
        ))}
        {remainingCount > 0 && (
          <span
            className='px-2.5 py-1 rounded-[2px] border border-purple/30 bg-purple/10 text-[10px] font-semibold uppercase tracking-[0.1em] text-purple cursor-default'
            title={`+${remainingCount} more: ${tech.slice(MAX_TECH).join(', ')}`}
          >
            +{remainingCount}
          </span>
        )}
      </div>
    </article>
  )
}

export default ProjectCard
