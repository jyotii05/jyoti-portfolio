import { profile, projects } from '../data/content'

// Floating frosted-glass pieces that overlap the portrait. They only use real facts from the content file.
export default function GlassShapes() {
  return (
    <div className="gs" aria-hidden="true">
      <span className="gs-item gs-sphere" />
      <span className="gs-item gs-ring" />
      <span className="gs-item gs-card" style={{ '--sd': '1.2s' }}>
        <b>{projects.length}</b>
        <small>Projects built</small>
      </span>
      <span className="gs-item gs-chip" style={{ '--sd': '3s' }}>
        <i />
        {profile.role}
      </span>
    </div>
  )
}
