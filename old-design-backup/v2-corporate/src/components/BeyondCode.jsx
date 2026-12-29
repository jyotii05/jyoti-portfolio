import { beyondCode } from '../data/content'
import Icon from './Icon'
import SectionHeader from './SectionHeader'

export default function BeyondCode() {
  return (
    <section id="beyond" className="section section--tint">
      <div className="container">
        <SectionHeader label="Off-screen" title="Beyond code">
          <p className="section-lead">
            Away from the editor: performance, sport, event leadership and work behind the camera.
          </p>
        </SectionHeader>
        <ul className="beyond">
          {beyondCode.map((b, i) => (
            <li className="card" key={b.title} data-spot data-reveal style={{ '--d': `${i * 0.1}s` }}>
              <span className="card__icon">
                <Icon name={b.icon} size={22} />
              </span>
              <h3>{b.title}</h3>
              <p>{b.items.join(', ')}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
