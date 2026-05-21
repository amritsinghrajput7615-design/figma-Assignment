import { useState } from 'react'
import './Pricing.css'

const plans = [
  {
    name: 'Starter',
    monthly: 29,
    annual: 23,
    desc: 'Perfect for freelancers and small projects.',
    features: ['5 Projects', '3 Team Members', '10GB Storage', 'Basic Analytics', 'Email Support', null, null, null],
    cta: 'Start Free',
    highlight: false,
  },
  {
    name: 'Professional',
    monthly: 79,
    annual: 63,
    desc: 'Built for growing teams that need more power.',
    features: ['Unlimited Projects', '25 Team Members', '100GB Storage', 'Advanced Analytics', 'Priority Support', 'Custom Integrations', 'API Access', null],
    cta: 'Start Trial',
    highlight: true,
  },
  {
    name: 'Enterprise',
    monthly: 199,
    annual: 159,
    desc: 'Full power for large organizations at scale.',
    features: ['Unlimited Projects', 'Unlimited Members', '1TB Storage', 'AI Analytics', 'Dedicated Manager', 'Custom Integrations', 'API Access', 'White-label'],
    cta: 'Contact Sales',
    highlight: false,
  },
]

const tableFeatures = [
  { name: 'Projects', starter: '5', pro: 'Unlimited', enterprise: 'Unlimited' },
  { name: 'Team Members', starter: '3', pro: '25', enterprise: 'Unlimited' },
  { name: 'Storage', starter: '10 GB', pro: '100 GB', enterprise: '1 TB' },
  { name: 'Analytics', starter: 'Basic', pro: 'Advanced', enterprise: 'AI-Powered' },
  { name: 'API Access', starter: '—', pro: '✓', enterprise: '✓' },
  { name: 'Custom Integrations', starter: '—', pro: '✓', enterprise: '✓' },
  { name: 'Priority Support', starter: '—', pro: '✓', enterprise: '✓' },
  { name: 'Dedicated Manager', starter: '—', pro: '—', enterprise: '✓' },
  { name: 'White-label', starter: '—', pro: '—', enterprise: '✓' },
  { name: 'SLA Guarantee', starter: '99%', pro: '99.9%', enterprise: '99.99%' },
]

export default function Pricing() {
  const [annual, setAnnual] = useState(false)
  const [showTable, setShowTable] = useState(false)

  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <div className="pricing-header">
          <span className="section-label">Pricing</span>
          <h2 className="pricing-title">Simple, Transparent Pricing</h2>
          <p className="pricing-sub">No hidden fees. Cancel anytime. Scale as you grow.</p>

          <div className="billing-toggle">
            <span className={!annual ? 'active' : ''}>Monthly</span>
            <button
              className={`toggle-btn ${annual ? 'on' : ''}`}
              onClick={() => setAnnual(!annual)}
              aria-label="Toggle annual billing"
            >
              <span className="toggle-thumb" />
            </button>
            <span className={annual ? 'active' : ''}>
              Annual <span className="save-badge">Save 20%</span>
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className="plans-grid">
          {plans.map((plan, i) => (
            <div key={i} className={`plan-card ${plan.highlight ? 'highlight' : ''}`}>
              {plan.highlight && <div className="popular-badge">Most Popular</div>}
              <div className="plan-name">{plan.name}</div>
              <div className="plan-price">
                <span className="price-currency">$</span>
                <span className="price-amount">{annual ? plan.annual : plan.monthly}</span>
                <span className="price-period">/mo</span>
              </div>
              {annual && <div className="billed-note">billed annually</div>}
              <p className="plan-desc">{plan.desc}</p>

              <ul className="plan-features">
                {plan.features.map((f, j) => (
                  f ? (
                    <li key={j} className="feature-item has">
                      <span className="check">✓</span> {f}
                    </li>
                  ) : (
                    <li key={j} className="feature-item missing">
                      <span className="dash">—</span> Not included
                    </li>
                  )
                ))}
              </ul>

              <a href="#contact" className={`btn ${plan.highlight ? 'btn-primary' : 'btn-outline'} plan-btn`}>
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Feature comparison table */}
        <div className="table-toggle-wrap">
          <button className="table-toggle-btn" onClick={() => setShowTable(!showTable)}>
            {showTable ? 'Hide' : 'Compare'} All Features
            <span className={`arrow ${showTable ? 'up' : ''}`}>▼</span>
          </button>
        </div>

        {showTable && (
          <div className="compare-table-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Starter</th>
                  <th className="highlight-col">Professional</th>
                  <th>Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {tableFeatures.map((row, i) => (
                  <tr key={i}>
                    <td className="feature-name-cell">{row.name}</td>
                    <td>{row.starter}</td>
                    <td className="highlight-col">{row.pro}</td>
                    <td>{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}
