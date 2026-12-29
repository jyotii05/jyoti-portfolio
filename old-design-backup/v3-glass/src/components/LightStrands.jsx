import { useEffect, useRef } from 'react'

// Curved streams of light that fan out from one edge, with small pulses travelling along them.
// `up` makes them rise from the bottom edge instead of falling from the top.
export default function LightStrands({ up = false, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const N = 44
    const strands = Array.from({ length: N }, (_, i) => ({
      k: (i / (N - 1)) * 2 - 1,
      ph: Math.random() * 6.28,
      sp: 0.12 + Math.random() * 0.22,
      a: 0.22 + Math.random() * 0.5,
      cool: Math.random() < 0.55,
    }))
    let w = 0
    let h = 0
    let raf = 0
    let visible = true
    const t0 = performance.now()

    const resize = () => {
      const r = cv.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width
      h = r.height
      cv.width = Math.round(w * dpr)
      cv.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (now) => {
      const t = (now - t0) / 1000
      ctx.clearRect(0, 0, w, h)
      const cx = w / 2
      const y0 = up ? h : 0
      const y1 = up ? 0 : h
      for (const s of strands) {
        const x0 = cx + s.k * w * 0.06
        const x1 = cx + s.k * w * (0.36 + 0.035 * Math.sin(t * s.sp + s.ph))
        const c1y = y0 + (y1 - y0) * 0.5
        const c2y = y0 + (y1 - y0) * 0.38
        const col = s.cool ? '125,225,255' : '168,132,255'
        const g = ctx.createLinearGradient(0, y0, 0, y1)
        g.addColorStop(0, `rgba(${col},${s.a})`)
        g.addColorStop(0.55, `rgba(${col},${s.a * 0.32})`)
        g.addColorStop(1, `rgba(${col},0)`)
        ctx.beginPath()
        ctx.moveTo(x0, y0)
        ctx.bezierCurveTo(x0, c1y, x1, c2y, x1, y1)
        ctx.strokeStyle = g
        ctx.lineWidth = 1
        ctx.stroke()

        // a bright pulse travelling along the strand
        const p = (t * s.sp * 0.7 + s.ph) % 1
        const u = 1 - p
        const px = u * u * u * x0 + 3 * u * u * p * x0 + 3 * u * p * p * x1 + p * p * p * x1
        const py = u * u * u * y0 + 3 * u * u * p * c1y + 3 * u * p * p * c2y + p * p * p * y1
        const fade = Math.sin(p * Math.PI)
        ctx.fillStyle = `rgba(${col},${0.16 * fade})`
        ctx.beginPath()
        ctx.arc(px, py, 5, 0, 6.283)
        ctx.fill()
        ctx.fillStyle = `rgba(255,255,255,${0.85 * fade})`
        ctx.beginPath()
        ctx.arc(px, py, 1.4, 0, 6.283)
        ctx.fill()
      }
    }

    const loop = (now) => {
      if (visible) draw(now)
      raf = requestAnimationFrame(loop)
    }

    resize()
    const ro = new ResizeObserver(() => {
      resize()
      if (reduce) draw(t0 + 4000)
    })
    ro.observe(cv)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(cv)
    if (reduce) draw(t0 + 4000)
    else raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [up])

  return <canvas ref={ref} className={`strands ${up ? 'strands--bottom' : 'strands--top'} ${className}`} aria-hidden="true" />
}
