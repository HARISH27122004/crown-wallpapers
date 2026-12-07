import { useState } from 'react'
import './Services.css'

// Put your photos in /public/services/ using these file names
const services = [
  ['Wallpapers', '/services/wallpapers.jpg', 'All types of wallpaper for living rooms, bedrooms, kids rooms and offices.'],
  ['Custom made wallpaper', '/services/custom-wallpaper.jpg', 'Your design, photo or artwork printed to the exact size of your wall.'],
  ['Wall coverings', '/services/wall-coverings.jpg', 'Textured and fabric-style wall coverings for a richer finish.'],
  ['Window blinds', '/services/blinds.jpg', 'All types of window blinds, made to fit your windows.'],
  ['Carpets', '/services/carpets.jpg', 'Carpets for rooms and offices, fitted neatly.'],
  ['Custom made carpets & rugs', '/services/custom-rugs.png', 'Carpets and rugs made in your size, colour and pattern.'],
]

function ServiceCard({ title, image, text }) {
  const [failed, setFailed] = useState(false)
  return (
    <article className="service">
      <div className="service-img">
        {failed ? (
          <span className="service-fallback">{title}</span>
        ) : (
          <img src={image} alt={title} loading="lazy" onError={() => setFailed(true)} />
        )}
      </div>
      <div className="service-body">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </article>
  )
}

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <h2 className="section-title">Our services</h2>
        <hr className="section-rule" />
        <div className="services-grid">
          {services.map(([title, image, text]) => (
            <ServiceCard key={title} title={title} image={image} text={text} />
          ))}
        </div>
        <div className="services-cta">
          <p>Not sure what suits your room?</p>
          <a href="#contact" className="btn btn-solid">Ask for a site visit</a>
        </div>
      </div>
    </section>
  )
}