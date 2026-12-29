import { certifications, education } from '../data/content'
import Icon from './Icon'
import SectionHeader from './SectionHeader'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeader label="Knowledge" title="Education" />
        <div className="education">
          {education.map((e, i) => (
            <article className="card" key={e.title} data-spot data-reveal style={{ '--d': `${i * 0.12}s` }}>
              <p className="education__score">
                {e.score}
                <span>{e.scoreLabel}</span>
              </p>
              <h3>{e.title}</h3>
              <p>{e.institution}{e.board && `, ${e.board}`}</p>
              <p className="muted">{e.period}</p>
            </article>
          ))}
        </div>

        <div id="certifications">
          <h3 className="subheading">Certifications</h3>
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
