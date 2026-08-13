import { useMemo, useRef, type PointerEvent } from 'react'
import { techStack, type TechCategory } from '../data/profile'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useIsCompactViewport } from '../hooks/useIsCompactViewport'
import './TechStack.css'

const categoryColor: Record<TechCategory, string> = {
  Languages: 'var(--cyan)',
  'Generative & Agentic AI': 'var(--violet)',
  'Cloud & DevOps': 'var(--emerald)',
  'Data & APIs': 'var(--cyan)'
}

/** Distributes N points evenly across a sphere surface (Fibonacci sphere). */
function useSpherePositions(count: number, radius: number) {
  return useMemo(() => {
    const points: { x: number; y: number; z: number }[] = []
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const theta = goldenAngle * i
      points.push({ x: Math.cos(theta) * r * radius, y: y * radius, z: Math.sin(theta) * r * radius })
    }
    return points
  }, [count, radius])
}

function TechSphere() {
  const positions = useSpherePositions(techStack.length, 190)
  const wrapRef = useRef<HTMLDivElement>(null)
  const rotation = useRef({ x: -14, y: 0 })
  const dragging = useRef(false)
  const last = useRef({ x: 0, y: 0 })

  const applyRotation = () => {
    const el = wrapRef.current
    if (el) el.style.transform = `rotateX(${rotation.current.x}deg) rotateY(${rotation.current.y}deg)`
  }

  const onPointerDown = (e: PointerEvent) => {
    dragging.current = true
    last.current = { x: e.clientX, y: e.clientY }
    ;(e.target as Element).setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: PointerEvent) => {
    if (!dragging.current) return
    const dx = e.clientX - last.current.x
    const dy = e.clientY - last.current.y
    rotation.current.y += dx * 0.35
    rotation.current.x -= dy * 0.35
    last.current = { x: e.clientX, y: e.clientY }
    applyRotation()
  }
  const onPointerUp = () => {
    dragging.current = false
  }

  // gentle idle auto-rotation
  useMemo(() => {
    let raf: number
    let frame = 0
    const tick = () => {
      frame++
      if (!dragging.current && frame % 2 === 0) {
        rotation.current.y += 0.06
        applyRotation()
      }
      raf = requestAnimationFrame(tick)
    }
    if (typeof window !== 'undefined') {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (!prefersReduced) raf = requestAnimationFrame(tick)
    }
    return () => raf && cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      className="tech-sphere-stage"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      <div className="tech-sphere" ref={wrapRef}>
        {techStack.map((t, i) => {
          const p = positions[i]
          return (
            <span
              key={t.name}
              className="tech-node"
              style={{
                transform: `translate3d(${p.x}px, ${p.y}px, ${p.z}px)`,
                color: categoryColor[t.category],
                borderColor: categoryColor[t.category]
              }}
            >
              {t.name}
            </span>
          )
        })}
      </div>
    </div>
  )
}

function TechMobileList() {
  const categories = Array.from(new Set(techStack.map((t) => t.category)))
  return (
    <div className="tech-mobile">
      {categories.map((cat) => (
        <div key={cat} className="tech-mobile-group">
          <p className="tech-mobile-label" style={{ color: categoryColor[cat] }}>
            {cat}
          </p>
          <div className="tech-mobile-scroll">
            {techStack
              .filter((t) => t.category === cat)
              .map((t) => (
                <span key={t.name} className="tech-chip" style={{ borderColor: categoryColor[cat] }}>
                  {t.name}
                </span>
              ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default function TechStack() {
  const sectionRef = useScrollReveal<HTMLElement>()
  const isCompact = useIsCompactViewport(880)

  return (
    <section id="skills" className="section tech-stack" ref={sectionRef}>
      <div className="container">
        <span className="eyebrow reveal">Tech Stack</span>
        <h2 className="section-title reveal">A toolkit built for intelligent systems.</h2>
        <p className="section-sub reveal">
          {isCompact ? 'Grouped by focus area.' : 'Drag to rotate. Tools I reach for across the AI and cloud stack.'}
        </p>

        <div className="tech-stack-canvas reveal">{isCompact ? <TechMobileList /> : <TechSphere />}</div>
      </div>
    </section>
  )
}
