import { FiAward, FiCheckCircle } from 'react-icons/fi'
import { certifications, achievements } from '../data/profile'
import { useScrollReveal } from '../hooks/useScrollReveal'
import './Credentials.css'

export default function Credentials() {
  const sectionRef = useScrollReveal<HTMLElement>({ stagger: 0.08 })

  return (
    <section className="section credentials" ref={sectionRef}>
      <div className="container credentials-grid">
        <div className="reveal">
          <span className="eyebrow">Certifications</span>
          <h2 className="section-title">Continuous, verified learning.</h2>

          <div className="cert-list">
            {certifications.map((c) => (
              <div key={c.title} className="cert-item glass">
                <FiAward className="cert-icon" />
                <div>
                  <p className="cert-org">
                    {c.org} {c.credential && <span className="cert-badge">{c.credential}</span>}
                  </p>
                  <p className="cert-title">{c.title}</p>
                </div>
                <span className="cert-year">{c.year}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal">
          <span className="eyebrow">Achievements</span>
          <h2 className="section-title">Beyond the codebase.</h2>

          <ul className="achievement-list">
            {achievements.map((a) => (
              <li key={a} className="achievement-item">
                <FiCheckCircle className="achievement-icon" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
