import { useEffect, useRef, useState } from 'react'
import { getBrochure } from './brochureCache.js'
import './PdfViewer.css'

export default function PdfViewer({ title, file, onClose }) {
  const hostRef = useRef(null)
  const [status, setStatus] = useState('loading')

  // Show the ready pages now, and add the rest as they finish
  useEffect(() => {
    const host = hostRef.current
    const entry = getBrochure(file)
    let shown = 0

    const sync = () => {
      while (shown < entry.canvases.length) host.appendChild(entry.canvases[shown++])
      if (shown > 0) setStatus('ready')
      else if (entry.done) setStatus('error')
      else setStatus('loading')
    }

    sync()
    entry.listeners.add(sync)
    return () => {
      entry.listeners.delete(sync)
      host.replaceChildren() // pages stay in the cache for the next open
    }
  }, [file])

  // Close with Escape, lock page scroll while open
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <div className="pdf-overlay" role="dialog" aria-modal="true" aria-label={`${title} brochure`}>
      <div className="pdf-bar">
        <h3>{title}</h3>
        <button type="button" className="pdf-close" onClick={onClose} aria-label="Close brochure">
          Close
        </button>
      </div>
      <div
        className="pdf-scroll"
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
      >
        {status === 'loading' && <p className="pdf-msg">Loading brochure…</p>}
        {status === 'error' && (
          <p className="pdf-msg">This brochure could not be opened. Please call us and we will share it.</p>
        )}
        <div ref={hostRef} className="pdf-pages" />
      </div>
    </div>
  )
}