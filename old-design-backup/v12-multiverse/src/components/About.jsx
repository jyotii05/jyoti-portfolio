import { about } from '../data/content'
import SectionHeader from './SectionHeader'
import Stats from './Stats'

const statement = about.paragraphs.join(' ').split(' ')

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container container--wide">
        <SectionHeader label="Origin story" title="Who am I?" />

        <p className="statement" data-lit>
          {statement.map((word, i) => (
            <span key={i}>
              <span className="w">{word}</span>{' '}
            </span>
          ))}
        </p>

        <dl className="facts">
          {about.facts.map((f, i) => (
            <div key={f.label} data-reveal style={{ '--d': `${i * 0.1}s` }}>
              <dt className="mono">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>

        <Stats />

        <ol className="milestones" aria-label="Milestones">
          {about.timeline.map((item, i) => (
            <li key={item.title} data-reveal style={{ '--d': `${i * 0.12}s` }}>
              <span className="milestones__year">{item.year}</span>
              <span className="milestones__title">{item.title}</span>
              <span className="milestones__place">{item.place}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
