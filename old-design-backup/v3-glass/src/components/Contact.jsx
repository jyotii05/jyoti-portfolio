import { useState } from 'react'
import { profile } from '../data/content'
import Icon from './Icon'
import LightStrands from './LightStrands'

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
      <div className="contact__frames" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <LightStrands up />
      <div className="container container--wide contact__inner">
        <p className="eyebrow">Contact</p>
        <h2 className="contact__title" data-reveal="mask">
          <span className="mask"><span>Let&rsquo;s</span></span>
          <span className="mask"><span className="serif">connect.</span></span>
        </h2>

        <div className="contact__email" data-reveal style={{ '--d': '0.2s' }}>
          <a href={`mailto:${profile.email}`} data-cursor="Write">{profile.email}</a>
          <button className="icon-btn" onClick={copy} aria-label={copied ? 'Email copied' : 'Copy email address'} data-magnet>
            <Icon name={copied ? 'check' : 'copy'} size={20} />
          </button>
          <span role="status" className="mono">{copied ? 'Copied' : ''}</span>
        </div>

        <ul className="contact__links" data-reveal style={{ '--d': '0.3s' }}>
          {links.map(([icon, label, href]) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" data-magnet>
                <Icon name={icon} size={20} />
                <span data-scramble>{label}</span>
                <Icon name="arrowUpRight" size={16} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
