import { useRef, type MouseEvent } from 'react'
import { whatIDo } from '../data/profile'
import { useScrollReveal } from '../hooks/useScrollReveal'
import './WhatIDo.css'

function TiltCard({ index, title, description }: { index: string; title: string; description: string }) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card || window.matchMedia('(pointer: coarse)').matches) return
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    card.style.transform = `perspective(700px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg) translateY(-6px)`
  }

  const handleLeave = () => {
    const card = cardRef.current
    if (card) card.style.transform = ''
  }

  return (
    <div
      ref={cardRef}
      className="do-card glass reveal"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <span className="do-index">{index}</span>
      <h3 className="do-title">{title}</h3>
      <p className="do-desc">{description}</p>
      <div className="do-glow" />
    </div>
  )
}

export default function WhatIDo() {
  const sectionRef = useScrollReveal<HTMLElement>({ stagger: 0.08 })

  return (
    <section className="section what-i-do" ref={sectionRef}>
      <div className="container">
        <span className="eyebrow reveal">What I Do</span>
        <h2 className="section-title reveal">Where AI meets production software.</h2>

        <div className="do-grid">
          {whatIDo.map((item) => (
            <TiltCard key={item.index} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}
