import { useState } from 'react'
import { experience, profile } from '../data/content'
import Icon from './Icon'
import SectionHeader from './SectionHeader'

export default function Experience() {
  // The first (current) role starts open; others expand on click.
  const [open, setOpen] = useState(() => new Set([0]))
  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })

  return (
    <section id="experience" className="section">
      <div className="container container--wide">
        <SectionHeader label="Timelines" title="Experience">
          <a href={profile.resume} download className="btn btn--ghost" data-magnet>
            <Icon name="download" size={16} />
            <span data-scramble>Download resume</span>
          </a>
        </SectionHeader>

        <ol className="jobs">
          {experience.map((job, i) => {
            const isOpen = open.has(i)
            return (
              <li className={`job ${isOpen ? 'is-open' : ''}`} key={job.company} data-reveal>
                <div className="job__meta">
                  <span className="job__n mono">{String(i + 1).padStart(2, '0')}</span>
                  <p className="job__period mono">
                    {job.period}
                    {job.current && <span className="badge">Current</span>}
                  </p>
                </div>
                <div className="job__body">
                  <button
                    type="button"
                    className="job__head"
                    aria-expanded={isOpen}
                    aria-controls={`job-panel-${i}`}
                    onClick={() => toggle(i)}
                  >
                    <span>
                      <h3>{job.role}</h3>
                      <span className="job__company">{job.company}</span>
                    </span>
                    <span className="job__chev" aria-hidden="true">
                      <Icon name="arrowDown" size={22} />
                    </span>
                  </button>
                  <div className="job__panel" id={`job-panel-${i}`} role="region" aria-label={`${job.role} details`}>
                    <div>
                      {job.summary && <p className="job__summary">{job.summary}</p>}
                      <div className="job__groups">
                        {job.groups.map((g) => (
                          <div key={g.label}>
                            <h4 className="mono">{g.label}</h4>
                            <ul>
                              {g.points.map((p) => (
                                <li key={p}>{p}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
