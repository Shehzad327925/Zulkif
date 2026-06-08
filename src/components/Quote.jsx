import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import orbImg from '../assets/Group 17 (1).png'

gsap.registerPlugin(ScrollTrigger)

export default function Quote() {
  const sectionRef = useRef(null)
  const orbRef     = useRef(null)
  const textRef    = useRef(null)
  const stripesRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {

      const stripes = stripesRef.current.querySelectorAll('.quote-stripe')

      // ── Fan scrub: stripes open like a fan — no movement, just opacity
      // staggered left to right, each stripe fades in place
      gsap.fromTo(stripes,
        { opacity: 0 },
        {
          opacity: 1,
          ease: 'none',
          stagger: {
            each: 0.1,
            from: 'start', // left to right
          },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            end: 'top 20%',
            scrub: 1,
          },
        }
      )

      // ── Orb: fade + scale in place (no x/y movement)
      gsap.fromTo(orbRef.current,
        { opacity: 0, scale: 0.5 },
        {
          opacity: 1,
          scale: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'top 30%',
            scrub: 1.5,
          },
        }
      )

      // ── Text: fade in place (no x/y movement)
      gsap.fromTo(textRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 55%',
            end: 'top 15%',
            scrub: 1,
          },
        }
      )

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="quote-section">

      {/* Vertical stripes — fan reveal in place, left to right */}
      <div ref={stripesRef} className="quote-stripes" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} className="quote-stripe" />
        ))}
      </div>

      <div className="quote-container">
        {/* Content — stays in place */}
        <div className="quote-content">
          <img
            ref={orbRef}
            src={orbImg}
            alt="Orb"
            className="orb-img"
          />
          <p ref={textRef} className="quote-text">
            "6 years making client brands<br />
            valuable. and yours can be next"
          </p>
        </div>
      </div>

    </section>
  )
}
