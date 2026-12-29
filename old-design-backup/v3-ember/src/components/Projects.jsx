import { useEffect, useRef } from 'react'
import { profile, projects } from '../data/content'
import Icon from './Icon'
import SectionHeader from './SectionHeader'

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

// On wide screens the section pins and the cards slide sideways as you scroll.
// On small screens, or with reduced motion, it is a normal vertical stack.
export default function Projects() {
  const sec = useRef(null)
  const sticky = useRef(null)
  const track = useRef(null)
  const bar = useRef(null)
  const count = useRef(null)
  const state = useRef({ pinned: false, range: 0 })

  useEffect(() => {
    const s = sec.current
    const st = sticky.current
    const tr = track.current
    const wide = window.matchMedia('(min-width: 980px)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0

    const apply = () => {
      const { pinned, range } = state.current
      if (!pinned) return
      const total = s.offsetHeight - window.innerHeight
      const p = total > 0 ? clamp(-s.getBoundingClientRect().top / total, 0, 1) : 0
      tr.style.transform = `translate3d(${-p * range}px, 0, 0)`
      if (bar.current) bar.current.style.transform = `scaleX(${p})`
      if (count.current) count.current.textContent = String(Math.round(p * (projects.length - 1)) + 1).padStart(2, '0')
      st.scrollLeft = 0
    }
    const measure = () => {
      const pinned = wide.matches && !reduce.matches
      s.classList.toggle('is-pinned', pinned)
      state.current.pinned = pinned
      if (pinned) {
        state.current.range = Math.max(0, tr.scrollWidth - st.clientWidth)
        s.style.height = `${state.current.range + window.innerHeight}px`
      } else {
        s.style.height = ''
        tr.style.transform = ''
      }
      apply()
    }
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        apply()
      })
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(tr)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    wide.addEventListener('change', measure)
    return () => {
      ro.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
      wide.removeEventListener('change', measure)
    }
  }, [])

  // Keyboard focus on an off-screen card scrolls the page to bring that card into view.
  const onFocus = (e) => {
    const { pinned, range } = state.current
    if (!pinned) return
    const card = e.currentTarget
    const s = sec.current
    const total = s.offsetHeight - window.innerHeight
    const p = range > 0 ? clamp((card.offsetLeft - 80) / range, 0, 1) : 0
    window.scrollTo({ top: s.offsetTop + p * total, behavior: 'auto' })
  }

  return (
    <section id="projects" className="pin" ref={sec}>
      <div className="pin__sticky" ref={sticky}>
        <div className="container container--wide pin__head">
          <SectionHeader label="Selected work" title="Projects" />
          <div className="pin__meter mono" aria-hidden="true">
            <span><b ref={count}>01</b> / {String(projects.length).padStart(2, '0')}</span>
            <i><u ref={bar} /></i>
          </div>
        </div>

        <div className="pin__track" ref={track}>
          {projects.map((p, i) => (
            <article className="pcard" key={p.title} data-spot onFocus={onFocus}>
              <div className="pcard__media" data-cursor={p.live ? 'Open' : undefined}>
                {p.live ? (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.title}`} tabIndex={-1} className="pcard__cover">
                    {p.image ? <img src={p.image} alt="" width="1280" height="960" loading="lazy" /> : <Placeholder p={p} />}
                  </a>
                ) : (
                  <div className="pcard__cover">
                    {p.image ? <img src={p.image} alt={`${p.title}, home screen`} width="1280" height="960" loading="lazy" /> : <Placeholder p={p} />}
                  </div>
                )}
                <span className="pcard__num">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="pcard__body">
                <p className="pcard__tech mono">{p.tech.join(' / ')}</p>
                <h3>{p.title}</h3>
                <p className="pcard__desc">{p.description}</p>
                {(p.role || p.outcome) && (
                  <dl className="pcard__meta">
                    {p.role && (
                      <div>
                        <dt className="mono">Role</dt>
                        <dd>{p.role}</dd>
                      </div>
                    )}
                    {p.outcome && (
                      <div>
                        <dt className="mono">Outcome</dt>
                        <dd>{p.outcome}</dd>
                      </div>
                    )}
                  </dl>
                )}
                <ul className="tags tags--sm" aria-label="Highlights">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                {(p.live || p.github) && (
                  <div className="pcard__links">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn--ember btn--sm" aria-label={`View project: ${p.title}`}>
                        View project
                        <Icon name="arrowUpRight" size={16} />
                      </a>
                    )}
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--sm" aria-label={`${p.title} on GitHub`}>
                        <Icon name="github" size={16} />
                        GitHub
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}

          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="pin__end" data-cursor="Go">
            <span className="serif">More on</span>
            <strong>GitHub</strong>
            <Icon name="arrowUpRight" size={40} />
          </a>
        </div>
      </div>
    </section>
  )
}

function Placeholder({ p }) {
  return (
    <div className="pcard__placeholder" aria-hidden="true">
      <Icon name={p.placeholder?.icon || 'code'} size={44} />
      <span>{p.placeholder?.label}</span>
    </div>
  )
}
