import { dashboardStats, recentRfqs } from '../data/mockData'
import './Dashboard.css'

const statusBreakdown = [
  { label: 'Awaiting Quotes', count: 4, pct: 33 },
  { label: 'Quotes Received', count: 3, pct: 25 },
  { label: 'Under Review', count: 2, pct: 17 },
  { label: 'Awarded', count: 3, pct: 25 },
]

export default function Dashboard() {
  return (
    <div className="dashboard">
      <header className="page-header">
        <div>
          <h1>Procurement Dashboard</h1>
          <p className="page-subtitle">Overview of RFQ activity and vendor performance</p>
        </div>
        <span className="dashboard-date">As of Jun 8, 2026</span>
      </header>

      <div className="stats-grid">
        {dashboardStats.map((stat) => (
          <article key={stat.label} className="stat-card">
            <span className="stat-label">{stat.label}</span>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-change">{stat.change}</span>
          </article>
        ))}
      </div>

      <div className="dashboard-grid">
        <section className="dashboard-panel">
          <h2>RFQ Status Breakdown</h2>
          <div className="breakdown-list">
            {statusBreakdown.map((item) => (
              <div key={item.label} className="breakdown-item">
                <div className="breakdown-header">
                  <span>{item.label}</span>
                  <span className="breakdown-count">{item.count}</span>
                </div>
                <div className="breakdown-bar">
                  <div
                    className="breakdown-fill"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="dashboard-panel">
          <h2>Activity Timeline</h2>
          <ul className="timeline">
            <li>
              <time>Jun 8</time>
              <span>RFQ-2026-041 — 3 quotes received</span>
            </li>
            <li>
              <time>Jun 7</time>
              <span>RFQ-2026-039 awarded to Apex Steel</span>
            </li>
            <li>
              <time>Jun 6</time>
              <span>Vendor Titan Pump Systems approved</span>
            </li>
            <li>
              <time>Jun 5</time>
              <span>RFQ-2026-040 sent to 2 vendors</span>
            </li>
          </ul>
        </section>
      </div>

      <section className="dashboard-panel dashboard-panel--full">
        <div className="section-header">
          <h2>All Recent RFQs</h2>
        </div>
        <div className="recent-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>RFQ ID</th>
                <th>Description</th>
                <th>Vendor</th>
                <th>Est. Value</th>
                <th>Status</th>
                <th>Due Date</th>
              </tr>
            </thead>
            <tbody>
              {recentRfqs.map((rfq) => (
                <tr key={rfq.id}>
                  <td className="mono">{rfq.id}</td>
                  <td>{rfq.title}</td>
                  <td>{rfq.vendor}</td>
                  <td className="amount">{rfq.amount}</td>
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
