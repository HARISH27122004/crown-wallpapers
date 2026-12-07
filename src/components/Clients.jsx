
import './Clients.css'

const clients = [
  'Indian Institute of Information Technology',
  '#TAG Restaurants',
  'Perfect Academy',
  'GRT Jewellery',
  'Asayaa Green Land',
  'Rupigaa Travels',
  'Cathy Events',
  'Aaruthuran Land Developers',
  'Shri Sairam Patashala',
  'AGS Home Interiors',
  'Attain Design Interiors',
  'North West Interiors',
  'Actor ArunKumar',
  'Jeppiaar University',
]

export default function Clients() {
  const items = [...clients, ...clients]

  return (
    <section className="clients" id="clients">
      <div className="container clients-heading">
        <p>OUR CLIENTS</p>
        <h2 className="section-title">Trusted by Great Names</h2>
        <hr className="section-rule" />
        <span>
          Proud to be associated with businesses and institutions.
        </span>
      </div>

      <div className="clients-marquee">
        <div className="clients-track">
          {items.map((name, index) => (
            <div className="client-item" key={`${name}-${index}`}>
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
