import { useEffect, useRef, useState } from 'react'
import { certifications, experience, projects } from '../data/content'

// Every figure comes from content.js. The 88% is the accuracy stated for the fake-news project.
const stats = [
  { to: projects.length, label: 'Projects built' },
  { to: 88, suffix: '%', label: 'Fake-news model accuracy' },
  { to: experience.length, label: 'Internships' },
  { to: certifications.length, label: 'Certifications' },
]

function Count({ to, suffix = '' }) {
  const ref = useRef(null)
  const [v, setV] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (window.matchMedia('(prefers-reduced-motion: reduce) and (pointer: fine)').matches || !('IntersectionObserver' in window)) {
      setV(to)
      return
    }
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const step = (now) => {
        const p = Math.min(1, (now - start) / 1400)
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to])

  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <ul className="stats">
      {stats.map((s, i) => (
        <li key={s.label} data-reveal style={{ '--d': `${i * 0.1}s` }}>
          <strong>
            <Count to={s.to} suffix={s.suffix} />
          </strong>
          <span>{s.label}</span>
        </li>
      ))}
    </ul>
  )
}
