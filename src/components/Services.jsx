import { useState, useRef, useEffect } from 'react'
import laptopImg from '../assets/laptop.png'

const SERVICES = [
  { id: 'graphic',    title: 'Graphic Design' },
  { id: 'packaging',  title: 'Packaging Design' },
  { id: 'wordpress',  title: 'Wordpress Development' },
  { id: 'custom',     title: 'Custom Software' },
  { id: 'software',   title: 'Software Development' },
]

function AccordionItem({ title, isOpen, onToggle }) {
  const bodyRef = useRef(null)

  useEffect(() => {
    const el = bodyRef.current
    if (!el) return
    if (isOpen) {
      el.style.maxHeight = el.scrollHeight + 'px'
      el.style.opacity = '1'
    } else {
      el.style.maxHeight = '0px'
      el.style.opacity = '0'
    }
  }, [isOpen])

  return (
    <div className={`svc-item${isOpen ? ' svc-item--open' : ''}`}>
      <button className="svc-header" onClick={onToggle}>
        <span className="svc-title">{title}</span>
        <span className="svc-arrow">→</span>
      </button>
      <div ref={bodyRef} className="svc-body">
        <div className="svc-images">
          {[0,1,2,3].map(i => (
            <img key={i} src={laptopImg} alt={`${title} ${i+1}`} className="svc-img" />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Services() {
  const [openId, setOpenId] = useState('graphic')

  return (
    <section className="services-section">

      <div className="services-wrapper">

        {/* Top row: heading left + button right */}
        <div className="services-top">
          <div className="services-left">
            <p className="services-eyebrow">My Services</p>
            <h2 className="services-heading">
              Services Designed to Move<br />You Forward Faster Today
            </h2>
            <p className="services-sub">
              I bring a premium and unique visual<br />
              direction that makes your brand stand out.
            </p>
          </div>
          <div className="services-right">
            <button className="btn-services-started">
              Get Started
              <span className="services-arrow-circle">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path d="M3.5 12.5L12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5"
                    stroke="#000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </button>
          </div>
        </div>

        {/* Accordion — full width below */}
        <div className="svc-list">
          {SERVICES.map(svc => (
            <AccordionItem
              key={svc.id}
              title={svc.title}
              isOpen={openId === svc.id}
              onToggle={() => setOpenId(openId === svc.id ? null : svc.id)}
            />
          ))}
        </div>

      </div>

    </section>
  )
}
