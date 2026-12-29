// The portal around the portrait: a swirling rim plus tilted orbits, each carrying one small world.
export default function Portal() {
  return (
    <span className="portal" aria-hidden="true">
      <i className="portal__swirl" />
      <i className="portal__orbit portal__orbit--a"><b /></i>
      <i className="portal__orbit portal__orbit--b"><b /></i>
      <i className="portal__orbit portal__orbit--c"><b /></i>
    </span>
  )
}
