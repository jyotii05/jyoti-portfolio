// Glowing orbit lines with small nodes circling the portrait.
const nodes = (r, angles, colors) =>
  angles.map((a, i) => (
    <g key={a} transform={`rotate(${a})`}>
      <circle className="d-halo" cx={r} cy="0" r="17" style={{ fill: colors[i % colors.length] }} />
      <circle className="d-node" cx={r} cy="0" r="7" style={{ fill: colors[i % colors.length] }} />
    </g>
  ))

export default function Decor() {
  return (
    <svg className="decor" viewBox="-400 -400 800 800" aria-hidden="true" focusable="false">
      <g className="d-spin d-spin--a">
        <circle className="d-ring" r="305" />
        {nodes(305, [20, 140, 260], ['#2fd3a5', '#6c8cff', '#a98bff'])}
      </g>
      <g className="d-spin d-spin--b">
        <circle className="d-ring d-ring--faint" r="380" />
        {nodes(380, [80, 215], ['#6c8cff', '#2fd3a5'])}
      </g>
    </svg>
  )
}
