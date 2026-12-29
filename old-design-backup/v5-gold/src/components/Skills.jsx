import { projects, skillGroups } from '../data/content'
import Icon from './Icon'
import SectionHeader from './SectionHeader'

// Indicator = share of my projects whose listed tech or highlights name the skill.
// Computed from content.js, so it is never an invented percentage.
const tokens = (text) => text.toLowerCase().split(/[^a-z0-9+#.]+/).filter(Boolean)
const projectTokens = projects.map((p) => new Set([...p.tech, ...p.highlights].flatMap(tokens)))
const usage = (skill) => {
  const want = tokens(skill)
  return projectTokens.filter((set) => want.every((w) => set.has(w))).length
}

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container container--wide">
        <SectionHeader label="Toolkit" title="Skills">
          <p className="section-lead">
            The bar under a skill shows how many of my {projects.length} projects use it. Hover a tile to explore.
          </p>
        </SectionHeader>
        <div className="bento">
          {skillGroups.map((group, i) => (
            <article className="tile" key={group.title} data-spot data-reveal style={{ '--d': `${(i % 2) * 0.1}s` }}>
              <div className="tile__top">
                <span className="tile__icon">
                  <Icon name={group.icon} size={22} />
                </span>
                <span className="tile__n mono">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3>{group.title}</h3>
              <ul className="tags">
                {group.items.map((item) => {
                  const n = usage(item)
                  return (
                    <li
                      key={item}
                      className={n ? 'has-bar' : undefined}
                      style={n ? { '--u': n / projects.length } : undefined}
                      title={n ? `Used in ${n} of ${projects.length} projects` : undefined}
                    >
                      {item}
                    </li>
                  )
                })}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
