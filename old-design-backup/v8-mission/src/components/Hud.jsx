import { useEffect, useState } from 'react'
import { profile } from '../data/content'

const pad = (n) => String(n).padStart(2, '0')

// Small telemetry strip at the top of the hero: name, year and a live clock.
export default function Hud() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  const stamp = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
  const handle = profile.nameParts[0] + '-' + profile.nameParts[profile.nameParts.length - 1]

  return (
    <div className="hud">
      <span>
        <b>{handle}</b> / Portfolio
      </span>
      <span>
        Cycle <i>•</i> {now.getFullYear()}
      </span>
      <span aria-hidden="true">
        Time <i>•</i> {stamp}
      </span>
      <span className="hud__links">
        <a href="#projects">Projects</a> / <a href="#contact">Contact</a>
      </span>
    </div>
  )
}
