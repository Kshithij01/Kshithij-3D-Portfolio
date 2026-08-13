import { experience } from '../data/profile'
import { useScrollReveal } from '../hooks/useScrollReveal'
import './Experience.css'

export default function Experience() {
  const sectionRef = useScrollReveal<HTMLElement>({ stagger: 0.15 })

  return (
    <section id="experience" className="section experience" ref={sectionRef}>
      <div className="container">
        <span className="eyebrow reveal">Experience</span>
        <h2 className="section-title reveal">Hands-on with enterprise AI &amp; cloud.</h2>

        <div className="experience-list">
          {experience.map((exp) => (
            <article key={exp.company} className="experience-item reveal">
              <div className="experience-marker">
                <span className="experience-dot" />
                <span className="experience-line" />
              </div>
              <div className="experience-content glass">
                <div className="experience-heading">
                  <h3>{exp.company}</h3>
                  {exp.period && <span className="experience-period">{exp.period}</span>}
                </div>
                <p className="experience-role">{exp.role}</p>

                <div className="experience-focus">
                  {exp.focus.map((f) => (
                    <span key={f} className="focus-chip">
                      {f}
                    </span>
                  ))}
                </div>

                {exp.highlight && <p className="experience-highlight">{exp.highlight}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
