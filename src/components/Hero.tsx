import { Suspense, lazy, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi'
import { profile } from '../data/profile'
import { useIsCompactViewport } from '../hooks/useIsCompactViewport'
import AICoreFallback from '../three/AICoreFallback'
import './Hero.css'

const AICore = lazy(() => import('../three/AICore'))

export default function Hero() {
  const rootRef = useRef<HTMLDivElement>(null)
  const isCompact = useIsCompactViewport()

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const el = rootRef.current
    if (!el || prefersReduced) return

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .fromTo('.hero-eyebrow', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7 })
        .fromTo('.hero-heading', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.9 }, '-=0.4')
        .fromTo('.hero-subtitle', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.55')
        .fromTo('.hero-desc', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.45')
        .fromTo('.hero-cta', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, '-=0.35')
        .fromTo('.hero-social', { opacity: 0 }, { opacity: 1, duration: 0.6 }, '-=0.3')
        .fromTo('.hero-scene', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1.1 }, '-=1')
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section id="home" className="hero" ref={rootRef}>
      <div className="grid-backdrop" />
      <div className="hero-inner container">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow">Kshithij Rai K</span>
          <h1 className="hero-heading">
            AI SYSTEMS,
            <br />
            <span className="hero-heading-accent">BUILT TO REASON.</span>
          </h1>
          <p className="hero-subtitle">{profile.title}</p>
          <p className="hero-tagline hero-subtitle">{profile.tagline}</p>
          <p className="hero-desc">{profile.blurb}</p>

          <div className="hero-actions">
            <a
              href="#projects"
              className="btn btn-primary hero-cta"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              View My Work
            </a>
            <a href={profile.resumePath} className="btn btn-outline hero-cta" download>
              Download Resume
            </a>
          </div>

          <div className="hero-social">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FiGithub /> <span>GitHub</span>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FiLinkedin /> <span>LinkedIn</span>
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <FiMail /> <span>Email</span>
            </a>
          </div>
        </div>

        <div className="hero-scene" aria-hidden="true">
          {isCompact ? (
            <AICoreFallback />
          ) : (
            <Suspense fallback={<AICoreFallback />}>
              <AICore />
            </Suspense>
          )}
        </div>
      </div>

      <button
        className="hero-scroll-indicator"
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
        aria-label="Scroll to explore"
      >
        <span>Scroll to explore</span>
        <FiArrowDown />
      </button>
    </section>
  )
}
