// Sample data for the design preview.
// Replace with API data later. Project status, payment status and website status must stay separate.

export const customer = {
  first: 'Daniel', name: 'Daniel Muthui', id: 'CUST-00418', initials: 'DM',
  email: 'Sparrowlen13@gmail.com', phone: '0740063099', business: 'Kamau & Sons Hardware',
}

const ICON = {
  overview: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  projects: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  website: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M3 12h18 M12 3a14 14 0 0 1 0 18 M12 3a14 14 0 0 0 0 18',
  payments: 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M2 10h20',
  requests: 'M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z',
  settings: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M4 21a8 8 0 0 1 16 0',
}

export const NAV = [
  { to: '/workspace', key: 'overview', label: 'Overview', desc: 'Project summary and important updates', exact: true },
  { to: '/workspace/projects', key: 'projects', label: 'My Projects', desc: 'Project details, requirements and development progress' },
  { to: '/workspace/website', key: 'website', label: 'My Website', desc: 'Website information, pages, features and management' },
  { to: '/workspace/payments', key: 'payments', label: 'Payments', desc: 'Payment plans, upcoming instalments, outstanding balances and receipts' },
  { to: '/workspace/requests', key: 'requests', label: 'Requests & Support', desc: 'Revision requests, additional services, emergency requests and customer communication' },
  { to: '/workspace/settings', key: 'settings', label: 'Account Settings', desc: 'Personal information, account preferences and security' },
].map((n) => ({ ...n, icon: ICON[n.key] }))

export const project = {
  id: 'GR-2026-0142', name: 'Kamau & Sons Hardware — Online Store', status: 'In development',
  desc: 'An online store for Kamau & Sons Hardware with product catalogue, M-Pesa checkout and an admin area for stock updates.',
  start: '3 Nov 2026', end: '29 Jan 2027', domain: 'kamauhardware.co.ke',
}

// state: done | cur | up
export const stages = [
  ['Project description', 'Your idea and goals were recorded.', 'done'],
  ['Assessment', 'We reviewed scope, timeline and cost.', 'done'],
  ['Agreement', 'Scope and price were agreed and signed.', 'done'],
  ['Initial payment', 'Deposit of KES 72,000 verified.', 'done'],
  ['Design', 'Page layouts are being prepared for your approval. Next: you review the homepage and shop designs.', 'cur'],
  ['Development', 'Pages and features are built.', 'up'],
  ['Testing & Quality Assurance', 'We check every page on phones and computers.', 'up'],
  ['Customer review', 'You review the finished site and request changes.', 'up'],
  ['Final delivery', 'Site goes live and is handed over.', 'up'],
]

export const requirements = [
  'Product catalogue with categories and search',
  'M-Pesa and card checkout',
  'Stock management area',
]
export const pendingRequirement = 'Customer order history'
export const deliverables = ['Responsive website, 8 pages', 'Domain and hosting setup', 'SSL certificate', '30 days of post-launch support']

export const updates = [
  ['15 Dec · 09:42', 'Wanjiru, Design', 'Homepage and shop designs are ready for your review.'],
  ['09 Dec · 16:10', 'Brian, Development', 'Product catalogue structure approved internally.'],
  ['10 Nov · 11:03', 'Billing', 'Initial payment received and verified.'],
]

export const payments = { total: 180000, paid: 72000 }
export const milestones = [
  ['Initial payment', 72000, '10 Nov', 'Verified', 'ok'],
  ['After design approval', 54000, '8 Jan', 'Upcoming', 'gold'],
  ['Final delivery', 54000, '29 Jan', 'Not yet due', ''],
]
export const transactions = [{ title: 'Initial payment', meta: 'M-Pesa · 10 Nov 2026 · QK7…92A' }]
export const methods = ['M-Pesa', 'Airtel Money', 'Debit / Credit card', 'Google Pay, where eligible']

export const liveSite = {
  url: 'kamauhardware.co.ke', ssl: 'Expires 3 Mar 2027', renewal: '14 Jan 2027',
  maintenance: '22 Dec 2026', checked: '4 minutes ago',
}
export const sitePages = [
  ['Home', 'Hero, featured products'], ['Shop', 'Catalogue, search, filters'],
  ['Checkout', 'M-Pesa and card payments'], ['About and Contact', ''],
]

export const requestTypes = [
  ['Website revision', 'Change text, images or layout'], ['Emergency assistance', 'Site down or broken'],
  ['Additional service', 'Something new for your site'], ['Maintenance', 'Updates and backups'],
  ['General enquiry', 'Anything else'],
]
export const requestsSeed = [
  { title: 'Change homepage banner text', meta: 'REQ-0031 · Website revision · 12 Dec', status: 'In progress', tone: 'teal' },
  { title: 'Add a delivery policy page', meta: 'REQ-0027 · Additional service · 2 Dec', status: 'Completed', tone: 'ok' },
]

export const services = [
  ['Domain Registration & Hosting', 'Secure your domain and establish reliable hosting for your digital presence.', ICON.website],
  ['Website Design & Hosting', 'Get a professionally designed website built around your business and its goals.', 'M5 3h14a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M5 14h14a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z M7 6.5h.01 M7 17.5h.01'],
  ['Graphic Design', 'Strengthen your brand identity with thoughtful and professional visual design.', 'M12 3a9 9 0 1 0 0 18c1.1 0 1.5-.8 1.2-1.6-.4-1 .2-2.4 1.6-2.4H17a4 4 0 0 0 4-4c0-5-4-10-9-10z M7.5 11h.01 M10 7.5h.01 M14.5 7.5h.01'],
  ['SSL Certificates', 'Protect your website with SSL certificates and secure visitor connections.', 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M8.5 12l2.5 2.5 4.5-5'],
  ['Payment Microservices', 'Integrate practical payment solutions into your digital business operations.', ICON.payments],
  ['Document Sorting', 'Organise scattered digital documents into structured, manageable collections.', ICON.projects],
  ['Digital Automation', 'Automate repetitive business tasks and connect your digital tools into smooth workflows.', 'M8 6h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z M9 2v4 M15 2v4 M9 18v4 M15 18v4 M2 9h4 M2 15h4 M18 9h4 M18 15h4'],
]
export const assignedServices = ['Website Design & Hosting', 'Domain Registration & Hosting', 'SSL Certificates', 'Payment Microservices']

export const kes = (n) => 'KES ' + n.toLocaleString('en-KE')