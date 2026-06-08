import { Link } from 'react-router-dom'
import { recentRfqs } from '../data/mockData'
import './HomePage.css'

const features = [
  {
    title: 'Vendor Management',
    description: 'Maintain an approved vendor list with ratings, lead times, and compliance status.',
    link: '/vendors',
    cta: 'View Vendors',
  },
  {
    title: 'RFQ Creation',
    description: 'Build detailed requests for quote with specs, quantities, and delivery requirements.',
    link: '/rfq',
    cta: 'Create RFQ',
  },
  {
    title: 'Procurement Dashboard',
    description: 'Track open RFQs, pending quotes, and savings across your supply chain.',
    link: '/dashboard',
    cta: 'Open Dashboard',
  },
]

export default function HomePage() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">Industrial Procurement Platform</span>
          <h1>Streamline your RFQ process</h1>
          <p>
            Create requests for quote, manage approved vendors, and track procurement
            activity — all in one place.
          </p>
          <div className="hero-actions">
            <Link to="/rfq" className="btn btn-primary">Create New RFQ</Link>
            <Link to="/dashboard" className="btn btn-secondary">View Dashboard</Link>
          </div>
        </div>
        <div className="hero-stats" aria-label="Quick stats">
          <div className="hero-stat">
            <span className="hero-stat-value">12</span>
            <span className="hero-stat-label">Open RFQs</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">47</span>
            <span className="hero-stat-label">Active Vendors</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">$1.2M</span>
            <span className="hero-stat-label">YTD Savings</span>
          </div>
        </div>
      </section>

      <section className="features">
        {features.map((feature) => (
          <article key={feature.title} className="feature-card">
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
            <Link to={feature.link} className="feature-link">
              {feature.cta} →
            </Link>
          </article>
        ))}
      </section>

      <section className="recent-section">
        <div className="section-header">
          <h2>Recent RFQs</h2>
          <Link to="/dashboard" className="section-link">View all →</Link>
        </div>
        <div className="recent-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>RFQ ID</th>
                <th>Description</th>
                <th>Vendor</th>
                <th>Status</th>
                <th>Due</th>
              </tr>
            </thead>
            <tbody>
              {recentRfqs.slice(0, 3).map((rfq) => (
                <tr key={rfq.id}>
                  <td className="mono">{rfq.id}</td>
                  <td>{rfq.title}</td>
                  <td>{rfq.vendor}</td>
                  <td>
                    <span className={`status status--${rfq.status.toLowerCase().replace(/\s+/g, '-')}`}>
                      {rfq.status}
                    </span>
                  </td>
                  <td>{rfq.dueDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
