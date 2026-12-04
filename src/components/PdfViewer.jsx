import { useEffect, useRef, useState } from 'react'
import * as pdfjsLib from 'pdfjs-dist'
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import './PdfViewer.css'

pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc

export default function PdfViewer({ title, file, onClose }) {
  const hostRef = useRef(null)
  const [status, setStatus] = useState('loading')

  // Draw every page onto a canvas (no PDF toolbar, so no download/print button)
  useEffect(() => {
    let cancelled = false
    const host = hostRef.current
    host.innerHTML = ''
    setStatus('loading')
    const dpr = window.devicePixelRatio || 1
    const task = pdfjsLib.getDocument(file)

    task.promise
      .then(async (pdf) => {
        const width = Math.min(host.clientWidth, 900)
        for (let n = 1; n <= pdf.numPages; n++) {
          if (cancelled) return
          const page = await pdf.getPage(n)
          const base = page.getViewport({ scale: 1 })
          const scale = width / base.width
          const vp = page.getViewport({ scale: scale * dpr })
          const canvas = document.createElement('canvas')
          canvas.width = vp.width
          canvas.height = vp.height
          canvas.style.width = `${width}px`
          canvas.style.height = `${vp.height / dpr}px`
          host.appendChild(canvas)
          await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise
        }
        if (!cancelled) setStatus('ready')
      })
      .catch(() => !cancelled && setStatus('error'))

    return () => {
      cancelled = true
      task.destroy()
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