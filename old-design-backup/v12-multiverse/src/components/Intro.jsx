import { useEffect, useState } from 'react'
import { profile } from '../data/content'

// Opening animation: portal rings spin up around the monogram, then the portal swallows the screen.
// Skipped for visitors who prefer reduced motion (the early script in index.html never adds has-intro).
export default function Intro() {
  const [show, setShow] = useState(() => document.documentElement.classList.contains('has-intro'))

  useEffect(() => {
    if (!show) return
    const root = document.documentElement
    const done = setTimeout(() => {
      root.classList.add('intro-done')
      setShow(false)
    }, 2600)
    return () => clearTimeout(done)
  }, [show])

  if (!show) return null
  const initials = profile.nameParts[0][0] + profile.nameParts[profile.nameParts.length - 1][0]

  return (
    <div className="intro" aria-hidden="true">
      <div className="intro__veil" />
      <div className="intro__rings">
        <i />
        <i />
        <i />
      </div>
      <div className="intro__core">
        <span className="intro__mark">
          <b>{initials}</b>
        </span>
        <span className="intro__name">{profile.name.split(' ').filter((_, i, a) => i === 0 || i === a.length - 1).join(' ')}</span>
        <span className="intro__status">Entering Earth-2026</span>
      </div>
    </div>
  )
}
