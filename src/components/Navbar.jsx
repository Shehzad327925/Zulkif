import { useState } from 'react'
import logoPill   from '../assets/Frame 230,logo.png'
import logoCenter from '../assets/zulkif-logo 1.png'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <nav className="navbar">

        {/* LEFT — Logo pill: circular photo + "Zulkif Khan" text */}
        <a href="#" className="logo-pill">
          {/* Show only the circular photo portion of the image */}
          <img
            src={logoPill}
            alt="Zulkif Khan"
            style={{
              height: '34px',
              width: '34px',
              borderRadius: '50%',
              objectFit: 'cover',
              objectPosition: 'left center',
              display: 'block',
              flexShrink: 0,
            }}
          />
          {/* Real text — correct spelling */}
          <span style={{
            fontFamily: "'DM Mono', monospace",
            fontWeight: 400,
            fontSize: '14px',
            color: '#ffffff',
            whiteSpace: 'nowrap',
            letterSpacing: '0.01em',
          }}>
            Zulkif Khan
          </span>
        </a>

        {/* CENTER — My Projects | 7K Logo | Services */}
        <div className="nav-center">
          <a href="#projects" className="nav-link">My Projects</a>
          <img
            src={logoCenter}
            alt="7K Logo"
            style={{ height: '36px', objectFit: 'contain', display: 'block' }}
          />
          <a href="#services" className="nav-link">Services</a>
        </div>

        {/* RIGHT — Get Started button + hamburger (mobile only) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button className="btn-get-started">Get Started</button>
          <button
            className="hamburger"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(o => !o)}
          >
            <span style={{ transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
            <span style={{ opacity: menuOpen ? 0 : 1 }} />
            <span style={{ transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
          </button>
        </div>

      </nav>

      {/* Mobile dropdown */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <a href="#projects" className="nav-link" onClick={() => setMenuOpen(false)}>My Projects</a>
        <img src={logoCenter} alt="7K Logo" style={{ height: '36px', objectFit: 'contain' }} />
        <a href="#services" className="nav-link" onClick={() => setMenuOpen(false)}>Services</a>
        <button className="btn-get-started" style={{ marginTop: '8px' }}>Get Started</button>
      </div>
    </>
  )
}
