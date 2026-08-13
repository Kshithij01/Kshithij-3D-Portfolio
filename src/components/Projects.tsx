import { useRef } from 'react'
import { FiGithub, FiExternalLink, FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { projects } from '../data/profile'
import { projectVisuals } from './ProjectVisuals'
import { useScrollReveal } from '../hooks/useScrollReveal'
import './Projects.css'

export default function Projects() {
  const sectionRef = useScrollReveal<HTMLElement>()
  const trackRef = useRef<HTMLDivElement>(null)

  const scrollByCard = (dir: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector('.project-card') as HTMLElement | null
    const amount = (card?.offsetWidth ?? 360) + 24
    track.scrollBy({ left: amount * dir, behavior: 'smooth' })
  }

  return (
    <section id="projects" className="section projects" ref={sectionRef}>
      <div className="container projects-head">
        <div>
          <span className="eyebrow reveal">Projects</span>
          <h2 className="section-title reveal">Selected builds worth a closer look.</h2>
        </div>
        <div className="projects-nav reveal">
          <button aria-label="Previous project" onClick={() => scrollByCard(-1)}>
            <FiArrowLeft />
          </button>
          <button aria-label="Next project" onClick={() => scrollByCard(1)}>
            <FiArrowRight />
          </button>
        </div>
      </div>

      <div className="projects-track" ref={trackRef}>
        <div className="projects-track-pad" />
        {projects.map((p) => {
          const Visual = projectVisuals[p.visual]
          return (
            <article key={p.title} className="project-card glass">
              <div className="project-visual-wrap">
                <Visual />
              </div>
              <div className="project-body">
                <div className="project-tags">
                  {p.tags.map((t) => (
                    <span key={t} className="project-tag">
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.description}</p>

                {(p.github || p.demo) && (
                  <div className="project-actions">
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-outline">
                        <FiGithub /> Code
                      </a>
                    )}
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer" className="btn btn-outline">
                        <FiExternalLink /> Live Demo
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          )
        })}
        <div className="projects-track-pad" />
      </div>
    </section>
  )
}
