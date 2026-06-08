export const vendors = [
  {
    id: 'V-001',
    name: 'Apex Steel Fabrication',
    category: 'Structural Steel',
    location: 'Houston, TX',
    rating: 4.8,
    leadTime: '4–6 weeks',
    status: 'Approved',
  },
  {
    id: 'V-002',
    name: 'Precision Valve Co.',
    category: 'Valves & Fittings',
    location: 'Cleveland, OH',
    rating: 4.6,
    leadTime: '2–3 weeks',
    status: 'Approved',
  },
  {
    id: 'V-003',
    name: 'Northwind Industrial Supply',
    category: 'MRO & Consumables',
    location: 'Chicago, IL',
    rating: 4.4,
    leadTime: '1–2 weeks',
    status: 'Approved',
  },
  {
    id: 'V-004',
    name: 'Titan Pump Systems',
    category: 'Pumps & Compressors',
    location: 'Baton Rouge, LA',
    rating: 4.7,
    leadTime: '6–8 weeks',
    status: 'Pending',
  },
  {
    id: 'V-005',
    name: 'Greenfield Electrical',
    category: 'Electrical & Controls',
    location: 'Phoenix, AZ',
    rating: 4.5,
    leadTime: '3–4 weeks',
    status: 'Approved',
  },
  {
    id: 'V-006',
    name: 'Summit Bearings Ltd.',
    category: 'Bearings & Power Transmission',
    location: 'Detroit, MI',
    rating: 4.3,
    leadTime: '2 weeks',
    status: 'On Hold',
  },
]

export const recentRfqs = [
  {
    id: 'RFQ-2026-041',
    title: 'Stainless ball valves — 2" ANSI 150',
    vendor: 'Precision Valve Co.',
    amount: '$24,800',
    status: 'Quotes Received',
    dueDate: 'Jun 12, 2026',
  },
  {
    id: 'RFQ-2026-040',
    title: 'Centrifugal pump skid — 500 GPM',
    vendor: 'Titan Pump Systems',
    amount: '$186,500',
    status: 'Awaiting Quotes',
    dueDate: 'Jun 15, 2026',
  },
  {
    id: 'RFQ-2026-039',
    title: 'Structural I-beams — A992 Grade 50',
    vendor: 'Apex Steel Fabrication',
    amount: '$92,300',
    status: 'Awarded',
    dueDate: 'Jun 5, 2026',
  },
  {
    id: 'RFQ-2026-038',
    title: 'VFD panels — 480V, 3-phase',
    vendor: 'Greenfield Electrical',
    amount: '$41,200',
    status: 'Under Review',
    dueDate: 'Jun 10, 2026',
  },
]

export const dashboardStats = [
  { label: 'Open RFQs', value: '12', change: '+3 this month' },
  { label: 'Pending Quotes', value: '8', change: '4 due this week' },
  { label: 'Active Vendors', value: '47', change: '6 pending approval' },
  { label: 'YTD Savings', value: '$1.2M', change: '12% vs. last year' },
]

export const categories = [
  'Structural Steel',
  'Valves & Fittings',
  'Pumps & Compressors',
  'Electrical & Controls',
  'MRO & Consumables',
  'Bearings & Power Transmission',
  'Instrumentation',
  'Safety Equipment',
]
