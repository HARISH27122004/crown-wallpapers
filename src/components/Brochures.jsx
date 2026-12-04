import './Brochures.css'

// Put your PDF files in /public/brochures/ with these file names
const brochures = [
  ['Wallpaper catalogue', 'Designs and colours for every room.', '/brochures/wallpapers.pdf'],
  ['Window blinds', 'Blind types, fabrics and colours.', '/brochures/blinds.pdf'],
  ['Carpets & rugs', 'Carpet and custom rug options.', '/brochures/carpets-rugs.pdf'],
]

export default function Brochures() {
  return (
    <section id="brochures" className="brochures">
      <div className="container">
        <h2 className="section-title">Brochures</h2>
        <hr className="section-rule" />
        <p className="brochures-intro">Download a brochure to browse at home, then call us to book a visit.</p>
        <div className="brochure-list">
          {brochures.map(([title, text, file]) => (
            <a key={title} className="brochure" href={file} download>
              <div className="brochure-cover"><span>{title}</span></div>
              <div className="brochure-body">
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="brochure-dl">Download PDF</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
