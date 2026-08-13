import { FiEye, FiDownload } from 'react-icons/fi'
import { profile } from '../data/profile'
import { useScrollReveal } from '../hooks/useScrollReveal'
import './Resume.css'

export default function Resume() {
  const sectionRef = useScrollReveal<HTMLElement>()

  return (
    <section className="section resume" ref={sectionRef}>
      <div className="container">
        <div className="resume-card glass reveal">
          <div className="resume-copy">
            <span className="eyebrow">Resume</span>
            <h2 className="section-title">The one-page version.</h2>
            <p className="section-sub">
              A concise summary of my education, experience, and projects — ready to share with
              recruiters and hiring teams.
            </p>
          </div>
          <div className="resume-actions">
            <a href={profile.resumePath} target="_blank" rel="noreferrer" className="btn btn-outline">
              <FiEye /> View Resume
            </a>
            <a href={profile.resumePath} className="btn btn-primary" download>
              <FiDownload /> Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
