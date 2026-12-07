
import './Clients.css'

const clients = [
  { name: 'IIITDM', image: '/clients-logo/iiit.png' },
  // { name: 'TAG Restaurants', image: '/clients-logo/imgs/logo-2.png' },
  // { name: 'Perfect Academy', image: '/clients-logo/imgs/logo-3.png' },
  { name: 'GRT Jewellery', image: '/clients-logo/grt.png' },
  // { name: 'Asayaa Green Land', image: '/clients-logo/imgs/logo-5.png' },
  // { name: 'Rupigaa Travels', image: '/clients-logo/imgs/logo-6.png' },
  { name: 'Cathy Events', image: '/clients-logo/cathy-events.webp' },
  { name: 'Aaruthran Land Developers', image: '/clients-logo/aaruthran-land.jpg' },
  { name: 'Shri Sairam', image: '/clients-logo/shri-sairam.jpg' },
  { name: 'AGS Home Interiors', image: '/clients-logo/ags-home.png' },
  { name: 'Attain Desire Interiors', image: '/clients-logo/attain-desire.jpg' },
  { name: 'North West Interiors', image: '/clients-logo/northwest-interiors.jpg' },
  // { name: 'Residential Projects', image: '/clients-logo/imgs/logo-13.png' },
  { name: 'Jeppiaar University', image: '/clients-logo/jeppiaar-university.png'}
]

function LogoGroup({ hidden = false }) {
  return (
    <div className="clients-logo-group" aria-hidden={hidden}>
      {clients.map((client) => (
        <div className="client-logo" key={client.name}>
          <img
            src={client.image}
            alt={hidden ? '' : client.name}
            loading="lazy"
          />
        </div>
      ))}
    </div>
  )
}

export default function Clients() {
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
          <LogoGroup />
          <LogoGroup hidden />
        </div>
      </div>
    </section>
  )
}
