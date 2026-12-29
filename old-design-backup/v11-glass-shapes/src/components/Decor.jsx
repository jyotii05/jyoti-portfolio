import { useEffect, useRef } from 'react'

const spark = 'M0 -11 L3 -3 L11 0 L3 3 L0 11 L-3 3 L-11 0 L-3 -3 Z'

// Cartoon space scenery behind the round portrait: ringed planet, little flying saucer and sparkles.
export default function Decor() {
  const svg = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) svg.current?.pauseAnimations?.()
  }, [])

  return (
    <svg ref={svg} className="decor" viewBox="-380 -230 760 460" aria-hidden="true" focusable="false">
      <ellipse className="d-orbit" rx="330" ry="150" />
      <circle className="d-sat" r="8">
        <animateMotion dur="18s" repeatCount="indefinite" path="M -330 0 a 330 150 0 1 0 660 0 a 330 150 0 1 0 -660 0" />
      </circle>

      {/* ringed planet */}
      <g transform="translate(-290 -50)">
        <g className="d-float">
          <ellipse className="d-ring" rx="76" ry="19" transform="rotate(-20)" />
          <circle className="d-planet" r="44" />
          <circle className="d-crater" cx="-14" cy="-12" r="8" />
          <circle className="d-crater" cx="16" cy="15" r="5" />
          <path className="d-ring" d="M -76 0 A 76 19 0 0 0 76 0" transform="rotate(-20)" />
        </g>
      </g>

      {/* flying saucer */}
      <g transform="translate(270 -80)">
        <g className="d-float d-float--b">
          <g transform="rotate(-10)">
            <path className="d-flame" d="M -56 2 Q -92 -16 -116 6 Q -92 26 -56 12 Z" />
            <path className="d-ink" d="M 10 -24 L 32 -54" />
            <circle className="d-knob" cx="34" cy="-58" r="7" />
            <path className="d-dome" d="M -27 -6 A 27 27 0 0 1 27 -6 Z" />
            <path className="d-shine" d="M -17 -17 A 19 19 0 0 1 -4 -25" />
            <ellipse className="d-body" cy="3" rx="60" ry="17" />
            <path className="d-stripe" d="M -42 6 Q 0 22 42 6" />
            <circle className="d-light" cx="-28" cy="12" r="3.5" />
            <circle className="d-light" cx="0" cy="15" r="3.5" />
            <circle className="d-light" cx="28" cy="12" r="3.5" />
          </g>
        </g>
      </g>

      {[
        [-190, -160, 1, 'w', 0],
        [160, -175, 0.8, 'm', 0.8],
        [335, 70, 1.1, 'c', 1.4],
        [-335, 120, 0.9, 'm', 0.4],
        [-110, 165, 0.8, 'w', 1.1],
        [130, 175, 1, 'c', 1.9],
      ].map(([x, y, s, k, t], i) => (
        <path key={i} className={`d-spark d-spark--${k}`} d={spark} transform={`translate(${x} ${y}) scale(${s})`} style={{ '--t': `${t}s` }} />
      ))}
    </svg>
  )
}
