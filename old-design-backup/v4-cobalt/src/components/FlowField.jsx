import { useEffect, useRef } from 'react'

// Generative flow-field of glowing particles. They drift along an animated vector field and
// scatter away from the cursor. Pauses off-screen and when the tab is hidden.
export default function FlowField() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cv = ref.current
    const ctx = cv.getContext('2d')
    const host = cv.parentElement
    let w = 0
    let h = 0
    let parts = []
    let raf = 0
    let t = 0
    let running = true
    let visible = true
    let mx = -9999
    let my = -9999

    const spawn = () => ({ x: Math.random() * w, y: Math.random() * h, life: 80 + Math.random() * 220, warm: Math.random() > 0.55 })

    const resize = () => {
      const r = cv.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = r.width
      h = r.height
      cv.width = Math.round(w * dpr)
      cv.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      parts = Array.from({ length: Math.round(Math.min(950, Math.max(280, (w * h) / 2300))) }, spawn)
    }

    const frame = () => {
      raf = requestAnimationFrame(frame)
      if (!running || !visible) return
      t += 0.004
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = 'rgba(0,0,0,0.055)'
      ctx.fillRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'
      const hot = new Path2D()
      const warm = new Path2D()
      for (const p of parts) {
        const a = (Math.sin(p.x * 0.0034 + t * 9) + Math.cos(p.y * 0.0042 - t * 7) + Math.sin((p.x + p.y) * 0.0021 + t * 5)) * 1.15
        let vx = Math.cos(a) * 1.15
        let vy = Math.sin(a) * 1.15
        const dx = p.x - mx
        const dy = p.y - my
        const d2 = dx * dx + dy * dy
        if (d2 < 24000) {
          const d = Math.sqrt(d2) || 1
          const f = (1 - d / 155) * 3.4
          vx += (dx / d) * f
          vy += (dy / d) * f
        }
        const path = p.warm ? warm : hot
        path.moveTo(p.x, p.y)
        p.x += vx
        p.y += vy
        path.lineTo(p.x, p.y)
        p.life -= 1
        if (p.life < 0 || p.x < -10 || p.x > w + 10 || p.y < -10 || p.y > h + 10) Object.assign(p, spawn())
      }
      ctx.lineWidth = 1.2
      ctx.strokeStyle = 'rgba(79, 134, 255, 0.7)'
      ctx.stroke(hot)
      ctx.strokeStyle = 'rgba(143, 196, 255, 0.55)'
      ctx.stroke(warm)
    }

    const onMove = (e) => {
      const r = cv.getBoundingClientRect()
      mx = e.clientX - r.left
      my = e.clientY - r.top
    }
    const onLeave = () => {
      mx = -9999
      my = -9999
    }
    const onVis = () => (running = !document.hidden)

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(cv)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(host)
    host.addEventListener('pointermove', onMove, { passive: true })
    host.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVis)
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return <canvas ref={ref} className="flow" aria-hidden="true" />
}
