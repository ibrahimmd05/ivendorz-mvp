import { NavLink, Outlet } from 'react-router-dom'
import './Layout.css'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/vendors', label: 'Vendors' },
  { to: '/rfq', label: 'New RFQ' },
  { to: '/dashboard', label: 'Dashboard' },
]

export default function Layout() {
  return (
    <div className="layout">
      <header className="header">
        <div className="header-inner">
          <NavLink to="/" className="brand">
            <span className="brand-icon" aria-hidden="true">◈</span>
            <span>
              <strong>ForgeRFQ</strong>
              <small>Industrial Procurement</small>
            </span>
          </NavLink>
          <nav className="nav" aria-label="Main navigation">
            {navItems.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `nav-link${isActive ? ' nav-link--active' : ''}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
        <p>ForgeRFQ — Industrial RFQ Management (UI Mockup)</p>
      </footer>
    </div>
  )
}
