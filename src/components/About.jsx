import './About.css'

const points = [
  ['20+ years', 'Two decades of fitting wallpapers and furnishings in homes, shops and offices.'],
  ['Made to your size', 'Custom wallpaper printed to your wall, in your colours and design.'],
  ['One team, start to finish', 'Choosing, measuring, supplying and fitting by the same people.'],
]

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container about-grid">
        <div>
          <h2 className="section-title">About Crown Wallpapers</h2>
          <hr className="section-rule" />
          <p>
            Crown Wallpapers has been crafting wallpapers for beautiful spaces for more than 20 years.
            Led by R. Suresh from our showroom in Chromepet, we help families and businesses across Chennai
            dress their walls and windows.
          </p>
          <p>
            Bring us a room, a mood or a photograph. We will help you pick from our collection or make a
            wallpaper just for you, then match it with blinds, carpets and rugs so the whole space belongs together.
          </p>
        </div>
        <ul className="about-points">
          {points.map(([t, d]) => (
            <li key={t}><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
