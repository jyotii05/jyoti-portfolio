import { skillGroups } from '../data/content'
import Icon from './Icon'
import SectionHeader from './SectionHeader'

export default function Skills() {
  return (
    <section id="skills" className="section section--tint">
      <div className="container">
        <SectionHeader label="Toolkit" title="Skills" />
        <div className="skills">
          {skillGroups.map((group, i) => (
            <article className="card" key={group.title} data-spot data-reveal style={{ '--d': `${(i % 3) * 0.1}s` }}>
              <span className="card__icon">
                <Icon name={group.icon} size={22} />
              </span>
              <h3>{group.title}</h3>
              <ul className="tags">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
