import { useLayoutEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiX } from 'react-icons/fi'
import { FaPlay } from 'react-icons/fa'
import '../styles/Work.css'

const projects = [
  { title: 'Adaptive Leadership', format: 'Long form', poster: 'leadership', media: 'flexibility', role: 'Business explainer · Motion graphics', duration: '0:43', drive: '14qX3YQr3tbhiDI3OmVFL6UzMx6qDaWqd' },
  { title: 'Intelligent Apparel', format: 'Short form', poster: 'travel', role: 'Social edit · Animated captions', duration: '0:21', vimeo: '1198506241' },
  { title: 'SharePost', format: 'Short form', poster: 'sharepost', role: 'Product demo · UI animation', duration: '0:15', vimeo: '1198506244' },
  { title: 'Ozempic in India', format: 'Short form', poster: 'ozempic', role: 'Health explainer · Animated captions', duration: '0:11', drive: '1-3XsbiP2678Utpfpi-5CaLBMMmLrdg4R' },
  { title: 'Revenue Growth Engine', format: 'Short form', poster: 'revenue', role: 'Explainer · Motion graphics', duration: '0:23', vimeo: '1198506242' },
  { title: 'Engineering Graduates', format: 'Short form', poster: 'education', role: 'Commentary · Data animation', duration: '0:25', vimeo: '1198506243' },
  { title: 'Building a Coaching Package', format: 'Long form', poster: 'coaching', role: 'Creator tutorial · Kinetic typography', duration: '0:21', drive: '1Prnf000j9j76kvT-wi7ZoNJb2EVOA7HO' },
]

function ProjectCard({ project, onPlay }) {
  return (
    <button className="project" data-format={project.format} onClick={() => onPlay(project)}
      aria-haspopup="dialog" aria-label={'Play ' + project.title + ', ' + project.duration + ', ' + project.role}>
      <span className="poster">
        <img loading="lazy" src={'/media/' + project.poster + '.webp'} alt="" />
        <span className="play"><FaPlay /></span>
        <span className="duration">{project.duration}</span>
      </span>
      <strong>{project.title} <FiArrowUpRight aria-hidden="true" /></strong>
      <span>{project.format}</span>
    </button>
  )
}

export function Work({ onPlay }) {
  const [filter, setFilter] = useState('All')
  const visible = projects.filter(project => filter === 'All' || project.format === filter)

  return (
    <section className="container section" id="work" aria-labelledby="work-title">
      <div className="work-heading">
        <h2 id="work-title">Selected work<sup aria-live="polite">({String(visible.length).padStart(2, '0')})</sup></h2>
        <div className="filters" role="group" aria-label="Project format">
          {['All', 'Long form', 'Short form'].map(format => (
            <button key={format} aria-pressed={format === filter} onClick={() => setFilter(format)}>{format}</button>
          ))}
        </div>
      </div>
      <div className="projects" data-filter={filter}>
        {visible.map(project => <ProjectCard key={project.poster} project={project} onPlay={onPlay} />)}
      </div>
    </section>
  )
}

export function Player({ project, onClose }) {
  const dialog = useRef(null)
  useLayoutEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  const { title, vimeo, drive, poster } = project
  const media = '/media/' + (project.media || poster || 'showreel')
  return (
    <dialog ref={dialog} className={project.format === 'Long form' ? 'landscape' : 'portrait'}
      aria-labelledby="player-title" onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      <div className="player-header">
        <h2 id="player-title">{title}</h2>
        <button onClick={onClose} aria-label="Close video"><FiX /></button>
      </div>
      {vimeo ? (
        <>
          <iframe title={title} src={'https://player.vimeo.com/video/' + vimeo + '?autoplay=1&playsinline=1&dnt=1'}
            allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
          <a className="fallback" href={'https://vimeo.com/' + vimeo} target="_blank" rel="noreferrer">
            Watch on Vimeo <FiArrowUpRight />
          </a>
        </>
      ) : (
        <video aria-label={title} src={media + '.mp4'} poster={poster && '/media/' + poster + '.webp'} controls autoPlay playsInline>
          {drive && <track kind="captions" src={media + '.vtt'} srcLang="en" label="English" />}
          <a href={media + '.mp4'}>Open video</a>
        </video>
      )}
      {drive && (
        <a className="fallback" href={'https://drive.google.com/file/d/' + drive + '/view'} target="_blank" rel="noreferrer">
          Watch on Google Drive <FiArrowUpRight />
        </a>
      )}
    </dialog>
  )
}
