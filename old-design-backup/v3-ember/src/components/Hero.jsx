import { useState } from 'react'
import { about, profile, skillGroups } from '../data/content'
import FlowField from './FlowField'
import Icon from './Icon'

const letters = (word, from) =>
  [...word].map((ch, i) => (
    <span className="fx-l" style={{ '--n': from + i }} key={from + i}>
      {ch}
    </span>
  ))

const BADGE = `${profile.role} • Python • Machine Learning • UI/UX • `.toUpperCase()

export default function Hero() {
  const [photoMissing, setPhotoMissing] = useState(false)
  const [first, , last] = profile.nameParts
  const middle = profile.nameParts[1]
  const current = about.facts.find((f) => f.label === 'Currently')
  const stack = skillGroups
    .slice(0, 3)
    .map((g) => g.title)
    .join(' · ')

  return (
    <section id="home" className="hero">
      <FlowField />
      <div className="hero__veil" aria-hidden="true" />

      <div className="hero__top container container--wide">
        {current && (
          <a href="#experience" className="pill">
            <i className="pill__dot" aria-hidden="true" />
            <span>
              <b>Now</b> {current.value}
            </span>
          </a>
        )}
        <span className="mono hero__tag">Portfolio / 2026</span>
      </div>

      <div className="hero__main container container--wide">
        <h1 className="hero__name" aria-label={profile.name} data-fluid>
          <span className="hero__line" aria-hidden="true">
            {letters(first, 0)}
            <em className="hero__mid">{middle}</em>
          </span>
          <span className="hero__line" aria-hidden="true">
            {letters(last, first.length)}
            <span className="hero__dot">.</span>
          </span>
        </h1>

        <figure className="hero__arch" data-tilt="9" data-spot>
          <span className="hero__arch-outline" aria-hidden="true" />
          <div className="hero__arch-clip">
            {photoMissing ? (
              <div className="hero__fallback" role="img" aria-label={profile.name}>JJ</div>
            ) : (
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width="760"
                height="760"
                fetchPriority="high"
                onError={() => setPhotoMissing(true)}
              />
            )}
            <span className="hero__sheen" aria-hidden="true" />
          </div>
          <svg className="hero__badge" viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <path id="badge-path" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
            </defs>
            <text>
              <textPath href="#badge-path" startOffset="0" textLength="270" lengthAdjust="spacing">{BADGE}</textPath>
            </text>
            <path className="hero__badge-arrow" d="M48 72 72 48M54 48h18v18" />
          </svg>
        </figure>
      </div>

      <div className="hero__bottom container container--wide">
        <div className="hero__intro">
          <p className="hero__role">
            <span className="serif">{profile.role}</span>
            <span className="mono">{stack}</span>
          </p>
          <p className="hero__summary">{about.paragraphs[0]}</p>
        </div>
        <div className="hero__cta">
          <a href="#projects" className="btn btn--ember" data-magnet>
            <span data-scramble>View my work</span>
            <Icon name="arrowRight" size={18} />
          </a>
          <a href="#contact" className="btn btn--ghost" data-magnet>
            <Icon name="mail" size={18} />
            <span data-scramble>Contact me</span>
          </a>
          <div className="hero__social">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" data-magnet>
              <Icon name="github" size={20} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" data-magnet>
              <Icon name="linkedin" size={19} />
            </a>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-cue mono" aria-label="Scroll to About">
        <span>Scroll</span>
        <i />
      </a>
    </section>
  )
}
