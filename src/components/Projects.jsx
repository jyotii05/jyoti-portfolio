import { useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import { profile, projects } from '../data/content'
import Icon from './Icon'
import ProjectModal from './ProjectModal'
import SectionHeader from './SectionHeader'

export default function Projects() {
  const [openIndex, setOpenIndex] = useState(null)

  const close = useCallback(() => setOpenIndex(null), [])
  const open = openIndex !== null ? projects[openIndex] : null

  return (
    <section id="projects" className="section projects">
      <div className="container container--wide">
        <SectionHeader label="Parallel worlds" title="Projects" />
        <div className="projects__grid">
          {projects.map((p, i) => (
            <article className="pcard" key={p.title} data-spot aria-label={p.title}>
              <div className="pcard__media" data-cursor={p.live ? 'Open' : undefined}>
                {p.live ? (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.title}`} tabIndex={-1} className="pcard__cover">
                    {p.image ? <img src={p.image} alt="" width="1280" height="960" loading="lazy" /> : <Placeholder p={p} />}
                  </a>
                ) : (
                  <div className="pcard__cover">
                    {p.image ? <img src={p.image} alt={`${p.title}, home screen`} width="1280" height="960" loading="lazy" /> : <Placeholder p={p} />}
                  </div>
                )}
                <span className="pcard__num">World-{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="pcard__body">
                <p className="pcard__tech mono">{p.tech.join(' / ')}</p>
                <h3>{p.title}</h3>
                <p className="pcard__desc">{p.description}</p>
                {(p.role || p.outcome) && (
                  <dl className="pcard__meta">
                    {p.role && (
                      <div>
                        <dt className="mono">Role</dt>
                        <dd>{p.role}</dd>
                      </div>
                    )}
                    {p.outcome && (
                      <div>
                        <dt className="mono">Outcome</dt>
                        <dd>{p.outcome}</dd>
                      </div>
                    )}
                  </dl>
                )}
                <ul className="tags tags--sm" aria-label="Highlights">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className="pcard__links">
                  <button type="button" className="btn btn--ember btn--sm" onClick={() => setOpenIndex(i)} aria-haspopup="dialog">
                    Case study
                    <Icon name="arrowRight" size={16} />
                  </button>
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--sm" aria-label={`View project: ${p.title}`}>
                      Live
                      <Icon name="arrowUpRight" size={16} />
                    </a>
                  )}
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--sm" aria-label={`${p.title} on GitHub`}>
                      <Icon name="github" size={16} />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="projects__more" data-cursor="Go">
          <span className="serif">More on</span>
          <strong>GitHub</strong>
          <Icon name="arrowUpRight" size={32} />
        </a>
      </div>

      {open && createPortal(<ProjectModal project={open} index={openIndex} total={projects.length} onClose={close} />, document.body)}
    </section>
  )
}

function Placeholder({ p }) {
  return (
    <div className="pcard__placeholder" aria-hidden="true">
      <Icon name={p.placeholder?.icon || 'code'} size={44} />
      <span>{p.placeholder?.label}</span>
    </div>
  )
}
