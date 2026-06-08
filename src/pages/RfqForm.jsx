import { useState } from 'react'
import { categories, vendors } from '../data/mockData'
import './RfqForm.css'

const initialForm = {
  title: '',
  category: '',
  description: '',
  quantity: '',
  unit: 'EA',
  deliveryDate: '',
  deliveryLocation: '',
  vendors: [],
  notes: '',
}

export default function RfqForm() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const approvedVendors = vendors.filter((v) => v.status === 'Approved')

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleVendorToggle(id) {
    setForm((prev) => ({
      ...prev,
      vendors: prev.vendors.includes(id)
        ? prev.vendors.filter((v) => v !== id)
        : [...prev.vendors, id],
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="rfq-form">
        <div className="success-card">
          <span className="success-icon" aria-hidden="true">✓</span>
          <h1>RFQ Submitted</h1>
          <p>
            Your request for quote has been sent to {form.vendors.length} vendor
            {form.vendors.length !== 1 ? 's' : ''}. Reference:{' '}
            <strong className="mono">RFQ-2026-042</strong>
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setSubmitted(false)
              setForm(initialForm)
            }}
          >
            Create Another RFQ
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="rfq-form">
      <header className="page-header">
        <div>
          <h1>New Request for Quote</h1>
          <p className="page-subtitle">
            Define specifications and select vendors to receive your RFQ
          </p>
        </div>
      </header>

      <form className="form" onSubmit={handleSubmit}>
        <section className="form-section">
          <h2>RFQ Details</h2>
          <div className="form-grid">
            <label className="form-field form-field--full">
              <span>Title / Description</span>
              <input
                type="text"
                name="title"
                className="input"
                placeholder="e.g. Stainless ball valves — 2&quot; ANSI 150"
                value={form.title}
                onChange={handleChange}
                required
              />
            </label>
            <label className="form-field">
              <span>Category</span>
              <select
                name="category"
                className="input"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option value="">Select category…</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </label>
            <label className="form-field">
              <span>Quantity</span>
              <input
                type="number"
                name="quantity"
                className="input"
                placeholder="100"
                min="1"
                value={form.quantity}
                onChange={handleChange}
                required
              />
            </label>
            <label className="form-field">
              <span>Unit</span>
              <select name="unit" className="input" value={form.unit} onChange={handleChange}>
                <option value="EA">EA (Each)</option>
                <option value="FT">FT (Feet)</option>
                <option value="LB">LB (Pounds)</option>
                <option value="LOT">LOT</option>
              </select>
            </label>
            <label className="form-field form-field--full">
              <span>Technical Specifications</span>
              <textarea
                name="description"
                className="input textarea"
                rows={4}
                placeholder="Material grade, standards (ASTM, ANSI), tolerances, certifications…"
                value={form.description}
                onChange={handleChange}
                required
              />
            </label>
          </div>
        </section>

        <section className="form-section">
          <h2>Delivery Requirements</h2>
          <div className="form-grid">
            <label className="form-field">
              <span>Required Delivery Date</span>
              <input
                type="date"
                name="deliveryDate"
                className="input"
                value={form.deliveryDate}
                onChange={handleChange}
                required
              />
            </label>
            <label className="form-field">
              <span>Delivery Location</span>
              <input
                type="text"
                name="deliveryLocation"
                className="input"
                placeholder="Plant / site address"
                value={form.deliveryLocation}
                onChange={handleChange}
                required
              />
            </label>
            <label className="form-field form-field--full">
              <span>Additional Notes</span>
              <textarea
                name="notes"
                className="input textarea"
                rows={2}
                placeholder="Packaging, incoterms, payment terms…"
                value={form.notes}
                onChange={handleChange}
              />
            </label>
          </div>
        </section>

        <section className="form-section">
          <h2>Select Vendors</h2>
          <p className="form-hint">Choose approved vendors to receive this RFQ</p>
          <div className="vendor-checklist">
            {approvedVendors.map((vendor) => (
              <label key={vendor.id} className="vendor-check">
                <input
                  type="checkbox"
                  checked={form.vendors.includes(vendor.id)}
                  onChange={() => handleVendorToggle(vendor.id)}
                />
                <span className="vendor-check-info">
                  <strong>{vendor.name}</strong>
                  <small>{vendor.category} · {vendor.location}</small>
                </span>
              </label>
            ))}
          </div>
        </section>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => setForm(initialForm)}>
            Clear Form
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={form.vendors.length === 0}
          >
            Submit RFQ
          </button>
        </div>
      </form>
    </div>
  )
}
