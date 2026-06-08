import frame113 from '../assets/Frame 113.png'

export default function Stats() {
  const stats = [
    { number: '2+', label: 'Years Experience' },
    { number: '30+', label: 'Projects\nCompleted' },
    { number: '10+', label: 'Happy Clients' },
    { number: '100%', label: 'Clients\nSatisfaction' }
  ]

  return (
    <section className="stats-section">
      <div className="stats-container">
        
        {/* Stats Cards */}
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <div key={i} className="stat-card">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="cta-section">
          <div className="cta-content" style={{ backgroundImage: `url(${frame113})` }}>
            <h2 className="cta-heading">
              Let's Built Something<br />
              Brilliant Together
            </h2>
            <button className="btn-cta">
              Let's Get Started
              <span className="cta-arrow-circle">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path d="M3.5 12.5L12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5"
                    stroke="#000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}
