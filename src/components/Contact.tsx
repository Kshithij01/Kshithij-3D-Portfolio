import { useState, type FormEvent } from 'react'
import { FiGithub, FiLinkedin, FiMail, FiCopy, FiCheck, FiSend } from 'react-icons/fi'
import { profile } from '../data/profile'
import { useScrollReveal } from '../hooks/useScrollReveal'
import './Contact.css'

export default function Contact() {
  const sectionRef = useScrollReveal<HTMLElement>({ stagger: 0.08 })
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API can fail without permissions/HTTPS — fall back silently,
      // the email address is already visible on the page to copy manually.
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    // No backend is wired up here — this honestly opens a pre-filled email
    // draft in the user's mail client rather than faking a "sent" state.
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || 'your site'}`)
    const body = encodeURIComponent(message)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section contact" ref={sectionRef}>
      <div className="grid-backdrop" />
      <div className="container">
        <div className="contact-head reveal">
          <span className="eyebrow">Contact</span>
          <h2 className="section-title contact-heading">LET'S BUILD SOMETHING INTELLIGENT.</h2>
          <p className="section-sub">
            Have an AI, software, automation, or cloud project in mind? Let's connect.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-links reveal">
            <a href={`mailto:${profile.email}`} className="contact-link glass">
              <FiMail />
              <div>
                <p className="contact-link-label">Email</p>
                <p className="contact-link-value">{profile.email}</p>
              </div>
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="contact-link glass">
              <FiGithub />
              <div>
                <p className="contact-link-label">GitHub</p>
                <p className="contact-link-value">github.com/Kshithij01</p>
              </div>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-link glass">
              <FiLinkedin />
              <div>
                <p className="contact-link-label">LinkedIn</p>
                <p className="contact-link-value">Kshithij Rai K</p>
              </div>
            </a>

            <div className="contact-quick-actions">
              <button type="button" className="btn btn-outline" onClick={copyEmail}>
                {copied ? <FiCheck /> : <FiCopy />} {copied ? 'Copied' : 'Copy Email'}
              </button>
              <a href={`mailto:${profile.email}`} className="btn btn-primary">
                <FiMail /> Open Email
              </a>
            </div>
          </div>

          <form className="contact-form glass reveal" onSubmit={handleSubmit}>
            <p className="contact-form-note">
              Drafts a pre-filled email in your mail client — nothing is sent from this page.
            </p>
            <label className="contact-field">
              <span>Name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                autoComplete="name"
              />
            </label>
            <label className="contact-field">
              <span>Message</span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the project..."
                rows={4}
                required
              />
            </label>
            <button type="submit" className="btn btn-primary contact-submit">
              <FiSend /> Draft Email
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
