import { useState } from 'react'
import zulkifImg from '../assets/Zulkif.png'

export default function Footer() {
  const [email, setEmail] = useState('')

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Top row */}
        <div className="footer-top">

          {/* Left — newsletter */}
          <div className="footer-newsletter">
            <p className="footer-newsletter-text">
              Add Text Con Here and then<br />
              see the magic here
            </p>
            <div className="footer-form">
              <input
                type="email"
                placeholder="Enter Your Email......"
                className="footer-input"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
              <button className="footer-submit">SUBMIT</button>
            </div>
          </div>

          {/* Middle — My Services */}
          <div className="footer-col">
            <h4 className="footer-col-title">MY Services</h4>
            <ul className="footer-links">
              <li>Web Design Packages</li>
              <li>Ecommerce Web Design</li>
              <li>Website Hosting</li>
              <li>Website Maintenance</li>
              <li>Request Free Quote</li>
            </ul>
          </div>

          {/* Middle — SEO Services */}
          <div className="footer-col">
            <h4 className="footer-col-title">SEO Services</h4>
            <ul className="footer-links">
              <li>SEO Services</li>
              <li>SEO For Tradesmen</li>
              <li>SEO For Plumbers</li>
              <li>Wordpress SEO</li>
            </ul>
          </div>

          {/* Right — Support */}
          <div className="footer-col">
            <h4 className="footer-col-title">Support</h4>
            <ul className="footer-links">
              <li>Terms &amp; Conditions</li>
              <li>Privacy Policy</li>
              <li>Cookie Policy</li>
              <li>Help Center</li>
            </ul>
          </div>

        </div>

        {/* Bottom — Zulkif image */}
        <div className="footer-bottom">
          <img src={zulkifImg} alt="Zulkif" className="footer-logo-img" />
        </div>

      </div>
    </footer>
  )
}
