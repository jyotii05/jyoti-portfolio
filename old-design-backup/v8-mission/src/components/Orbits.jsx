import { useEffect, useRef } from 'react'

// Thin orbit rings with two small satellites, drawn behind the round portrait.
export default function Orbits() {
  const svg = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) svg.current?.pauseAnimations?.()
  }, [])

  return (
    <svg ref={svg} className="orbits" viewBox="-380 -230 760 460" aria-hidden="true" focusable="false">
      <line className="o-line" x1="-380" y1="0" x2="380" y2="0" />
      <line className="o-line" x1="0" y1="-230" x2="0" y2="230" />
      <text x="8" y="-214">N</text>
      <text x="8" y="226">S</text>
      <text x="-372" y="-8">X-AXIS</text>
      <text x="318" y="-8">+X</text>
      <g className="orbits__spin">
        <circle className="o-line" r="150" />
        <circle className="o-line o-dash" r="205" />
        <g transform="rotate(-18)">
          <ellipse className="o-line o-red" rx="340" ry="84" />
          <circle className="o-dot" r="4">
            <animateMotion dur="16s" repeatCount="indefinite" path="M -340 0 a 340 84 0 1 0 680 0 a 340 84 0 1 0 -680 0" />
          </circle>
        </g>
        <g transform="rotate(32)">
          <ellipse className="o-line o-dash" rx="300" ry="120" />
          <circle className="o-dot o-dot--w" r="3">
            <animateMotion dur="22s" repeatCount="indefinite" path="M -300 0 a 300 120 0 1 1 600 0 a 300 120 0 1 1 -600 0" />
          </circle>
        </g>
      </g>
    </svg>
  )
}
