import { useEffect, useRef, useState } from 'react'
import { profile, stats } from '../data/profile'
import { useScrollReveal } from '../hooks/useScrollReveal'
import './About.css'

function Counter({ value, decimals, suffix }: { value: number; decimals: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [started, setStarted] = useState(false)
  const [display, setDisplay] = useState('0')

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setDisplay(value.toFixed(decimals))
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true)
          const duration = 1400
          const start = performance.now()
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setDisplay((value * eased).toFixed(decimals))
            if (progress < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [value, decimals, started])

  return (
    <span ref={ref} className="counter">
      {display}
      {suffix}
    </span>
  )
}

export default function About() {
  const sectionRef = useScrollReveal<HTMLElement>({ stagger: 0.08 })

  return (
    <section id="about" className="section about" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          <div className="about-copy reveal">
            <span className="eyebrow">About</span>
            <h2 className="section-title">
              Engineering intelligence,
              <br /> not just interfaces.
            </h2>
            <p className="about-text">
              I am a Computer Science Engineer focused on Generative AI, Agentic AI, AI
              Automation, Cloud Computing, and enterprise software.
            </p>
            <p className="about-text">
              I build AI-powered applications using LLMs, RAG, semantic search, vector
              databases, MCP, AI agents, APIs, and cloud technologies.
            </p>

            <div className="about-education glass">
              <p className="about-edu-degree">{profile.education.degree}</p>
              <p className="about-edu-meta">
                {profile.education.college} · {profile.education.university}
              </p>
              <p className="about-edu-meta">
                {profile.education.years} · {profile.education.location}
              </p>
            </div>
          </div>

          <div className="about-stats">
            {stats.map((s) => (
              <div key={s.label} className="stat-card glass reveal">
                <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
                <p className="stat-label">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
