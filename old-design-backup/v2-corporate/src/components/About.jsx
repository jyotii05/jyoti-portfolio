import { about } from '../data/content'
import SectionHeader from './SectionHeader'
import Stats from './Stats'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader label="About" title="Who am I?" />
        <div className="about__copy" data-reveal>
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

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
