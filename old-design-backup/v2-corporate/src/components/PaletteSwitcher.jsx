import { useEffect, useState } from 'react'

// Demo control for trying colour palettes. Delete this component (and its line in App.jsx) once one is chosen.
const PALETTES = [
  { id: 'teal', label: 'Teal (original)', a: '#133336', b: '#367d8a' },
  { id: 'violet', label: 'Violet and pink', a: '#5b21b6', b: '#f472b6' },
  { id: 'sunset', label: 'Warm sunset', a: '#2a0f26', b: '#f97316' },
  { id: 'neon', label: 'Black and neon green', a: '#050805', b: '#a3e635' },
  { id: 'pastel', label: 'Soft pastel', a: '#c4b0ff', b: '#ffc6dd' },
]

export default function PaletteSwitcher() {
  const [palette, setPalette] = useState(() => document.documentElement.dataset.palette || 'teal')

  useEffect(() => {
    document.documentElement.dataset.palette = palette
    try {
      localStorage.setItem('palette', palette)
    } catch {}
  }, [palette])

  return (
    <div className="palette" role="group" aria-label="Colour palette demo">
      <span className="palette__label">Palette</span>
      {PALETTES.map((p) => (
        <button
          key={p.id}
          type="button"
          title={p.label}
          aria-label={p.label}
          aria-pressed={palette === p.id}
          style={{ '--a': p.a, '--b': p.b }}
          onClick={() => setPalette(p.id)}
        />
      ))}
    </div>
  )
}
