import personImg from '../assets/Zulkif De-saturated canva image (No BG) 1.png'
import zoueTechLogo from '../assets/ZoueTech.png'

export default function About() {
  const experiences = [
    {
      company: 'Zous Tech',
      role: 'Custom Word press Development',
      period: 'Nov 2020 - Present • 4 months',
      location: 'Peshawar, Pakistan • On-site'
    },
    {
      company: 'Zous Tech',
      role: 'Custom Word press Development',
      period: 'Nov 2020 - Present • 4 months',
      location: 'Peshawar, Pakistan • On-site'
    },
    {
      company: 'Zous Tech',
      role: 'Custom Word press Development',
      period: 'Nov 2020 - Present • 4 months',
      location: 'Peshawar, Pakistan • On-site'
    }
  ]

  return (
    <section className="about-section">
      <div className="about-container">
        
        {/* Left content */}
        <div className="about-left">
          <p className="about-eyebrow">About Me +</p>
          <h2 className="about-heading">Who Am I..?</h2>
          <p className="about-description">
            I design clean and impactful digital products that<br />
            help brands build trust, attract attention, and<br />
            grow with confidence. My goal is to create<br />
            experiences that feel simple, modern,<br />
            and unforgettable.
          </p>

          {/* Experience cards */}
          <div className="exp-cards">
            {experiences.map((exp, i) => (
              <div key={i} className="exp-card">
                <div className="exp-logo">
                  <img src={zoueTechLogo} alt="Zoue Tech" className="exp-logo-img" />
                </div>
                <div className="exp-details">
                  <h3 className="exp-role">{exp.role}</h3>
                  <p className="exp-company">{exp.company} • Present</p>
                  <p className="exp-period">{exp.period}</p>
                  <p className="exp-location">{exp.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right photo */}
        <div className="about-right">
          <img src={personImg} alt="Zulkif Khan" className="about-photo" />
        </div>

      </div>
    </section>
  )
}
