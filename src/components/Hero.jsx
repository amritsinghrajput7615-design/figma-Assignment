import './Hero.css'

const stats = [
  { value: '10K+', label: 'Active Users' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '4.9★', label: 'Average Rating' },
  { value: '180+', label: 'Countries' },
]

export default function Hero() {
  return (
    <section id="home" className="hero">
      {/* Background geometric shapes */}
      <div className="hero-bg">
        <div className="hero-bg-circle circle-1" />
        <div className="hero-bg-circle circle-2" />
        <div className="hero-bg-stripe" />
      </div>

      <div className="container hero-inner">
        <div className="hero-content">
          <span className="section-label">🚀 Introducing Nexus 2.0</span>
          <h1 className="hero-title">
            Simplify Your<br />
            <span className="hero-highlight">Business Operations</span><br />
            For Maximum Growth
          </h1>
          <p className="hero-subtitle">
            Nexus brings together project management, team collaboration, 
            and business analytics into one powerful, intuitive platform — 
            so your team can focus on what matters most.
          </p>
          <div className="hero-cta">
            <a href="#features" className="btn btn-primary btn-lg">
              Start Free Trial
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="#features" className="btn-ghost">
              <span className="play-icon">▶</span>
              Watch Demo
            </a>
          </div>
          <div className="hero-trust">
            <div className="trust-avatars">
              {['#3D45A0','#FF5C35','#FFD600','#1A1F5E'].map((c,i) => (
                <div key={i} className="avatar" style={{background:c, marginLeft: i>0?'-10px':0}} />
              ))}
            </div>
            <span>Trusted by <strong>10,000+</strong> businesses worldwide</span>
          </div>
        </div>

        <div className="hero-visual">
          {/* Dashboard Card mockup */}
          <div className="dashboard-card animate-float">
            <div className="dash-header">
              <span className="dash-title">Business Overview</span>
              <span className="dash-period">This month</span>
            </div>
            <div className="dash-metrics">
              <div className="metric">
                <div className="metric-value">$84,320</div>
                <div className="metric-label">Total Revenue</div>
                <div className="metric-trend up">↑ 12.4%</div>
              </div>
              <div className="metric">
                <div className="metric-value">1,248</div>
                <div className="metric-label">New Clients</div>
                <div className="metric-trend up">↑ 8.1%</div>
              </div>
              <div className="metric">
                <div className="metric-value">94.2%</div>
                <div className="metric-label">Satisfaction</div>
                <div className="metric-trend up">↑ 2.3%</div>
              </div>
            </div>
            <div className="dash-chart">
              {[40,65,50,80,70,90,75,95,85,100,88,96].map((h,i) => (
                <div key={i} className="bar-wrap">
                  <div className="bar" style={{height: `${h}%`, animationDelay:`${i*0.05}s`}} />
                </div>
              ))}
            </div>
          </div>

          {/* Floating badge */}
          <div className="badge-card badge-1">
            <span className="badge-icon">✓</span>
            <div>
              <div className="badge-title">Task Completed</div>
              <div className="badge-sub">Q2 Report ready</div>
            </div>
          </div>
          <div className="badge-card badge-2">
            <span className="badge-icon-yellow">⚡</span>
            <div>
              <div className="badge-title">Revenue up 24%</div>
              <div className="badge-sub">Best quarter yet</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="hero-stats">
        <div className="container">
          <div className="stats-row">
            {stats.map((s, i) => (
              <div key={i} className="stat-item">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
