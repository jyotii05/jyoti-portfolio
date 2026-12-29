import { useState } from 'react'
import { about, profile, skillGroups } from '../data/content'
import Icon from './Icon'
import Decor from './Decor'
import GlassShapes from './GlassShapes'

const letters = (word, from) =>
  [...word].map((ch, i) => (
    <span className="fx-l" style={{ '--n': from + i }} key={from + i}>
      {ch}
    </span>
  ))

export default function Hero() {
  const [photoMissing, setPhotoMissing] = useState(false)
  const first = profile.nameParts[0]
  const middle = profile.nameParts[1]
  const last = profile.nameParts[profile.nameParts.length - 1]
  const current = about.facts.find((f) => f.label === 'Currently')
  const stack = [...new Set(skillGroups.slice(0, 3).flatMap((g) => g.items))].slice(0, 9)

  return (
    <section id="home" className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="gs-scene" aria-hidden="true">
        <i className="gs-orb gs-orb--a" />
        <i className="gs-orb gs-orb--b" />
        <i className="gs-orb gs-orb--c" />
      </div>

      <div className="container container--wide hero__grid">
        <article className="bcard bcard--name" style={{ '--k': 0 }}>
          <figure className="hero__avatar">
            <Decor />
            {photoMissing ? (
              <div className="hero__fallback" role="img" aria-label={profile.name}>JJ</div>
            ) : (
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width="320"
                height="320"
                fetchPriority="high"
                onError={() => setPhotoMissing(true)}
              />
            )}
            <GlassShapes />
          </figure>
          <div className="bcard__row">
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

          <h1 className="hero__name" aria-label={profile.name} data-fluid>
            <span className="hero__line" aria-hidden="true">
              {letters(first, 0)}
              <em className="hero__mid">{middle}</em>
            </span>
            <span className="hero__line hero__line--2" aria-hidden="true">
              {letters(last, first.length)}
              <span className="hero__dot">.</span>
            </span>
          </h1>

          <div className="hero__bottom">
            <p className="hero__role">
              <span className="serif">{profile.role}</span>
            </p>
            <p className="hero__summary">{about.paragraphs[0]}</p>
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
        </article>

        <aside className="bcard bcard--stack" data-spot style={{ '--k': 2 }}>
          <p className="mono bcard__label">Stack</p>
          <ul className="tags tags--sm">
            {stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
