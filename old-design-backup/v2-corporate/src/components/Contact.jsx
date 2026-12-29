import { useState } from 'react'
import { profile } from '../data/content'
import Icon from './Icon'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const links = [
    ['linkedin', 'LinkedIn', profile.linkedin],
    ['github', 'GitHub', profile.github],
    ['instagram', 'Instagram', profile.instagram],
  ]

  return (
    <section id="contact" className="contact">
      <span className="contact__glow" aria-hidden="true" />
      <div className="container contact__inner">
        <div data-reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="section-title">Let&rsquo;s connect</h2>
          <div className="contact__email">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button className="icon-btn" onClick={copy} aria-label={copied ? 'Email copied' : 'Copy email address'}>
              <Icon name={copied ? 'check' : 'copy'} size={18} />
            </button>
            <span role="status">{copied ? 'Copied' : ''}</span>
          </div>
        </div>
        <ul className="contact__links" data-reveal style={{ '--d': '0.15s' }}>
          {links.map(([icon, label, href]) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                <Icon name={icon} size={20} />
                {label}
                <Icon name="arrowUpRight" size={16} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
