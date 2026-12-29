// Two circular orbits around the portrait, each carrying one small glowing dot.
export default function Portal() {
  return (
    <span className="portal" aria-hidden="true">
      <i className="portal__orbit portal__orbit--a"><b /></i>
      <i className="portal__orbit portal__orbit--b"><b /></i>
    </span>
  )
}
