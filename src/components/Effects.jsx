import { useEffect } from 'react'

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

// One motion language for the whole site: soft fade-and-rise reveals, staggered intros, scroll-linked
// progress, a light that follows the pointer on holographic cards (which also tilt), and hero parallax.
// Visitors who prefer reduced motion get static content on mouse devices; phones and tablets keep the motion.
export default function Effects() {
  useEffect(() => {
    const root = document.documentElement
    // With the opening animation, the hero starts animating as the curtains begin to open.
    const wait = root.classList.contains('has-intro') ? 1500 : 0
    const ready = setTimeout(() => root.classList.add('is-ready'), wait)

    // Give every glitch and orbit-flicker animation the same start time, so the name glitch
    // and the orbit flicker always flash at the same moment.
    const synced = ['glitch-a', 'glitch-b', 'orbit-flicker', 'dot-flicker']
    const syncGlitch = () =>
      document.getAnimations?.().forEach((a) => {
        if (synced.includes(a.animationName)) a.startTime = 0
      })
    const syncFrame = requestAnimationFrame(syncGlitch)
    const hero = document.getElementById('home')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce) and (pointer: fine)').matches

    // Reveal on scroll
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

    // Scroll-linked values: progress bar, hero parallax, timeline line, scroll-lit words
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

    // Pointer: light and 3D tilt on cards + slow background parallax
    let tilted = null
    const flatten = () => {
      tilted?.style.removeProperty('--rx')
      tilted?.style.removeProperty('--ry')
      tilted = null
    }
    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      root.style.setProperty('--px', ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3))
      root.style.setProperty('--py', ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3))
      const spot = e.target.closest?.('[data-spot], .tile, .edu, .row')
      const card = e.target.closest?.('.tile, .pcard, .edu')
      if (tilted && tilted !== card) flatten()
      if (card) {
        const b = card.getBoundingClientRect()
        card.style.setProperty('--ry', `${(((e.clientX - b.left) / b.width - 0.5) * 7).toFixed(2)}deg`)
        card.style.setProperty('--rx', `${((0.5 - (e.clientY - b.top) / b.height) * 7).toFixed(2)}deg`)
        tilted = card
      }
      if (spot) {
        const b = spot.getBoundingClientRect()
        spot.style.setProperty('--mx', `${e.clientX - b.left}px`)
        spot.style.setProperty('--my', `${e.clientY - b.top}px`)
      }
    }
    if (!reduce) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.addEventListener('pointerleave', flatten)
    }

    return () => {
      clearTimeout(ready)
      cancelAnimationFrame(syncFrame)
      io?.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', flatten)
    }
  }, [])

  return <div className="progress" aria-hidden="true" />
}
