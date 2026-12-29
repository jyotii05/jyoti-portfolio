import { useEffect, useState } from 'react'
import { about, profile } from '../data/content'
import Icon from './Icon'

// Roles are drawn from the real skills and experience listed in content.js.
const ROLES = ['Software Developer', 'Python Developer', 'Machine Learning Tinkerer', 'UI/UX Builder', 'Video Editor']

function useTypewriter(words) {
  const [text, setText] = useState(words[0])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let w = 0
    let i = words[0].length
    let deleting = false
    let t
    const tick = () => {
      const word = words[w]
      if (!deleting && i === word.length) {
        deleting = true
        t = setTimeout(tick, 1700)
        return
      }
      if (deleting && i === 0) {
        deleting = false
        w = (w + 1) % words.length
      }
      i += deleting ? -1 : 1
      setText(words[w].slice(0, i))
      t = setTimeout(tick, deleting ? 35 : 80)
    }
    t = setTimeout(tick, 1700)
    return () => clearTimeout(t)
  }, [words])
  return text
}

export default function Hero() {
  const [photoMissing, setPhotoMissing] = useState(false)
  const role = useTypewriter(ROLES)
  let n = 0

  return (
    <section id="home" className="hero">
      <div className="hero__aurora" aria-hidden="true">
        <span className="blob blob--a" />
        <span className="blob blob--b" />
        <span className="blob blob--c" />
        <span className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <div className="hero__text">
          <p className="hero__role" aria-label={profile.role}>
            <span className="hero__role-dot" aria-hidden="true" />
            <span aria-hidden="true">{role}</span>
            <span className="caret" aria-hidden="true" />
          </p>
          <h1 className="hero__name" aria-label={profile.name}>
            {profile.nameParts.map((word, wi) => (
              <span className={`word ${wi === profile.nameParts.length - 1 ? 'word--glow' : ''}`} key={word} aria-hidden="true">
                {[...word].map((ch) => (
                  <span className="ch" style={{ '--n': n++ }} key={n}>
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="hero__summary rise" style={{ '--d': '0.9s' }}>{about.paragraphs[0]}</p>
          <div className="hero__actions rise" style={{ '--d': '1.05s' }}>
            <a href="#projects" className="btn btn--light btn--glow">
              View projects
              <Icon name="arrowRight" size={18} />
            </a>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn--outline">
              <Icon name="file" size={18} />
              View resume
            </a>
          </div>
          <div className="hero__social rise" style={{ '--d': '1.2s' }}>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              <Icon name="github" size={18} />
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <Icon name="linkedin" size={17} />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="hero__photo" data-tilt="10">
          <span className="hero__ring" aria-hidden="true" />
          <span className="hero__orbit" aria-hidden="true">
            <i><b>Python</b></i>
            <i><b>SQL</b></i>
            <i><b>React</b></i>
            <i><b>ML</b></i>
          </span>
          <div className="hero__frame">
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
          </div>
        </div>
      </div>

      <dl className="container hero__facts">
        {about.facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About">
        <span />
      </a>
    </section>
  )
}
