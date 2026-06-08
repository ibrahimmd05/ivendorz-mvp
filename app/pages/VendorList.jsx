import { useState } from 'react'
import { vendors } from '../data/mockData'
import './VendorList.css'

export default function VendorList() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const filtered = vendors.filter((v) => {
    const matchesSearch =
      v.name.toLowerCase().includes(search.toLowerCase()) ||
      v.category.toLowerCase().includes(search.toLowerCase()) ||
      v.location.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = statusFilter === 'All' || v.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="vendor-list">
      <header className="page-header">
        <div>
          <h1>Vendor List</h1>
          <p className="page-subtitle">
            Approved and pending suppliers for industrial procurement
          </p>
        </div>
        <button type="button" className="btn btn-primary" disabled title="Mockup only">
          + Add Vendor
        </button>
      </header>

      <div className="filters">
        <input
          type="search"
          className="input search-input"
          placeholder="Search by name, category, or location…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search vendors"
        />
        <select
          className="input select-input"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by status"
        >
          <option value="All">All Statuses</option>
          <option value="Approved">Approved</option>
          <option value="Pending">Pending</option>
          <option value="On Hold">On Hold</option>
        </select>
      </div>

      <div className="vendor-grid">
        {filtered.map((vendor) => (
          <article key={vendor.id} className="vendor-card">
            <div className="vendor-card-header">
              <span className="vendor-id mono">{vendor.id}</span>
              <span className={`status status--${vendor.status.toLowerCase().replace(/\s+/g, '-')}`}>
                {vendor.status}
              </span>
            </div>
            <h2 className="vendor-name">{vendor.name}</h2>
            <p className="vendor-category">{vendor.category}</p>
            <dl className="vendor-details">
              <div>
                <dt>Location</dt>
                <dd>{vendor.location}</dd>
              </div>
              <div>
                <dt>Rating</dt>
                <dd>★ {vendor.rating}</dd>
              </div>
              <div>
                <dt>Lead Time</dt>
                <dd>{vendor.leadTime}</dd>
              </div>
            </dl>
            <button type="button" className="btn btn-outline btn-sm" disabled title="Mockup only">
              Request Quote
            </button>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="empty-state">No vendors match your search criteria.</p>
      )}
    </div>
  )
}
