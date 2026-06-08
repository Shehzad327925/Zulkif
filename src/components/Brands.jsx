import { useState } from 'react'
import frame43 from '../assets/Frame 43.png'
import frame44 from '../assets/Frame 44.png'
import img1    from '../assets/image 1.png'
import img2    from '../assets/image 2.png'
import img3    from '../assets/image3.png'
import img4    from '../assets/image 4.png'

const TAGLINE = 'Building modern, scalable, and digital experiences with clean code and thoughtful design.'

// Section 1: NO hover, NO arrows
const section1 = {
  id: 1,
  heading: <>Word Press &amp; Shopify Store <em>Development</em></>,
  images: [frame43, frame44],
  hasHover: false,
  hasArrows: false,
}

// Section 2: YES hover, YES arrows
const section2 = {
  id: 2,
  heading: <>Packaging &amp; Logo <em>Design</em></>,
  images: [frame43, frame44],
  hasHover: true,
  hasArrows: true,
}

// Section 3: NO hover, YES arrows
const section3 = {
  id: 3,
  heading: <>Custom Software <em>Development</em></>,
  images: [frame43, frame44],
  hasHover: false,
  hasArrows: true,
}

const sections = [section1, section2, section3]

// Static project card (no hover effect)
function StaticProjectCard({ src, alt }) {
  return (
    <div className="project-card">
      <img src={src} alt={alt} className="project-img" />
    </div>
  )
}

// Interactive project card (hover blur + overlay)
function InteractiveProjectCard({ src, alt }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="project-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={src}
        alt={alt}
        className="project-img"
        style={{
          filter: hovered ? 'blur(4px) brightness(0.5)' : 'none',
          transition: 'filter 0.3s ease',
        }}
      />
      {hovered && (
        <div className="project-overlay">
          <p className="project-overlay-text">{TAGLINE}</p>
        </div>
      )}
    </div>
  )
}

function ArrowBtn({ dir }) {
  return (
    <button className="proj-arrow" aria-label={dir === 'prev' ? 'Previous' : 'Next'}>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        {dir === 'prev'
          ? <path d="M12.5 15L7.5 10L12.5 5" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          : <path d="M7.5 5L12.5 10L7.5 15" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        }
      </svg>
    </button>
  )
}

export default function Brands() {
  return (
    <div style={{ background: '#000000' }}>

      {/* ── Logo Strip — NO hover effect ── */}
      <section className="brands-section">
        <div className="brands-logos">
          <img src={img1} alt="Global Education Campaign" className="brand-logo" />
          <img src={img2} alt="Dosti"                     className="brand-logo" />
          <img src={img3} alt="DSF Marketing"             className="brand-logo" />
          <img src={img4} alt="Zoue Tech"                 className="brand-logo" />
        </div>
      </section>

      {/* ── Project Sections ── */}
      {sections.map((sec) => (
        <section
          key={sec.id}
          className={`projects-section${sec.hasArrows ? ' has-separator' : ''}`}
        >
          <div className="projects-container">
            {sec.hasArrows && (
              <div className="proj-arrows">
                <ArrowBtn dir="prev" />
                <ArrowBtn dir="next" />
              </div>
            )}
            <h2 className="projects-heading">{sec.heading}</h2>
            <div className="projects-grid">
              {sec.images.map((img, i) => (
                sec.hasHover
                  ? <InteractiveProjectCard key={i} src={img} alt={`Project ${i + 1}`} />
                  : <StaticProjectCard key={i} src={img} alt={`Project ${i + 1}`} />
              ))}
            </div>
            {sec.hasArrows && (
              <div className="proj-arrows">
                <ArrowBtn dir="prev" />
                <ArrowBtn dir="next" />
              </div>
            )}
          </div>
        </section>
      ))}

    </div>
  )
}
