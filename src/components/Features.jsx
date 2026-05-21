import './Features.css'

const features = [
  {
    img: '/0986ee00572bb9ff909a30b0186d9e8f6518c55b.png',
    title: 'Enterprise Security',
    desc: 'Bank-grade encryption, role-based access control, and advanced audit logs keep your data safe and compliant.',
    color: '#EEF0FF',
  },
  {
    img: '/a6117cd4742a105337b71c3650d4cbd25e2fd313.png',
    title: 'Project Management',
    desc: 'Plan, track, and deliver projects on time with intuitive Kanban boards, Gantt charts, and milestone tracking.',
    color: '#FFF8E1',
  },
  {
    img: '/d625274d08f4b7c2a39437ad6bc575537f0149ce.png',
    title: 'Quality Assurance',
    desc: 'Automated QA workflows, testing templates, and real-time feedback loops ensure consistently excellent outcomes.',
    color: '#F0FFF4',
  },
  {
    img: '/6304e59a35135ce7e875df16caf9ec1f7b2e22ba.png',
    title: '24/7 Support',
    desc: 'Round-the-clock expert support via live chat, email, and phone — with guaranteed response times.',
    color: '#FFF0EE',
  },
  {
    img: '/6567bbf997ac14e8208dab1b699a4a2a7cdc759a.png',
    title: 'Contact Management',
    desc: 'Centralize all your client data, interaction history, and follow-ups in one smart, searchable directory.',
    color: '#EEF6FF',
  },
  {
    img: '/0e0e41f08ccb059e76c505d694232870d56ade72.png',
    title: 'Flexible Pricing',
    desc: 'Transparent pricing that scales with your team. No hidden fees, no surprises — just value at every tier.',
    color: '#FFFBE6',
  },
  {
    img: '/b28bfd004edeab4da3be64b711cb861a8c349427.png',
    title: 'Smart Reports',
    desc: 'Automated reports with actionable insights. Export in PDF, Excel, or share live dashboards with stakeholders.',
    color: '#F5F0FF',
  },
  {
    img: '/f50716995ae3d2e2a0417a1852f26bb55f51bcae.png',
    title: 'Advanced Search',
    desc: 'Find anything instantly with AI-powered search across projects, contacts, files, and conversations.',
    color: '#F0FAFF',
  },
]

export default function Features() {
  return (
    <section id="features" className="features">
      <div className="container">
        <div className="features-header">
          <span className="section-label">Features</span>
          <h2 className="features-title">Everything You Need to<br />Run a Smarter Business</h2>
          <p className="features-sub">
            Powerful tools, beautifully designed — from security to analytics,
            we've got every corner of your operation covered.
          </p>
        </div>

        <div className="features-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-card" style={{'--card-bg': f.color}}>
              <div className="feature-icon-wrap" style={{background: f.color}}>
                <img src={f.img} alt={f.title} className="feature-icon" />
              </div>
              <h3 className="feature-name">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
              <a href="#pricing" className="feature-link">
                Learn more
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
