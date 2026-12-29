import { testimonials } from '../data/content'
import SectionHeader from './SectionHeader'

const initials = (name) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

export default function Testimonials() {
  const hasSample = testimonials.some((t) => t.sample)
  return (
    <section id="feedback" className="section section--alt">
      <div className="container container--wide">
        <SectionHeader label="Kind words" title="Feedback">
          {hasSample && (
            <p className="section-lead">
              <span className="badge">Sample</span> Placeholder quotes. Swap in real feedback in <code>content.js</code>.
            </p>
          )}
        </SectionHeader>
        <ul className="quotes">
          {testimonials.map((t, i) => (
            <li className="quote" key={t.quote} data-spot data-reveal style={{ '--d': `${i * 0.1}s` }}>
              <span className="quote__mark serif" aria-hidden="true">&ldquo;</span>
              <blockquote>{t.quote}</blockquote>
              <footer>
                <span className="quote__avatar" aria-hidden="true">{initials(t.name)}</span>
                <span>
                  <strong>{t.name}</strong>
                  <small className="mono">{t.role}</small>
                </span>
                {t.sample && <span className="quote__sample mono">Sample</span>}
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
