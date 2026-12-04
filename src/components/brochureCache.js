import * as pdfjsLib from 'pdfjs-dist'
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { BROCHURES } from './brochureData.js'

pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc

const cache = new Map()

// Returns the cached brochure, and starts loading it if nobody has yet
export function getBrochure(file) {
  if (cache.has(file)) return cache.get(file)

  const entry = { canvases: [], done: false, error: false, listeners: new Set() }
  const emit = () => entry.listeners.forEach((fn) => fn())

  entry.promise = (async () => {
    try {
      const pdf = await pdfjsLib.getDocument(file).promise
      const cssWidth = Math.min(window.innerWidth, 900)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      for (let n = 1; n <= pdf.numPages; n++) {
        const page = await pdf.getPage(n)
        const base = page.getViewport({ scale: 1 })
        const vp = page.getViewport({ scale: (cssWidth / base.width) * dpr })
        const canvas = document.createElement('canvas')
        canvas.width = vp.width
        canvas.height = vp.height
        await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise
        entry.canvases.push(canvas)
        emit() // the viewer shows each page the moment it is ready
      }
    } catch {
      entry.error = true
    }
    entry.done = true
    emit()
  })()

  cache.set(file, entry)
  return entry
}

// Loads all brochures one after another so they don't slow each other down
export async function preloadBrochures() {
  for (const [, , file] of BROCHURES) {
    await getBrochure(file).promise
  }
}