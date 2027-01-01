
import { useMemo, useState } from 'react'
import {
  LuSearch,
  LuUsers,
  LuUserRound,
  LuFolderKanban,
  LuWallet,
  LuMail,
  LuPhone,
  LuCalendarDays,
  LuArrowUpRight,
  LuArrowRight,
  LuX,
  LuCircleCheck,
  LuClock3,
  LuShieldCheck,
  LuBan,
  LuExternalLink,
  LuCreditCard,
  LuActivity,
  LuBuilding2,
  LuFileText,
} from 'react-icons/lu'

const initialCustomers = [
  {
    id: 'CUS-001',
    name: 'Anika Initiative',
    contact: 'Sarah Mwangi',
    email: 'info@anikainitiative.com',
    phone: '+254 712 345 678',
    type: 'Organisation',
    joined: '02 Dec 2026',
    status: 'Active',
    projects: 2,
    totalPaid: 30000,
    outstanding: 10000,
    lastActivity: '22 Dec 2026',
    location: 'Nairobi, Kenya',
    projectList: [
      {
        title: 'Business Website Development',
        reference: 'GRU-2026-001',
        status: 'In Development',
        fee: 40000,
      },
      {
        title: 'Graphic Design',
        reference: 'GRU-2026-007',
        status: 'Under Review',
        fee: 12000,
      },
    ],
    payments: [
      { reference: 'TXN-00841', amount: 20000, date: '22 Dec 2026', status: 'Completed' },
      { reference: 'TXN-00812', amount: 10000, date: '10 Dec 2026', status: 'Completed' },
    ],
    activity: [
      { title: 'Payment received', detail: 'KES 20,000 payment recorded.', date: '22 Dec 2026' },
      { title: 'Project update', detail: 'Frontend development milestone updated.', date: '21 Dec 2026' },
      { title: 'Account created', detail: 'Customer registered on GoldRoad U1.', date: '02 Dec 2026' },
    ],
  },
  {
    id: 'CUS-002',
    name: 'Nexa Solutions',
    contact: 'Brian Otieno',
    email: 'hello@nexasolutions.co.ke',
    phone: '+254 722 456 789',
    type: 'Business',
    joined: '10 Dec 2026',
    status: 'Active',
    projects: 1,
    totalPaid: 15000,
    outstanding: 15000,
    lastActivity: '21 Dec 2026',
    location: 'Mombasa, Kenya',
    projectList: [
      {
        title: 'Payment Integration',
        reference: 'GRU-2026-002',
        status: 'In Development',
        fee: 30000,
      },
    ],
    payments: [
      { reference: 'TXN-00840', amount: 15000, date: '21 Dec 2026', status: 'Completed' },
    ],
    activity: [
      { title: 'Payment received', detail: 'KES 15,000 payment recorded.', date: '21 Dec 2026' },
      { title: 'Project started', detail: 'Payment integration entered development.', date: '15 Dec 2026' },
      { title: 'Account created', detail: 'Customer registered on GoldRoad U1.', date: '10 Dec 2026' },
    ],
  },
  {
    id: 'CUS-003',
    name: 'Urban Spaces',
    contact: 'David Kamau',
    email: 'admin@urbanspaces.co.ke',
    phone: '+254 733 567 890',
    type: 'Business',
    joined: '01 Dec 2026',
    status: 'Active',
    projects: 1,
    totalPaid: 24000,
    outstanding: 0,
    lastActivity: '20 Dec 2026',
    location: 'Nakuru, Kenya',
    projectList: [
      {
        title: 'Annual Website Maintenance',
        reference: 'GRU-2026-003',
        status: 'Active',
        fee: 24000,
      },
    ],
    payments: [
      { reference: 'TXN-00839', amount: 24000, date: '20 Dec 2026', status: 'Completed' },
    ],
    activity: [
      { title: 'Maintenance activated', detail: 'Annual maintenance period started.', date: '20 Dec 2026' },
      { title: 'Payment received', detail: 'KES 24,000 annual payment recorded.', date: '20 Dec 2026' },
    ],
  },
  {
    id: 'CUS-004',
    name: 'Mavuno Enterprises',
    contact: 'Grace Wanjiku',
    email: 'hello@mavuno.co.ke',
    phone: '+254 711 678 901',
    type: 'Business',
    joined: '18 Dec 2026',
    status: 'Pending',
    projects: 1,
    totalPaid: 0,
    outstanding: 18000,
    lastActivity: '21 Dec 2026',
    location: 'Kiambu, Kenya',
    projectList: [
      {
        title: 'Brand Identity Refresh',
        reference: 'GRU-2026-004',
        status: 'Awaiting Agreement',
        fee: 18000,
      },
    ],
    payments: [],
    activity: [
      { title: 'Project submitted', detail: 'Brand identity project submitted for assessment.', date: '21 Dec 2026' },
      { title: 'Account created', detail: 'Customer registered on GoldRoad U1.', date: '18 Dec 2026' },
    ],
  },
  {
    id: 'CUS-005',
    name: 'BrightPath Academy',
    contact: 'Peter Maina',
    email: 'contact@brightpath.co.ke',
    phone: '+254 701 789 012',
    type: 'Organisation',
    joined: '19 Dec 2026',
    status: 'Pending',
    projects: 1,
    totalPaid: 0,
    outstanding: 0,
    lastActivity: '19 Dec 2026',
    location: 'Eldoret, Kenya',
    projectList: [
      {
        title: 'Domain Registration',
        reference: 'GRU-2026-005',
        status: 'Under Review',
        fee: 8500,
      },
    ],
    payments: [],
    activity: [
      { title: 'Project submitted', detail: 'Domain registration request received.', date: '19 Dec 2026' },
    ],
  },
  {
    id: 'CUS-006',
    name: 'Northstar Traders',
    contact: 'Michael Kiptoo',
    email: 'support@northstar.co.ke',
    phone: '+254 720 890 123',
    type: 'Business',
    joined: '20 Dec 2026',
    status: 'Suspended',
    projects: 1,
    totalPaid: 0,
    outstanding: 12000,
    lastActivity: '20 Dec 2026',
    location: 'Thika, Kenya',
    projectList: [
      {
        title: 'Website SSL Configuration',
        reference: 'GRU-2026-006',
        status: 'Awaiting Review',
        fee: 12000,
      },
    ],
    payments: [],
    activity: [
      { title: 'Account suspended', detail: 'Account access temporarily restricted.', date: '20 Dec 2026' },
      { title: 'Project submitted', detail: 'SSL configuration request received.', date: '20 Dec 2026' },
    ],
  },
]

const customerStatusClass = (status) => {
  if (status === 'Active') return 'active'
  if (status === 'Pending') return 'pending'
  if (status === 'Suspended') return 'suspended'
  return 'inactive'
}

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    maximumFractionDigits: 0,
  }).format(amount)

export default function CustomerView() {
  const [customers, setCustomers] = useState(initialCustomers)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All Customers')
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const [toast, setToast] = useState('')

  const stats = [
    {
      label: 'Total Customers',
      value: customers.length,
      icon: LuUsers,
    },
    {
      label: 'Active Accounts',
      value: customers.filter((customer) => customer.status === 'Active').length,
      icon: LuCircleCheck,
    },
    {
      label: 'Pending Accounts',
      value: customers.filter((customer) => customer.status === 'Pending').length,
      icon: LuClock3,
    },
    {
      label: 'Total Customer Payments',
      value: formatCurrency(customers.reduce((sum, customer) => sum + customer.totalPaid, 0)),
      icon: LuWallet,
    },
  ]

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const query = search.toLowerCase()

      const matchesSearch = [
        customer.name,
        customer.contact,
        customer.email,
        customer.id,
      ].some((value) => value.toLowerCase().includes(query))

      const matchesFilter =
        filter === 'All Customers' || customer.status === filter

      return matchesSearch && matchesFilter
    })
  }, [customers, search, filter])

  const showToast = (message) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2500)
  }

  const updateCustomerStatus = (customer, nextStatus) => {
    setCustomers((current) =>
      current.map((item) =>
        item.id === customer.id ? { ...item, status: nextStatus } : item
      )
    )

    setSelectedCustomer((current) =>
      current ? { ...current, status: nextStatus } : current
    )

    showToast(`Customer account marked ${nextStatus.toLowerCase()}.`)
  }

  return (
    <>
      <style>{`
        .admin-customers {
          display: flex;
          flex-direction: column;
          gap: 25px;
          width: 100%;
          color: var(--foreground);
        }

        .admin-customers-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 15px;
        }

        .admin-customers-header h1 {
          margin: 0;
          font-size: clamp(24px, 3vw, 30px);
          font-weight: 650;
          letter-spacing: -.8px;
        }

        .admin-customers-header p {
          margin: 7px 0 0;
          color: var(--muted-foreground);
          font-size: 13px;
        }

        .admin-customers-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
        }

        .admin-customers-stat {
          padding: 18px;
          border: 1px solid var(--border);
          border-radius: 12px;
          background: var(--card);
        }

        .admin-customers-stat-icon {
          display: grid;
          place-items: center;
          width: 35px;
          height: 35px;
          border-radius: 9px;
          background: var(--muted);
          color: var(--gold);
        }

        .admin-customers-stat-value {
          margin-top: 17px;
          font-size: clamp(18px, 2vw, 24px);
          font-weight: 650;
          overflow-wrap: anywhere;
        }

        .admin-customers-stat-label {
          margin-top: 5px;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .admin-customers-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }

        .admin-customers-search {
          display: flex;
          align-items: center;
          gap: 9px;
          flex: 1;
          min-width: 220px;
          max-width: 390px;
          padding: 11px 13px;
          border: 1px solid var(--border);
          border-radius: 9px;
          background: var(--card);
          color: var(--muted-foreground);
        }

        .admin-customers-search input {
          width: 100%;
          border: 0;
          outline: 0;
          background: transparent;
          color: var(--foreground);
          font: inherit;
          font-size: 12px;
        }

        .admin-customers-search input::placeholder {
          color: var(--muted-foreground);
        }

        .admin-customers-filter {
          padding: 11px 13px;
          border: 1px solid var(--border);
          border-radius: 9px;
          outline: none;
          background: var(--card);
          color: var(--foreground);
          font: inherit;
          font-size: 12px;
          cursor: pointer;
        }

        .admin-customers-table-panel {
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 13px;
          background: var(--card);
        }

        .admin-customers-table-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 18px 20px;
          border-bottom: 1px solid var(--border);
        }

        .admin-customers-table-heading h2 {
          margin: 0;
          font-size: 14px;
          font-weight: 650;
        }

        .admin-customers-table-heading span {
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .admin-customers-table-wrap {
          overflow-x: auto;
        }

        .admin-customers-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          white-space: nowrap;
        }

        .admin-customers-table th {
          padding: 14px 18px;
          color: var(--muted-foreground);
          font-size: 10px;
          font-weight: 550;
        }

        .admin-customers-table td {
          padding: 16px 18px;
          border-top: 1px solid var(--border);
          font-size: 11px;
        }

        .admin-customers-name {
          font-size: 12px;
          font-weight: 600;
        }

        .admin-customers-id {
          margin-top: 5px;
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-customers-contact {
          font-size: 11px;
          font-weight: 550;
        }

        .admin-customers-email {
          margin-top: 5px;
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-customers-status {
          display: inline-flex;
          padding: 6px 9px;
          border-radius: 6px;
          background: var(--muted);
          font-size: 10px;
        }

        .admin-customers-status.active {
          color: #16A36A;
        }

        .admin-customers-status.pending {
          color: var(--gold);
        }

        .admin-customers-status.suspended {
          color: #D46B6B;
        }

        .admin-customers-view {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 7px 10px;
          border: 1px solid var(--border);
          border-radius: 7px;
          background: transparent;
          color: var(--foreground);
          font-size: 10px;
          cursor: pointer;
        }

        .admin-customers-empty {
          padding: 50px 20px;
          color: var(--muted-foreground);
          text-align: center;
          font-size: 12px;
        }

        .admin-customers-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(0, 0, 0, .62);
          backdrop-filter: blur(4px);
        }

        .admin-customers-modal {
          width: min(760px, 100%);
          max-height: 90vh;
          overflow-y: auto;
          border: 1px solid var(--border);
          border-radius: 15px;
          background: var(--card);
          color: var(--foreground);
        }

        .admin-customers-modal-header {
          position: sticky;
          top: 0;
          z-index: 2;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
          padding: 20px;
          border-bottom: 1px solid var(--border);
          background: var(--card);
        }

        .admin-customers-modal-header h2 {
          margin: 0;
          font-size: 18px;
        }

        .admin-customers-modal-header p {
          margin: 6px 0 0;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .admin-customers-close {
          display: grid;
          place-items: center;
          width: 32px;
          height: 32px;
          flex-shrink: 0;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: transparent;
          color: var(--foreground);
          cursor: pointer;
        }

        .admin-customers-modal-body {
          display: flex;
          flex-direction: column;
          gap: 22px;
          padding: 20px;
        }

        .admin-customers-profile {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .admin-customers-avatar {
          display: grid;
          place-items: center;
          flex-shrink: 0;
          width: 54px;
          height: 54px;
          border-radius: 13px;
          background: var(--muted);
          color: var(--gold);
          font-size: 19px;
          font-weight: 700;
        }

        .admin-customers-profile h3 {
          margin: 0;
          font-size: 15px;
        }

        .admin-customers-profile p {
          margin: 5px 0 0;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .admin-customers-profile-meta {
          margin-left: auto;
        }

        .admin-customers-detail-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }

        .admin-customers-detail {
          padding: 13px;
          border: 1px solid var(--border);
          border-radius: 9px;
          min-width: 0;
        }

        .admin-customers-detail-label {
          display: flex;
          align-items: center;
          gap: 7px;
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-customers-detail-value {
          margin-top: 9px;
          font-size: 12px;
          font-weight: 600;
          overflow-wrap: anywhere;
        }

        .admin-customers-section h3 {
          margin: 0 0 12px;
          font-size: 12px;
          font-weight: 650;
        }

        .admin-customers-list {
          display: flex;
          flex-direction: column;
        }

        .admin-customers-list-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 13px 0;
          border-top: 1px solid var(--border);
        }

        .admin-customers-list-item strong {
          display: block;
          font-size: 11px;
          font-weight: 600;
        }

        .admin-customers-list-item p {
          margin: 5px 0 0;
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-customers-list-meta {
          flex-shrink: 0;
          text-align: right;
          font-size: 11px;
        }

        .admin-customers-activity-item {
          display: flex;
          gap: 11px;
          padding: 12px 0;
          border-top: 1px solid var(--border);
        }

        .admin-customers-activity-dot {
          width: 8px;
          height: 8px;
          margin-top: 4px;
          flex-shrink: 0;
          border-radius: 50%;
          background: var(--teal);
        }

        .admin-customers-activity-item strong {
          font-size: 11px;
        }

        .admin-customers-activity-item p {
          margin: 5px 0;
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-customers-activity-item small {
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-customers-modal-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
          padding-top: 16px;
          border-top: 1px solid var(--border);
        }

        .admin-customers-action-group {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .admin-customers-action-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 10px 12px;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: transparent;
          color: var(--foreground);
          font-size: 10px;
          cursor: pointer;
        }

        .admin-customers-action-btn.danger {
          color: #D46B6B;
        }

        .admin-customers-toast {
          position: fixed;
          right: 24px;
          bottom: 24px;
          z-index: 1100;
          padding: 13px 18px;
          border: 1px solid var(--border);
          border-radius: 9px;
          background: var(--card);
          color: var(--foreground);
          font-size: 12px;
        }

        @media (max-width: 1000px) {
          .admin-customers-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 550px) {
          .admin-customers-stats {
            gap: 9px;
          }

          .admin-customers-stat {
            padding: 13px;
          }

          .admin-customers-toolbar {
            align-items: stretch;
          }

          .admin-customers-search {
            max-width: none;
          }

          .admin-customers-filter {
            width: 100%;
          }

          .admin-customers-detail-grid {
            grid-template-columns: 1fr;
          }

          .admin-customers-profile {
            align-items: flex-start;
          }

          .admin-customers-profile-meta {
            margin-left: 0;
          }
        }
      `}</style>

      <main className="admin-customers">
        <header className="admin-customers-header">
          <div>
            <h1>Customers</h1>
            <p>Manage customer accounts and view their GoldRoad activity.</p>
          </div>
        </header>

        <section className="admin-customers-stats">
          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <article className="admin-customers-stat" key={stat.label}>
                <div className="admin-customers-stat-icon">
                  <Icon size={17} />
                </div>
                <div className="admin-customers-stat-value">{stat.value}</div>
                <div className="admin-customers-stat-label">{stat.label}</div>
              </article>
            )
          })}
        </section>

        <section className="admin-customers-toolbar">
          <div className="admin-customers-search">
            <LuSearch size={16} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search customers, contacts or IDs..."
            />
          </div>

          <select
            className="admin-customers-filter"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option>All Customers</option>
            <option>Active</option>
            <option>Pending</option>
            <option>Suspended</option>
          </select>
        </section>

        <section className="admin-customers-table-panel">
          <div className="admin-customers-table-heading">
            <h2>Customer Directory</h2>
            <span>{filteredCustomers.length} customers found</span>
          </div>

          <div className="admin-customers-table-wrap">
            <table className="admin-customers-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Contact Person</th>
                  <th>Projects</th>
                  <th>Total Paid</th>
                  <th>Outstanding</th>
                  <th>Account Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td>
                      <div className="admin-customers-name">{customer.name}</div>
                      <div className="admin-customers-id">{customer.id}</div>
                    </td>
                    <td>
                      <div className="admin-customers-contact">{customer.contact}</div>
                      <div className="admin-customers-email">{customer.email}</div>
                    </td>
                    <td>{customer.projects}</td>
                    <td>{formatCurrency(customer.totalPaid)}</td>
                    <td>{formatCurrency(customer.outstanding)}</td>
                    <td>
                      <span className={`admin-customers-status ${customerStatusClass(customer.status)}`}>
                        {customer.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="admin-customers-view"
                        onClick={() => setSelectedCustomer(customer)}
                      >
                        View Profile <LuArrowUpRight size={12} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredCustomers.length === 0 && (
              <div className="admin-customers-empty">
                No customers match your search.
              </div>
            )}
          </div>
        </section>
      </main>

      {selectedCustomer && (
        <div
          className="admin-customers-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedCustomer(null)
            }
          }}
        >
          <section className="admin-customers-modal">
            <header className="admin-customers-modal-header">
              <div>
                <h2>Customer Profile</h2>
                <p>{selectedCustomer.id}</p>
              </div>
              <button
                className="admin-customers-close"
                onClick={() => setSelectedCustomer(null)}
                aria-label="Close customer profile"
              >
                <LuX size={17} />
              </button>
            </header>

            <div className="admin-customers-modal-body">
              <div className="admin-customers-profile">
                <div className="admin-customers-avatar">
                  {selectedCustomer.name.slice(0, 1).toUpperCase()}
                </div>
                <div>
                  <h3>{selectedCustomer.name}</h3>
                  <p>{selectedCustomer.type} · {selectedCustomer.location}</p>
                  <p>Customer since {selectedCustomer.joined}</p>
                </div>
                <div className="admin-customers-profile-meta">
                  <span className={`admin-customers-status ${customerStatusClass(selectedCustomer.status)}`}>
                    {selectedCustomer.status}
                  </span>
                </div>
              </div>

              <section className="admin-customers-detail-grid">
                <div className="admin-customers-detail">
                  <div className="admin-customers-detail-label"><LuUserRound size={13} /> Contact Person</div>
                  <div className="admin-customers-detail-value">{selectedCustomer.contact}</div>
                </div>
                <div className="admin-customers-detail">
                  <div className="admin-customers-detail-label"><LuMail size={13} /> Email Address</div>
                  <div className="admin-customers-detail-value">{selectedCustomer.email}</div>
                </div>
                <div className="admin-customers-detail">
                  <div className="admin-customers-detail-label"><LuPhone size={13} /> Phone Number</div>
                  <div className="admin-customers-detail-value">{selectedCustomer.phone}</div>
                </div>
                <div className="admin-customers-detail">
                  <div className="admin-customers-detail-label"><LuCalendarDays size={13} /> Last Activity</div>
                  <div className="admin-customers-detail-value">{selectedCustomer.lastActivity}</div>
                </div>
                <div className="admin-customers-detail">
                  <div className="admin-customers-detail-label"><LuWallet size={13} /> Total Paid</div>
                  <div className="admin-customers-detail-value">{formatCurrency(selectedCustomer.totalPaid)}</div>
                </div>
                <div className="admin-customers-detail">
                  <div className="admin-customers-detail-label"><LuCreditCard size={13} /> Outstanding</div>
                  <div className="admin-customers-detail-value">{formatCurrency(selectedCustomer.outstanding)}</div>
                </div>
              </section>

              <section className="admin-customers-section">
                <h3>Customer Projects</h3>
                <div className="admin-customers-list">
                  {selectedCustomer.projectList.map((project) => (
                    <div className="admin-customers-list-item" key={project.reference}>
                      <div>
                        <strong>{project.title}</strong>
                        <p>{project.reference} · {project.status}</p>
                      </div>
                      <div className="admin-customers-list-meta">
                        {formatCurrency(project.fee)}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="admin-customers-section">
                <h3>Payment History</h3>
                <div className="admin-customers-list">
                  {selectedCustomer.payments.length ? (
                    selectedCustomer.payments.map((payment) => (
                      <div className="admin-customers-list-item" key={payment.reference}>
                        <div>
                          <strong>{payment.reference}</strong>
                          <p>{payment.date} · {payment.status}</p>
                        </div>
                        <div className="admin-customers-list-meta">
                          {formatCurrency(payment.amount)}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="admin-customers-description">No payment records available.</p>
                  )}
                </div>
              </section>

              <section className="admin-customers-section">
                <h3>Recent Account Activity</h3>
                {selectedCustomer.activity.map((item, index) => (
                  <div className="admin-customers-activity-item" key={`${item.title}-${index}`}>
                    <span className="admin-customers-activity-dot" />
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.detail}</p>
                      <small>{item.date}</small>
                    </div>
                  </div>
                ))}
              </section>

              <div className="admin-customers-modal-actions">
                <button
                  className="admin-customers-action-btn"
                  onClick={() => showToast(`Contact details: ${selectedCustomer.email}`)}
                >
                  <LuMail size={14} /> Contact
                </button>

                <div className="admin-customers-action-group">
                  {selectedCustomer.status === 'Suspended' ? (
                    <button
                      className="admin-customers-action-btn"
                      onClick={() => updateCustomerStatus(selectedCustomer, 'Active')}
                    >
                      <LuShieldCheck size={14} /> Restore Access
                    </button>
                  ) : (
                    <button
                      className="admin-customers-action-btn danger"
                      onClick={() => updateCustomerStatus(selectedCustomer, 'Suspended')}
                    >
                      <LuBan size={14} /> Suspend Access
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {toast && <div className="admin-customers-toast">{toast}</div>}
    </>
  )
}
