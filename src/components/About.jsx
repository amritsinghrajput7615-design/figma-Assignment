import './About.css'

const team = [
  { name: 'Sarah Chen', role: 'CEO & Co-founder', color: '#3D45A0' },
  { name: 'Marcus Obi', role: 'CTO', color: '#FF5C35' },
  { name: 'Priya Nair', role: 'Head of Design', color: '#FFD600' },
  { name: 'James Wu', role: 'VP of Sales', color: '#22c55e' },
]

const values = [
  { icon: '🎯', title: 'Customer First', desc: 'Every decision starts with how it impacts the people who use our product every day.' },
  { icon: '⚡', title: 'Move Fast', desc: 'We ship, learn, and iterate. Speed is a competitive advantage we take seriously.' },
  { icon: '🔒', title: 'Trust & Safety', desc: 'Security and privacy are not afterthoughts — they\'re baked into everything we build.' },
  { icon: '🌍', title: 'Global Reach', desc: 'Our platform supports 40+ languages and teams across 180 countries worldwide.' },
]

export default function About() {
  return (
    <>
      <section id="about" className="about">
        <div className="container about-inner">
          <div className="about-text">
            <span className="section-label">About Us</span>
            <h2 className="about-title">We're on a Mission to Simplify Business</h2>
            <p className="about-para">
              Founded in 2019, Nexus was built by a team of operators who were frustrated with
              fragmented tools that didn't talk to each other. We set out to build the operating system
              for modern businesses — one platform, infinite possibilities.
            </p>
            <p className="about-para">
              Today, we power over 10,000 companies from 15-person startups to Fortune 500 enterprises,
              processing billions of dollars in managed workflows annually.
            </p>
            <div className="about-numbers">
              <div className="num-item">
                <div className="num-value">2019</div>
                <div className="num-label">Founded</div>
              </div>
              <div className="num-item">
                <div className="num-value">180+</div>
                <div className="num-label">Countries</div>
              </div>
              <div className="num-item">
                <div className="num-value">$2B+</div>
                <div className="num-label">Workflows Processed</div>
              </div>
            </div>
          </div>

          <div className="about-values">
            {values.map((v, i) => (
              <div key={i} className="value-card">
                <div className="value-icon">{v.icon}</div>
                <div>
                  <div className="value-title">{v.title}</div>
                  <div className="value-desc">{v.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team-section">
        <div className="container">
          <div className="team-header">
            <span className="section-label">Leadership</span>
            <h2>Meet the Team Behind Nexus</h2>
          </div>
          <div className="team-grid">
            {team.map((m, i) => (
              <div key={i} className="team-card">
                <div className="team-avatar" style={{background: m.color}}>
                  <span>{m.name.split(' ').map(n=>n[0]).join('')}</span>
                </div>
                <div className="team-info">
                  <div className="team-name">{m.name}</div>
                  <div className="team-role">{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
