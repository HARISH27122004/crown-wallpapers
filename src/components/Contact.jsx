import './Contact.css'

const EMAIL = 'rsureshresponsive@gmail.com'
const ADDRESS =
  'New No.24, Old No.18, Malavika Apartment, S6, 2nd Floor, Sankarlal Jain Street, Nehru Nagar, Chromepet, Post: Chromepet, District: Kancheepuram, Tamil Nadu – 600044.'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container contact-grid">
        <div className="contact-intro">
          <h2 className="section-title">Contact us</h2>
          <hr className="section-rule" />
          <p className="contact-name">R. Suresh</p>
          <p className="contact-lead">
            Call, message or visit us to choose a wallpaper, blind or carpet, or to book a site visit.
          </p>
          <div className="contact-actions">
            <a href="tel:+919791187649" className="btn btn-solid">Call now</a>
            <a
              href="https://wa.me/919791187649"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <ul className="contact-card">
          <li>
            <b>Phone</b>
            <span>
              <a href="tel:+919791187649">97911 87649</a>
              <br />
              <a href="tel:+919381034929">93810 34929</a>
            </span>
          </li>
          <li>
            <b>Email</b>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </li>
          <li>
            <b>Address</b>
            <span>{ADDRESS}</span>
          </li>
        </ul>
      </div>
    </section>
  )
}