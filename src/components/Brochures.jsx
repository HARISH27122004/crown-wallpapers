import { lazy, Suspense, useState } from 'react'
import { BROCHURES } from './brochureData.js'
import './Brochures.css'

// Loaded as a separate chunk so the first page load stays light
const PdfViewer = lazy(() => import('./PdfViewer.jsx'))

function BrochureCard({ title, text, image, onOpen }) {
  const [failed, setFailed] = useState(false)
  return (
    <button type="button" className="brochure" onClick={onOpen} aria-label={`View ${title} brochure`}>
      <div className="brochure-cover">
        {failed ? (
          <span className="brochure-fallback">{title}</span>
        ) : (
          <img src={image} alt="" loading="lazy" onError={() => setFailed(true)} />
        )}
      </div>
      <div className="brochure-body">
        <h3>{title}</h3>
        <p>{text}</p>
        <span className="brochure-dl">View brochure</span>
      </div>
    </button>
  )
}

export default function Brochures() {
  const [active, setActive] = useState(null)

  return (
    <section id="brochures" className="brochures">
      <div className="container">
        <h2 className="section-title">Brochures</h2>
        <hr className="section-rule" />
        <p className="brochures-intro">View a brochure to browse our designs, then call us to book a visit.</p>
        <div className="brochure-list">
          {BROCHURES.map(([title, text, file, image]) => (
            <BrochureCard
              key={title}
              title={title}
              text={text}
              image={image}
              onOpen={() => setActive({ title, file })}
            />
          ))}
        </div>
      </div>
      {active && (
        <Suspense fallback={null}>
          <PdfViewer title={active.title} file={active.file} onClose={() => setActive(null)} />
        </Suspense>
      )}
    </section>
  )
}