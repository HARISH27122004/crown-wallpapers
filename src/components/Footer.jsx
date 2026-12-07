
import './Footer.css'

const CIRCLE_DESIGNS_URL =
  'https://www.google.com/maps/place/Circle+Designs,+Sharmila+Street,+near+KFC,+Kamakshi+Colony,+Chromepet,+Tambaram+Sanatorium,+Chennai,+Tamil+Nadu+600047/data=!4m2!3m1!1s0x436aaad40a82ad1f:0xbed1f82f0c59fccc?utm_source=mstt_1&entry=gps&coh=192189&g_ep=CAESCjExLjE0MS4xMDIYACDXggMqbCw5NDIyMzI5OSw5NDIxNjQxMyw5NDIxMjQ5Niw5NDIwNzM5NCw5NDIwNzUwNiw5NDIwODUwNiw5NDIxNzUyMyw5NDIxODY1Myw0NzA4NzExOCw5NDIxMzIwMEICSU4%3D'

export default function Footer({ onImageCreditsClick }) {
  return (
    <footer className="footer">

      <div className="container footer-grid">

        {/* Brand */}
        <div className="footer-brand">
          <img
            src="/logo.png"
            alt="Crown Wallpapers"
            className="footer-logo"
          />

          <p>Crafting Wallpapers for Beautiful Spaces</p>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Call or write</h3>

          <a href="tel:+919791187649">
            97911 87649
          </a>

          <a href="tel:+919381034929">
            93810 34929
          </a>

          <a href="mailto:rsureshresponsive@gmail.com">
            rsureshresponsive@gmail.com
          </a>

          <p>Chromepet, Chennai – 600044</p>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="container footer-bottom">

        <p>
          © {new Date().getFullYear()} Crown Wallpapers. All rights reserved.
        </p>

        <div className="footer-bottom-links">

          {/* Image Credits */}
          <a
            href="/image-credits"
            className="footer-legal-link"
            onClick={onImageCreditsClick}
          >
            Image Credits & Disclaimer
          </a>

          {/* Developer Credit */}
          <a
            href={CIRCLE_DESIGNS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-credit"
          >
            Designed and Developed by{' '}
            <strong>Circle Designs</strong>
          </a>

        </div>

      </div>

    </footer>
  )
}
