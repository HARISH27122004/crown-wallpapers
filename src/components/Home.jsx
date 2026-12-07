
import './Home.css'

export default function Home() {
  return (
    <section id="home" className="home">
      <div className="container home-grid">

        {/* Hero Content */}
        <div className="home-text">
          <p className="home-years">
            30+ years of experience
          </p>

          <h1>
            Wallpapers made for the walls you live with.
          </h1>

          <p className="home-lead">
            Custom made wallpapers, window blinds, carpets and rugs,
            chosen, measured and fitted by one team in Chromepet, Chennai.
          </p>

          <div className="home-actions">
            <a href="#contact" className="btn btn-solid">
              Get a free quote
            </a>

            <a href="#services" className="btn btn-line">
              See our services
            </a>
          </div>
        </div>

        {/* Hero Interior Image */}
        <div className="home-visual">
          <img
            src="/crown-wallpapers-hero.webp"
            alt="Luxury living room with designer wallpaper, window blinds and custom rugs"
            className="home-interior-image"
            fetchPriority="high"
          />
        </div>

      </div>
    </section>
  )
}
