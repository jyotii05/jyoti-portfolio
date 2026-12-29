import { useEffect, useRef } from 'react'

// Full-page starfield behind everything. Stars drift towards the viewer, stretch into warp streaks
// while the page is scrolled, and burst when the visitor jumps to another reality.
export default function Cosmos() {
  const ref = useRef(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce) and (pointer: fine)').matches
    const spawn = (z) => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z, c: Math.random() })
    let stars = []
    let colors = []
    let w = 0
    let h = 0
    let raf = 0
    let boost = 0
    let lastY = window.scrollY
    let last = performance.now()

    const readColors = () => {
      const s = getComputedStyle(document.documentElement)
      colors = ['--star', '--a1', '--a2'].map((v) => s.getPropertyValue(v).trim())
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      cv.width = Math.round(w * dpr)
      cv.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.min(420, Math.round((w * h) / 3600))
      stars = Array.from({ length: n }, () => spawn(Math.random()))
      if (reduce) draw(0)
    }

    const draw = (dt) => {
      ctx.clearRect(0, 0, w, h)
      const cx = w / 2
      const cy = h / 2
      const speed = 0.025 + boost
      ctx.lineCap = 'round'
      for (const s of stars) {
        s.z -= speed * dt
        if (s.z <= 0.04) Object.assign(s, spawn(1))
        const px = cx + (s.x / s.z) * cx * 0.5
        const py = cy + (s.y / s.z) * cy * 0.5
        if (px < 0 || px > w || py < 0 || py > h) {
          if (dt) Object.assign(s, spawn(1))
          continue
        }
        const tail = s.z + Math.min(0.22, boost * 0.12)
        const depth = 1 - s.z
        ctx.strokeStyle = colors[s.c < 0.7 ? 0 : s.c < 0.85 ? 1 : 2]
        ctx.globalAlpha = 0.2 + depth * 0.8
        ctx.lineWidth = 0.5 + depth * 1.8
        ctx.beginPath()
        ctx.moveTo(px, py)
        ctx.lineTo(cx + (s.x / tail) * cx * 0.5 + 0.1, cy + (s.y / tail) * cy * 0.5)
        ctx.stroke()
      }
      ctx.globalAlpha = 1
    }

    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const y = window.scrollY
      boost = Math.max(boost * Math.pow(0.04, dt), Math.min(0.7, Math.abs(y - lastY) / 160))
      lastY = y
      draw(dt)
      raf = requestAnimationFrame(loop)
    }

    const onJump = () => (boost = 2.4)
    const themeWatch = new MutationObserver(() => {
      readColors()
      if (reduce) draw(0)
    })

    readColors()
    resize()
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    window.addEventListener('resize', resize)
    if (!reduce) {
      window.addEventListener('portfolio:jump', onJump)
      raf = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(raf)
      themeWatch.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('portfolio:jump', onJump)
    }
  }, [])

  return (
    <div className="cosmos" aria-hidden="true">
      <div className="cosmos__nebula" />
      <canvas ref={ref} />
      <div className="cosmos__grid" />
    </div>
  )
}
