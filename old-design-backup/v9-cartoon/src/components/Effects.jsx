import { useEffect, useRef } from 'react'

const GLYPHS = '!<>-_/[]{}=+*^?#01'

// Letters decode into place, used on hovered nav links and buttons.
function scramble(el) {
  if (el.__run) return
  const text = el.dataset.text || (el.dataset.text = el.textContent)
  el.__run = true
  let f = 0
  const total = 14
  const id = setInterval(() => {
    f += 1
    el.textContent = [...text]
      .map((c, i) => (c === ' ' || i < (f / total) * text.length ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
      .join('')
    if (f >= total) {
      clearInterval(id)
      el.textContent = text
      el.__run = false
    }
  }, 32)
}

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

// Global motion layer: reveals, scroll-lit text, scroll progress, custom cursor, magnetic buttons,
// pointer spotlight + tilt, cursor-reactive hero type. Reduced-motion users get static content.
export default function Effects() {
  const ring = useRef(null)
  const label = useRef(null)
  const dot = useRef(null)

  useEffect(() => {
    const root = document.documentElement
    // Hero intro starts straight away (no loading screen).
    const ready = requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-ready')))
    const hero = document.getElementById('home')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    // ---- Reveal on scroll ----
    const targets = document.querySelectorAll('[data-reveal]')
    let io
    if (reduce || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-in'))
    } else {
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('is-in')
              io.unobserve(e.target)
            }
          }),
        { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
      )
      targets.forEach((el) => io.observe(el))
    }

    // ---- Scroll: progress bar, timeline, scroll-lit text ----
    const jobs = document.querySelector('.jobs')
    const lit = [...document.querySelectorAll('[data-lit]')].map((el) => ({ el, words: [...el.querySelectorAll('.w')] }))
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        ticking = false
        const vh = window.innerHeight
        const max = root.scrollHeight - vh
        if (hero && window.scrollY < vh * 1.3) hero.style.setProperty('--sy', String(Math.round(window.scrollY)))
        root.style.setProperty('--scroll', max > 0 ? (window.scrollY / max).toFixed(4) : '0')
        if (jobs) {
          const r = jobs.getBoundingClientRect()
          jobs.style.setProperty('--prog', clamp((vh * 0.65 - r.top) / r.height, 0, 1).toFixed(3))
        }
        lit.forEach(({ el, words }) => {
          const r = el.getBoundingClientRect()
          const p = reduce ? 1 : clamp((vh * 0.85 - r.top) / (r.height + vh * 0.3), 0, 1)
          const k = Math.round(p * words.length)
          words.forEach((w, i) => w.classList.toggle('is-lit', i < k))
        })
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    // ---- Pointer ----
    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let cx = mx
    let cy = my
    let raf = 0
    let tiltEl = null
    let lastLabel = ''
    const magnets = [...document.querySelectorAll('[data-magnet]')]
    const fluid = document.querySelector('[data-fluid]')
    const letters = fluid ? [...fluid.querySelectorAll('.fx-l')] : []
    let fluidVisible = true
    let fluidIO
    if (fluid && 'IntersectionObserver' in window) {
      fluidIO = new IntersectionObserver(([e]) => (fluidVisible = e.isIntersecting))
      fluidIO.observe(fluid)
    }

    const resetTilt = () => {
      if (tiltEl) {
        tiltEl.style.setProperty('--rx', '0deg')
        tiltEl.style.setProperty('--ry', '0deg')
        tiltEl = null
      }
    }
    const resetMagnets = () =>
      magnets.forEach((m) => {
        if (m.classList.contains('is-mag')) {
          m.style.setProperty('--tx', '0px')
          m.style.setProperty('--ty', '0px')
          m.classList.remove('is-mag')
        }
      })

    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      mx = e.clientX
      my = e.clientY
      root.style.setProperty('--px', ((mx / window.innerWidth - 0.5) * 2).toFixed(3))
      root.style.setProperty('--py', ((my / window.innerHeight - 0.5) * 2).toFixed(3))
      const t = e.target
      if (!t.closest) return

      const spot = t.closest('[data-spot]')
      if (spot) {
        const b = spot.getBoundingClientRect()
        spot.style.setProperty('--mx', `${mx - b.left}px`)
        spot.style.setProperty('--my', `${my - b.top}px`)
      }
      const tl = t.closest('[data-tilt]')
      if (tl !== tiltEl) resetTilt()
      if (tl) {
        const max = parseFloat(tl.dataset.tilt) || 6
        const b = tl.getBoundingClientRect()
        tl.style.setProperty('--ry', `${((((mx - b.left) / b.width) - 0.5) * max).toFixed(2)}deg`)
        tl.style.setProperty('--rx', `${(-(((my - b.top) / b.height) - 0.5) * max).toFixed(2)}deg`)
        tiltEl = tl
      }

      if (fine) {
        const lab = t.closest('[data-cursor]')?.dataset.cursor || ''
        if (lab !== lastLabel) {
          lastLabel = lab
          if (label.current) label.current.textContent = lab
        }
        ring.current?.classList.toggle('is-label', !!lab)
        ring.current?.classList.toggle('is-hot', !lab && !!t.closest('a, button, [data-spot]'))
        ring.current?.classList.toggle('is-text', !!t.closest('input, textarea'))
      }

      const host = t.closest('a, button')
      const s = host?.querySelector('[data-scramble]')
      if (s && !reduce) scramble(s)

      magnets.forEach((m) => {
        const b = m.getBoundingClientRect()
        const dx = mx - (b.left + b.width / 2)
        const dy = my - (b.top + b.height / 2)
        if (Math.hypot(dx, dy) < Math.max(b.width, b.height) * 0.75 + 36) {
          m.style.setProperty('--tx', `${(dx * 0.3).toFixed(1)}px`)
          m.style.setProperty('--ty', `${(dy * 0.4).toFixed(1)}px`)
          m.classList.add('is-mag')
        } else if (m.classList.contains('is-mag')) {
          m.style.setProperty('--tx', '0px')
          m.style.setProperty('--ty', '0px')
          m.classList.remove('is-mag')
        }
      })
    }
    const onLeave = () => {
      resetTilt()
      resetMagnets()
    }

    if (!reduce) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.addEventListener('pointerleave', onLeave)
    }

    if (!reduce && fine) {
      const show = () => root.classList.add('has-cursor')
      window.addEventListener('pointermove', show, { once: true })
      const loop = () => {
        cx += (mx - cx) * 0.2
        cy += (my - cy) * 0.2
        if (ring.current) ring.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
        if (dot.current) dot.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`
        if (fluidVisible) {
          for (const l of letters) {
            const r = l.getBoundingClientRect()
            const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2))
            l.style.setProperty('--wm', Math.exp(-(d * d) / (2 * 190 * 190)).toFixed(3))
          }
        }
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(ready)
      io?.disconnect()
      fluidIO?.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      root.classList.remove('has-cursor')
    }
  }, [])

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <div className="cursor cursor--ring" ref={ring} aria-hidden="true">
        <span ref={label} />
      </div>
      <div className="cursor cursor--dot" ref={dot} aria-hidden="true" />
    </>
  )
}
