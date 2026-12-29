import { profile, projects } from '../data/content'
import Icon from './Icon'
import SectionHeader from './SectionHeader'

export default function Projects() {
  return (
    <section id="projects" className="section section--tint">
      <div className="container">
        <SectionHeader label="Selected work" title="Projects" />

        <div className="projects">
          {projects.map((p, i) => (
            <article className="project" key={p.title} data-spot data-tilt="3" data-reveal style={{ '--d': `${(i % 2) * 0.12}s` }}>
              <div className="project__media">
                {p.image ? (
                  <img src={p.image} alt={`${p.title}, home screen`} width="1280" height="960" loading="lazy" />
                ) : (
                  <div className="project__placeholder" aria-hidden="true">
                    <Icon name={p.placeholder?.icon || 'code'} size={40} />
                    <span>{p.placeholder?.label}</span>
                  </div>
                )}
              </div>
              <div className="project__body">
                <p className="project__tech">{p.tech.join(' · ')}</p>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <ul className="tags" aria-label="Highlights">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                {(p.live || p.github) && (
                  <div className="project__links">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn--dark" aria-label={`View project: ${p.title}`}>
                        View project
                        <Icon name="arrowUpRight" size={16} />
                      </a>
                    )}
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn--outline-dark" aria-label={`${p.title} on GitHub`}>
                        <Icon name="github" size={16} />
                        GitHub
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="projects__more">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn--outline-dark">
            <Icon name="github" size={18} />
            More on GitHub
          </a>
        </p>
      </div>
    </section>
  )
}
