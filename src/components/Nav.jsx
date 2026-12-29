import { useEffect, useState } from 'react'
import { navItems } from '../data/content'
import Icon from './Icon'

// The theme button jumps between parallel realities (three pastel palettes).
const realities = [
  { id: 'lavender', name: 'Lavender', bar: '#0e0c18' },
  { id: 'peach', name: 'Peach', bar: '#14100e' },
  { id: 'mint', name: 'Mint', bar: '#0b1413' },
]

export default function Nav() {
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'lavender')
  const index = Math.max(0, realities.findIndex((r) => r.id === theme))
  const next = realities[(index + 1) % realities.length]

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    const bar = realities.find((r) => r.id === theme)?.bar
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bar || '#0e0c18')
    try {
      localStorage.setItem('reality', theme)
    } catch {}
  }, [theme])

  const jump = () => {
    setTheme((t) => realities[(realities.findIndex((r) => r.id === t) + 1) % realities.length].id)
    window.dispatchEvent(new Event('portfolio:jump'))
  }

  useEffect(() => {
    window.addEventListener('portfolio:next-reality', jump)
    return () => window.removeEventListener('portfolio:next-reality', jump)
  }, [])

  // Scroll-spy: the active section is the last one whose top has passed 40% of the viewport.
  useEffect(() => {
    let ticking = false
    const update = () => {
      ticking = false
      setScrolled(window.scrollY > 24)
      const line = window.innerHeight * 0.4
      let current = navItems[0].id
      for (const item of navItems) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= line) current = item.id
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = navItems[navItems.length - 1].id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 981px)')
    const close = () => mq.matches && setOpen(false)
    mq.addEventListener('change', close)
    return () => mq.removeEventListener('change', close)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="nav__inner">
        <a href="#home" className="nav__brand" aria-label="Jyoti Nagesh Jadhav, back to top" onClick={() => setOpen(false)}>
          <span className="nav__mark">JJ</span>
          <span className="nav__name">Jyoti Jadhav</span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav__link ${active === item.id ? 'is-active' : ''}`}
              aria-current={active === item.id ? 'true' : undefined}
            >
              <span data-scramble>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <button type="button" className="nav__resume" onClick={() => window.dispatchEvent(new Event('portfolio:resume'))} aria-haspopup="dialog" data-magnet>
            <Icon name="file" size={14} />
            <span data-scramble>Resume</span>
          </button>
          <button
            type="button"
            className="theme-toggle"
            aria-label={`Jump to the ${next.name} reality`}
            title={`Reality: ${realities[index].name}. Jump to ${next.name}`}
            onClick={jump}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="3" />
              <ellipse cx="12" cy="12" rx="10" ry="4.4" transform="rotate(-28 12 12)" />
              <ellipse cx="12" cy="12" rx="10" ry="4.4" transform="rotate(62 12 12)" />
            </svg>
          </button>
          <button
            className="nav__toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="mobile-menu" aria-hidden={!open} inert={!open ? true : undefined}>
        <nav aria-label="Mobile">
          {navItems.map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`mobile-menu__link ${active === item.id ? 'is-active' : ''}`}
              style={{ '--i': i }}
              onClick={() => setOpen(false)}
            >
              <small>{String(i + 1).padStart(2, '0')}</small>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
