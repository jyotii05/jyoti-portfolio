import { useEffect, useRef } from 'react'

// Global motion layer: scroll progress, cursor follower, pointer spotlight + tilt, timeline drawing,
// and scroll reveals. Everything is skipped for reduced-motion users (reveals just show instantly).
export default function Effects() {
  const ring = useRef(null)
  const dot = useRef(null)

  useEffect(() => {
    const root = document.documentElement
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    // ---- Scroll reveal ----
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

    // ---- Scroll progress + timeline ----
    const jobs = document.querySelector('.jobs')
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        ticking = false
        const max = root.scrollHeight - window.innerHeight
        root.style.setProperty('--scroll', max > 0 ? (window.scrollY / max).toFixed(4) : '0')
        if (jobs) {
          const r = jobs.getBoundingClientRect()
          const p = (window.innerHeight * 0.65 - r.top) / r.height
          jobs.style.setProperty('--prog', Math.min(1, Math.max(0, p)).toFixed(3))
        }
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    // ---- Pointer: hero parallax, card spotlight, tilt, cursor ----
    let tiltEl = null
    let rx = window.innerWidth / 2
    let ry = window.innerHeight / 2
    let cx = rx
    let cy = ry
    let raf = 0
    const resetTilt = () => {
      if (tiltEl) {
        tiltEl.style.setProperty('--rx', '0deg')
        tiltEl.style.setProperty('--ry', '0deg')
        tiltEl = null
      }
    }
    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      rx = e.clientX
      ry = e.clientY
      root.style.setProperty('--px', ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3))
      root.style.setProperty('--py', ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3))

      const spot = e.target.closest?.('[data-spot]')
      if (spot) {
        const b = spot.getBoundingClientRect()
        spot.style.setProperty('--mx', `${e.clientX - b.left}px`)
        spot.style.setProperty('--my', `${e.clientY - b.top}px`)
      }
      const t = e.target.closest?.('[data-tilt]')
      if (t !== tiltEl) resetTilt()
      if (t) {
        const max = parseFloat(t.dataset.tilt) || 6
        const b = t.getBoundingClientRect()
        const x = (e.clientX - b.left) / b.width - 0.5
        const y = (e.clientY - b.top) / b.height - 0.5
        t.style.setProperty('--ry', `${(x * max).toFixed(2)}deg`)
        t.style.setProperty('--rx', `${(-y * max).toFixed(2)}deg`)
        tiltEl = t
      }
      const hot = e.target.closest?.('a, button, [data-spot]')
      ring.current?.classList.toggle('is-hot', !!hot)
    }
    const onLeave = () => resetTilt()
    if (!reduce) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.addEventListener('pointerleave', onLeave)
    }

    if (!reduce && fine) {
      const show = () => root.classList.add('has-cursor')
      window.addEventListener('pointermove', show, { once: true })
      const loop = () => {
        cx += (rx - cx) * 0.16
        cy += (ry - cy) * 0.16
        if (ring.current) ring.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
        if (dot.current) dot.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    }

    return () => {
      io?.disconnect()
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
      <div className="cursor cursor--ring" ref={ring} aria-hidden="true" />
      <div className="cursor cursor--dot" ref={dot} aria-hidden="true" />
    </>
  )
}
