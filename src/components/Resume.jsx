import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/content'
import Icon from './Icon'
import SectionHeader from './SectionHeader'

// Shows the resume on the page. Phone browsers (Android in particular) cannot display a PDF inside a page,
// so pdf.js draws each page onto a canvas instead. It loads only when the section comes near the screen.
export default function Resume() {
  const section = useRef(null)
  const pagesRef = useRef(null)
  const [state, setState] = useState('idle') // idle | loading | ready | error

  useEffect(() => {
    const el = section.current
    let cancelled = false
    let doc = null

    const load = async () => {
      setState('loading')
      try {
        const pdfjs = await import('pdfjs-dist/legacy/build/pdf.min.mjs')
        const { default: workerSrc } = await import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url')
        pdfjs.GlobalWorkerOptions.workerSrc = workerSrc
        doc = await pdfjs.getDocument({ url: profile.resume }).promise
        const holder = pagesRef.current
        if (cancelled || !holder) return
        holder.replaceChildren()
        // Draw sharp enough for the widest the viewer gets, at the screen's pixel density.
        const target = Math.min(holder.clientWidth || 860, 860) * Math.min(window.devicePixelRatio || 1, 2.5)
        for (let n = 1; n <= doc.numPages; n++) {
          const page = await doc.getPage(n)
          if (cancelled) return
          const base = page.getViewport({ scale: 1 })
          const viewport = page.getViewport({ scale: target / base.width })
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
    }

    let io
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return
          io.disconnect()
          load()
        },
        { rootMargin: '800px 0px' },
      )
      io.observe(el)
    } else {
      load()
    }

    return () => {
      cancelled = true
      io?.disconnect()
      doc?.destroy()
    }
  }, [])

  return (
    <section id="resume" className="section" ref={section}>
      <div className="container container--wide">
        <SectionHeader label="Data file" title="Resume">
          <p className="section-lead">Read it right here, or keep a copy.</p>
        </SectionHeader>

        <div className="resume__actions">
          <a href={profile.resume} download className="btn btn--ember">
            <Icon name="download" size={18} />
            Download PDF
          </a>
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
            Open in new tab
            <Icon name="arrowUpRight" size={18} />
          </a>
        </div>

        <div className="resume__viewer">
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
        </div>
      </div>
    </section>
  )
}
