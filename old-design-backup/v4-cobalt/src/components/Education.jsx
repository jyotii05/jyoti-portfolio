import { certifications, education } from '../data/content'
import Icon from './Icon'
import SectionHeader from './SectionHeader'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container container--wide">
        <SectionHeader label="Knowledge" title="Education" />
        <div className="education">
          {education.map((e, i) => (
            <article className="edu" key={e.title} data-spot data-reveal style={{ '--d': `${i * 0.12}s` }}>
              <p className="edu__score">{e.score}</p>
              <p className="edu__label mono">{e.scoreLabel}</p>
              <h3>{e.title}</h3>
              <p>{e.institution}{e.board && `, ${e.board}`}</p>
              <p className="muted mono">{e.period}</p>
            </article>
          ))}
        </div>

        <div id="certifications">
          <h3 className="subheading">
            Certifications <span className="mono">{String(certifications.length).padStart(2, '0')}</span>
          </h3>
          <ul className="certs">
            {certifications.map((c, i) => (
              <li key={c} data-reveal style={{ '--d': `${(i % 3) * 0.08}s` }}>
                <Icon name="award" size={18} />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
