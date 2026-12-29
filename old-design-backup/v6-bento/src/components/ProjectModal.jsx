import { useEffect, useRef } from 'react'
import Icon from './Icon'

// Full case-study popup for one project. Esc or a click outside closes it; focus is kept inside while open.
export default function ProjectModal({ project: p, index, total, onClose }) {
  const dialog = useRef(null)
  const closeBtn = useRef(null)

  useEffect(() => {
    const previous = document.activeElement
    document.body.classList.add('menu-open')
    closeBtn.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
      } else if (e.key === 'Tab') {
        const items = [...dialog.current.querySelectorAll('a[href], button:not([disabled])')]
        if (!items.length) return
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey, true)
    return () => {
      document.removeEventListener('keydown', onKey, true)
      document.body.classList.remove('menu-open')
      previous?.focus?.()
    }
  }, [onClose])

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" ref={dialog}>
        <button type="button" className="modal__close" onClick={onClose} ref={closeBtn} aria-label="Close case study">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <div className="modal__media">
          {p.image ? (
            <img src={p.image} alt={`${p.title}, home screen`} width="1280" height="960" />
          ) : (
            <div className="pcard__placeholder" aria-hidden="true">
              <Icon name={p.placeholder?.icon || 'code'} size={52} />
              <span>{p.placeholder?.label}</span>
            </div>
          )}
        </div>

        <div className="modal__body">
          <p className="mono modal__eyebrow">
            Case study {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </p>
          <h3 id="modal-title">{p.title}</h3>

          <section>
            <h4 className="mono">Overview</h4>
            <p>{p.details || p.description}</p>
          </section>

          {(p.role || p.outcome) && (
            <dl className="modal__facts">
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

          <section>
            <h4 className="mono">Key features</h4>
            <ul className="modal__list">
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </section>

          <section>
            <h4 className="mono">Tech stack</h4>
            <ul className="tags">
              {p.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>

          <div className="modal__links">
            {p.live && (
              <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn--ember">
                View live project
                <Icon name="arrowUpRight" size={18} />
              </a>
            )}
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                <Icon name="github" size={18} />
                Source code
              </a>
            )}
            {!p.live && !p.github && <p className="muted">No public link yet for this project.</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
