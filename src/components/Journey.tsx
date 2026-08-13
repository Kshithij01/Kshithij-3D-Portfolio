import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { journey } from '../data/profile'
import './Journey.css'

gsap.registerPlugin(ScrollTrigger)

export default function Journey() {
  const trackRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    const progress = progressRef.current
    if (!track || !progress) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      progress.style.height = '100%'
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progress,
        { height: '0%' },
        {
          height: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: track,
            start: 'top 65%',
            end: 'bottom 75%',
            scrub: 0.6
          }
        }
      )
    }, track)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section journey">
      <div className="container">
        <span className="eyebrow">Journey</span>
        <h2 className="section-title">The path so far.</h2>

        <div className="journey-track" ref={trackRef}>
          <div className="journey-rail">
            <div className="journey-progress" ref={progressRef} />
          </div>
          {journey.map((j, i) => (
            <div key={`${j.year}-${i}`} className="journey-item">
              <span className="journey-year">{j.year}</span>
              <p className="journey-label">{j.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
