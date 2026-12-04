import { useState } from 'react'
import PdfViewer from './PdfViewer.jsx'
import './Brochures.css'

// Put your PDF files in /public/brochures/ with these file names
const brochures = [
  ['Wallpaper catalogue', 'Designs and colours for every room.', '/brochures/wallpapers.pdf'],
  ['Window blinds', 'Blind types, fabrics and colours.', '/brochures/blinds.pdf'],
  ['Carpets & rugs', 'Carpet and custom rug options.', '/brochures/carpets-rugs.pdf'],
]

export default function Brochures() {
  const [active, setActive] = useState(null)

  return (
    <section id="brochures" className="brochures">
      <div className="container">
        <h2 className="section-title">Brochures</h2>
        <hr className="section-rule" />
        <p className="brochures-intro">View a brochure to browse our designs, then call us to book a visit.</p>
        <div className="brochure-list">
          {brochures.map(([title, text, file]) => (
            <button
              type="button"
              key={title}
              className="brochure"
              onClick={() => setActive({ title, file })}
              aria-label={`View ${title} brochure`}
            >
              <div className="brochure-cover"><span>{title}</span></div>
              <div className="brochure-body">
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="brochure-dl">View brochure</span>
              </div>
            </button>
          ))}
        </div>
      </div>
      {active && <PdfViewer title={active.title} file={active.file} onClose={() => setActive(null)} />}
    </section>
  )
}