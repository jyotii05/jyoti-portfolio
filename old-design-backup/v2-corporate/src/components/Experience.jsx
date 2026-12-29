import { experience, profile } from '../data/content'
import Icon from './Icon'
import SectionHeader from './SectionHeader'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeader label="Career" title="Experience">
          <a href={profile.resume} download className="btn btn--outline-dark">
            <Icon name="download" size={16} />
            Download resume
          </a>
        </SectionHeader>

        <ol className="jobs">
          {experience.map((job) => (
            <li className="job" key={job.company} data-reveal>
              <p className="job__period">
                {job.period}
                {job.current && <span className="badge">Current</span>}
              </p>
              <div className="job__body">
                <h3>{job.role}</h3>
                <p className="job__company">{job.company}</p>
                {job.summary && <p className="job__summary">{job.summary}</p>}
                <div className="job__groups">
                  {job.groups.map((g) => (
                    <div key={g.label}>
                      <h4>{g.label}</h4>
                      <ul>
                        {g.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
