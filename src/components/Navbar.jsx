
import { useState } from 'react'
import './Navbar.css'

const links = [
  ['home', 'Home'],
  ['about', 'About'],
  ['services', 'Services'],
  ['brochures', 'Brochures'],
  ['contact', 'Contact']
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="nav">
      <div className="nav-inner">

        {/* Logo - Extreme Left */}
        <a
          href="#home"
          className="nav-logo"
          aria-label="Crown Wallpapers home"
        >
          <img src="/logo.png" alt="Crown Wallpapers" />
        </a>

        {/* Mobile Menu */}
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>

        {/* Navigation Links */}
        <nav className={`nav-links ${open ? 'is-open' : ''}`}>
          {links.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>

      </div>
    </header>
  )
}
