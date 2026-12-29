import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { profile } from '../data/content'
import Icon from './Icon'

// Resume pop-up, opened by the hero's Resume button (or the terminal) through the 'portfolio:resume' event.
// Phone browsers cannot show a PDF inside a page, so pdf.js draws each page onto a canvas.
export default function ResumeViewer() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const show = () => setOpen(true)
    window.addEventListener('portfolio:resume', show)
    return () => window.removeEventListener('portfolio:resume', show)
  }, [])

  return open ? createPortal(<ResumeModal onClose={() => setOpen(false)} />, document.body) : null
}

function ResumeModal({ onClose }) {
  const dialog = useRef(null)
  const closeBtn = useRef(null)
  const pagesRef = useRef(null)
  const [state, setState] = useState('loading') // loading | ready | error

  // Focus, Esc to close, keep Tab inside, lock page scroll.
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

  // Draw the pages.
  useEffect(() => {
    let cancelled = false
    let doc = null
    ;(async () => {
      try {
        const pdfjs = await import('pdfjs-dist/legacy/build/pdf.min.mjs')
        const { default: workerSrc } = await import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url')
        pdfjs.GlobalWorkerOptions.workerSrc = workerSrc
        doc = await pdfjs.getDocument({ url: profile.resume }).promise
        const holder = pagesRef.current
        if (cancelled || !holder) return
        holder.replaceChildren()
        const target = Math.min(holder.clientWidth || 860, 860) * Math.min(window.devicePixelRatio || 1, 2.5)
        for (let n = 1; n <= doc.numPages; n++) {
          const page = await doc.getPage(n)
          if (cancelled) return
          const viewport = page.getViewport({ scale: target / page.getViewport({ scale: 1 }).width })
          const canvas = document.createElement('canvas')
          canvas.className = 'resume__page'
          canvas.width = Math.round(viewport.width)
          canvas.height = Math.round(viewport.height)
          canvas.setAttribute('role', 'img')
          canvas.setAttribute('aria-label', `Resume of ${profile.name}, page ${n} of ${doc.numPages}`)
          holder.append(canvas)
          await page.render({ canvas, viewport }).promise
        }
        if (!cancelled) setState('ready')
      } catch (err) {
        console.error('Resume preview failed', err)
        if (!cancelled) setState('error')
      }
    })()
    return () => {
      cancelled = true
      doc?.destroy()
    }
  }, [])

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal resume-modal" role="dialog" aria-modal="true" aria-labelledby="resume-title" ref={dialog}>
        <div className="resume-modal__bar">
          <h3 id="resume-title" className="mono">Resume / {profile.name}</h3>
          <button type="button" className="modal__close resume-modal__close" onClick={onClose} ref={closeBtn} aria-label="Close resume">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div className="resume-modal__body">
          <div className="resume__pages" ref={pagesRef} />
          {state !== 'ready' && (
            <p className="resume__status mono" role="status">
              {state === 'error' ? (
                <>
                  The preview could not load here.{' '}
                  <a href={profile.resume} target="_blank" rel="noopener noreferrer">
                    Open the resume
                  </a>
                </>
              ) : (
                'Loading resume…'
              )}
            </p>
          )}
          <div className="resume-modal__end">
            <a href={profile.resume} download className="btn btn--ember">
              <Icon name="download" size={18} />
              Download resume
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
