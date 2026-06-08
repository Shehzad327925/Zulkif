import heroPhoto from '../assets/Zulkif De-saturated canva image (No BG) 1.png'

function ArrowIcon() {
  return (
    <svg
      width="16" height="16" viewBox="0 0 16 16"
      fill="none" aria-hidden="true"
    >
      <path
        d="M3.5 12.5L12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5"
        stroke="#000000"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">

        {/* ── LEFT: Tagline + CTA ── */}
        <div className="hero-tagline-block">
          <p className="hero-tagline">
            Building modern, scalable, and digital experiences with clean code and thoughtful design.
          </p>
          <button className="btn-book" type="button">
            <span>Book A Free Call</span>
            <span className="arrow-circle">
              <ArrowIcon />
            </span>
          </button>
        </div>

        {/* ── RIGHT: B&W Hero Photo (sits above ZULKIF, anchored bottom) ── */}
        <img
          src={heroPhoto}
          alt="Zulkif Khan — Full Stack Developer"
          className="hero-photo"
        />

      </div>

      {/* ── BOTTOM: ZULKIF Giant Text (full-width, outside container) ── */}
      <div className="zulkif-container">
        <p className="zulkif-text" aria-label="Zulkif">ZULKIF</p>
      </div>

    </section>
  )
}
