import { beyondCode } from '../data/content'
import Icon from './Icon'
import SectionHeader from './SectionHeader'

export default function BeyondCode() {
  return (
    <section id="beyond" className="section section--alt">
      <div className="container container--wide">
        <SectionHeader label="Other dimensions" title="Beyond code">
          <p className="section-lead">
            Away from the editor: performance, sport, event leadership and work behind the camera.
          </p>
        </SectionHeader>
        <ul className="beyond">
          {beyondCode.map((b, i) => (
            <li className="row" key={b.title} data-spot data-reveal style={{ '--d': `${i * 0.08}s` }}>
              <span className="row__n mono">{String(i + 1).padStart(2, '0')}</span>
              <h3>{b.title}</h3>
              <p>{b.items.join(' · ')}</p>
              <span className="row__icon">
                <Icon name={b.icon} size={26} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
