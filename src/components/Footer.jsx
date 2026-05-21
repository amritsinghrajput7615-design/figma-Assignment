import './Footer.css'

const links = {
  Product: ['Features', 'Pricing', 'Roadmap', 'Changelog', 'Status'],
  Company: ['About', 'Blog', 'Careers', 'Press Kit', 'Contact'],
  Resources: ['Documentation', 'API Reference', 'Tutorials', 'Community', 'Support'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR', 'Security'],
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-icon">N</span>
              <span className="logo-text">Nexus</span>
            </div>
            <p className="footer-tagline">
              The all-in-one business platform that helps teams work smarter and grow faster.
            </p>
            <div className="social-links">
              {['𝕏', 'in', 'f', 'gh'].map((s, i) => (
                <a key={i} href="#" className="social-btn" aria-label="Social link">{s}</a>
              ))}
            </div>
          </div>

          <div className="footer-links-grid">
            {Object.entries(links).map(([group, items]) => (
              <div key={group} className="footer-col">
                <div className="footer-col-title">{group}</div>
                <ul>
                  {items.map(item => (
                    <li key={item}>
                      <a href="#">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copy">© 2025 Nexus Inc. All rights reserved.</div>
          <div className="footer-badges">
            <span className="badge-secure">🔒 SOC 2 Certified</span>
            <span className="badge-secure">🛡 GDPR Compliant</span>
            <span className="badge-secure">✓ ISO 27001</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
