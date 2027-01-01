import { useMemo, useState } from 'react'
import {
  LuSearch,
  LuMessageSquare,
  LuClock3,
  LuFolderKanban,
  LuTriangleAlert,
  LuWrench,
  LuLayers,
  LuCircuitBoard,
  LuCircleHelp,
  LuUserRound,
  LuCalendarDays,
  LuArrowUpRight,
  LuX,
  LuSend,
  LuPlus,
  LuMail,
} from 'react-icons/lu'
const teamMembers = ['Ryan', 'Daniel', 'Ray']

const initialRequests = [
  {
    id: 'REQ-2026-001',
    title: 'Website is not loading',
    customer: 'Anika Initiative',
    customerId: 'CUS-001',
    project: 'Business Website Development',
    projectId: 'GRU-2026-001',
    category: 'Emergency Assistance',
    priority: 'Urgent',
    status: 'Open',
    submitted: '22 Dec 2026',
    updated: '22 Dec 2026',
    assigned: 'Daniel',
    description: 'Our website is currently returning an error when visitors try to access it. We need assistance investigating the issue.',
    email: 'info@anikainitiative.com',
    notes: [
      {
        author: 'Ryan',
        text: 'Request received. Daniel has been assigned to investigate.',
        date: '22 Dec 2026 · 09:30',
      },
    ],
    replies: [],
  },
  {
    id: 'REQ-2026-002',
    title: 'Request for additional revisions',
    customer: 'Nexa Solutions',
    customerId: 'CUS-002',
    project: 'Payment Integration',
    projectId: 'GRU-2026-002',
    category: 'Revision Request',
    priority: 'Normal',
    status: 'In Progress',
    submitted: '21 Dec 2026',
    updated: '22 Dec 2026',
    assigned: 'Ray',
    description: 'We would like to request a few additional changes to the interface layout and payment confirmation screen.',
    email: 'hello@nexasolutions.co.ke',
    notes: [],
    replies: [
      {
        author: 'Ray',
        text: 'We are reviewing the requested changes against the agreed project scope.',
        date: '22 Dec 2026 · 10:15',
      },
    ],
  },
  {
    id: 'REQ-2026-003',
    title: 'Website content update',
    customer: 'Urban Spaces',
    customerId: 'CUS-003',
    project: 'Annual Website Maintenance',
    projectId: 'GRU-2026-003',
    category: 'Website Maintenance',
    priority: 'Normal',
    status: 'Resolved',
    submitted: '19 Dec 2026',
    updated: '20 Dec 2026',
    assigned: 'Ryan',
    description: 'We need to update the contact information displayed on our website.',
    email: 'admin@urbanspaces.co.ke',
    notes: [],
    replies: [
      {
        author: 'Ryan',
        text: 'The contact information has been updated successfully.',
        date: '20 Dec 2026 · 14:20',
      },
    ],
  },
  {
    id: 'REQ-2026-004',
    title: 'Domain configuration enquiry',
    customer: 'BrightPath Academy',
    customerId: 'CUS-005',
    project: 'Domain Registration',
    projectId: 'GRU-2026-005',
    category: 'General Enquiry',
    priority: 'Low',
    status: 'Open',
    submitted: '19 Dec 2026',
    updated: '19 Dec 2026',
    assigned: 'Unassigned',
    description: 'We would like to understand how long domain registration and DNS configuration usually take.',
    email: 'contact@brightpath.co.ke',
    notes: [],
    replies: [],
  },
  {
    id: 'REQ-2026-005',
    title: 'Payment integration assistance',
    customer: 'Mavuno Enterprises',
    customerId: 'CUS-004',
    project: 'Brand Identity Refresh',
    projectId: 'GRU-2026-004',
    category: 'Technical Support',
    priority: 'High',
    status: 'In Progress',
    submitted: '18 Dec 2026',
    updated: '21 Dec 2026',
    assigned: 'Daniel',
    description: 'We need clarification about connecting our preferred payment provider to a future project.',
    email: 'hello@mavuno.co.ke',
    notes: [],
    replies: [],
  },
  {
    id: 'REQ-2026-006',
    title: 'Additional service request',
    customer: 'Northstar Traders',
    customerId: 'CUS-006',
    project: 'Website SSL Configuration',
    projectId: 'GRU-2026-006',
    category: 'Additional Project Request',
    priority: 'Normal',
    status: 'Closed',
    submitted: '17 Dec 2026',
    updated: '18 Dec 2026',
    assigned: 'Ryan',
    description: 'We would like to discuss adding digital automation to our existing service engagement.',
    email: 'support@northstar.co.ke',
    notes: [],
    replies: [],
  },
]

const requestCategories = [
  'Emergency Assistance',
  'Website Maintenance',
  'Revision Request',
  'General Enquiry',
  'Technical Support',
  'Additional Project Request',
]

const requestStatuses = ['Open', 'In Progress', 'Awaiting Customer', 'Resolved', 'Closed']
const priorities = ['Low', 'Normal', 'High', 'Urgent']

const categoryIcons = {
  'Emergency Assistance': LuCircuitBoard,
  'Website Maintenance': LuWrench,
  'Revision Request': LuLayers,
  'General Enquiry': LuCircleHelp,
  'Technical Support': LuMessageSquare,
  'Additional Project Request': LuPlus,
}

const formatStatus = (status) => status.toLowerCase().replaceAll(' ', '-')

export default function RequestsSupport() {
  const [requests, setRequests] = useState(initialRequests)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All Requests')
  const [categoryFilter, setCategoryFilter] = useState('All Categories')
  const [priorityFilter, setPriorityFilter] = useState('All Priorities')
  const [selectedRequest, setSelectedRequest] = useState(null)
  const [reply, setReply] = useState('')
  const [internalNote, setInternalNote] = useState('')
  const [toast, setToast] = useState('')

  const stats = [
    {
      label: 'Total Requests',
      value: requests.length,
      icon: LuMessageSquare,
    },
    {
      label: 'Open Requests',
      value: requests.filter((request) => request.status === 'Open').length,
      icon: LuClock3,
    },
    {
      label: 'In Progress',
      value: requests.filter((request) => request.status === 'In Progress').length,
      icon: LuWrench,
    },
    {
      label: 'Urgent Requests',
      value: requests.filter((request) => request.priority === 'Urgent' && !['Resolved', 'Closed'].includes(request.status)).length,
      icon: LuTriangleAlert,
    },
  ]

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const query = search.toLowerCase()

      const matchesSearch = [
        request.id,
        request.title,
        request.customer,
        request.project,
        request.projectId,
      ].some((value) => value.toLowerCase().includes(query))

      const matchesStatus =
        statusFilter === 'All Requests' || request.status === statusFilter

      const matchesCategory =
        categoryFilter === 'All Categories' || request.category === categoryFilter

      const matchesPriority =
        priorityFilter === 'All Priorities' || request.priority === priorityFilter

      return matchesSearch && matchesStatus && matchesCategory && matchesPriority
    })
  }, [requests, search, statusFilter, categoryFilter, priorityFilter])

  const showToast = (message) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2500)
  }

  const updateRequest = (id, updates) => {
    setRequests((current) =>
      current.map((request) =>
        request.id === id
          ? { ...request, ...updates, updated: '22 Dec 2026' }
          : request
      )
    )

    setSelectedRequest((current) =>
      current ? { ...current, ...updates, updated: '22 Dec 2026' } : current
    )
  }

  const submitReply = () => {
    if (!reply.trim() || !selectedRequest) return

    const newReply = {
      author: 'Admin',
      text: reply.trim(),
      date: '22 Dec 2026 · Just now',
    }

    const updatedReplies = [...selectedRequest.replies, newReply]

    updateRequest(selectedRequest.id, {
      replies: updatedReplies,
      status: selectedRequest.status === 'Open' ? 'In Progress' : selectedRequest.status,
    })

    setReply('')
    showToast('Reply added to the conversation.')
  }

  const addInternalNote = () => {
    if (!internalNote.trim() || !selectedRequest) return

    const newNote = {
      author: 'Admin',
      text: internalNote.trim(),
      date: '22 Dec 2026 · Just now',
    }

    updateRequest(selectedRequest.id, {
      notes: [...selectedRequest.notes, newNote],
    })

    setInternalNote('')
    showToast('Internal note added.')
  }

  return (
    <>
      <style>{`
        .admin-requests {
          display: flex;
          flex-direction: column;
          gap: 24px;
          width: 100%;
          color: var(--foreground);
        }

        .admin-requests-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 15px;
        }

        .admin-requests-header h1 {
          margin: 0;
          font-size: clamp(24px, 3vw, 30px);
          font-weight: 650;
          letter-spacing: -.8px;
        }

        .admin-requests-header p {
          margin: 7px 0 0;
          color: var(--muted-foreground);
          font-size: 13px;
        }

        .admin-requests-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
        }

        .admin-requests-stat {
          padding: 18px;
          border: 1px solid var(--border);
          border-radius: 12px;
          background: var(--card);
        }

        .admin-requests-stat-icon {
          display: grid;
          place-items: center;
          width: 36px;
          height: 36px;
          border-radius: 9px;
          background: var(--muted);
          color: var(--gold);
        }

        .admin-requests-stat-value {
          margin-top: 17px;
          font-size: 24px;
          font-weight: 650;
        }

        .admin-requests-stat-label {
          margin-top: 5px;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .admin-requests-toolbar {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
        }

        .admin-requests-search {
          display: flex;
          align-items: center;
          gap: 9px;
          flex: 1;
          min-width: 220px;
          max-width: 370px;
          padding: 11px 13px;
          border: 1px solid var(--border);
          border-radius: 9px;
          background: var(--card);
          color: var(--muted-foreground);
        }

        .admin-requests-search input {
          width: 100%;
          border: 0;
          outline: 0;
          background: transparent;
          color: var(--foreground);
          font: inherit;
          font-size: 12px;
        }

        .admin-requests-search input::placeholder {
          color: var(--muted-foreground);
        }

        .admin-requests-filter {
          padding: 11px 12px;
          border: 1px solid var(--border);
          border-radius: 9px;
          outline: none;
          background: var(--card);
          color: var(--foreground);
          font: inherit;
          font-size: 11px;
          cursor: pointer;
        }

        .admin-requests-panel {
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 13px;
          background: var(--card);
        }

        .admin-requests-panel-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 18px 20px;
          border-bottom: 1px solid var(--border);
        }

        .admin-requests-panel-heading h2 {
          margin: 0;
          font-size: 14px;
          font-weight: 650;
        }

        .admin-requests-panel-heading span {
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .admin-requests-table-wrap {
          overflow-x: auto;
        }

        .admin-requests-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          white-space: nowrap;
        }

        .admin-requests-table th {
          padding: 14px 18px;
          color: var(--muted-foreground);
          font-size: 10px;
          font-weight: 550;
        }

        .admin-requests-table td {
          padding: 16px 18px;
          border-top: 1px solid var(--border);
          font-size: 11px;
        }

        .admin-requests-title {
          font-size: 12px;
          font-weight: 600;
        }

        .admin-requests-reference {
          margin-top: 5px;
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-requests-customer {
          font-size: 11px;
          font-weight: 550;
        }

        .admin-requests-category {
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-requests-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 6px 9px;
          border-radius: 6px;
          background: var(--muted);
          font-size: 10px;
        }

        .admin-requests-badge.open,
        .admin-requests-badge.high,
        .admin-requests-badge.urgent {
          color: #D4A017;
        }

        .admin-requests-badge.in-progress,
        .admin-requests-badge.awaiting-customer {
          color: #0D9DA1;
        }

        .admin-requests-badge.resolved {
          color: #16A36A;
        }

        .admin-requests-badge.closed,
        .admin-requests-badge.low {
          color: var(--muted-foreground);
        }

        .admin-requests-view {
          padding: 7px 10px;
          border: 1px solid var(--border);
          border-radius: 7px;
          background: transparent;
          color: var(--foreground);
          font-size: 10px;
          cursor: pointer;
        }

        .admin-requests-empty {
          padding: 45px 20px;
          color: var(--muted-foreground);
          text-align: center;
          font-size: 12px;
        }

        .admin-requests-modal-backdrop {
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

        .admin-requests-modal {
          display: flex;
          flex-direction: column;
          width: min(760px, 100%);
          max-height: 92vh;
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 15px;
          background: var(--card);
          color: var(--foreground);
        }

        .admin-requests-modal-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          padding: 20px;
          border-bottom: 1px solid var(--border);
        }

        .admin-requests-modal-header h2 {
          margin: 0;
          font-size: 17px;
        }

        .admin-requests-modal-header p {
          margin: 6px 0 0;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .admin-requests-close {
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

        .admin-requests-modal-body {
          display: flex;
          flex-direction: column;
          gap: 20px;
          padding: 20px;
          overflow-y: auto;
        }

        .admin-requests-detail-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 11px;
        }

        .admin-requests-detail {
          padding: 13px;
          border: 1px solid var(--border);
          border-radius: 9px;
          min-width: 0;
        }

        .admin-requests-detail-label {
          display: flex;
          align-items: center;
          gap: 7px;
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-requests-detail-value {
          margin-top: 8px;
          font-size: 12px;
          font-weight: 600;
          overflow-wrap: anywhere;
        }

        .admin-requests-description {
          color: var(--muted-foreground);
          font-size: 12px;
          line-height: 1.7;
        }

        .admin-requests-section h3 {
          margin: 0 0 12px;
          font-size: 12px;
          font-weight: 650;
        }

        .admin-requests-field {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .admin-requests-field label {
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-requests-field select,
        .admin-requests-field textarea,
        .admin-requests-field input {
          width: 100%;
          box-sizing: border-box;
          padding: 11px;
          border: 1px solid var(--border);
          border-radius: 8px;
          outline: none;
          background: var(--background);
          color: var(--foreground);
          font: inherit;
          font-size: 11px;
        }

        .admin-requests-field textarea {
          min-height: 85px;
          resize: vertical;
          line-height: 1.6;
        }

        .admin-requests-management {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 10px;
        }

        .admin-requests-conversation {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .admin-requests-message {
          padding: 12px;
          border: 1px solid var(--border);
          border-radius: 9px;
          background: var(--background);
        }

        .admin-requests-message-header {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
          font-size: 10px;
        }

        .admin-requests-message-header strong {
          font-weight: 650;
        }

        .admin-requests-message-header span {
          color: var(--muted-foreground);
        }

        .admin-requests-message p {
          margin: 9px 0 0;
          color: var(--muted-foreground);
          font-size: 11px;
          line-height: 1.6;
        }

        .admin-requests-note {
          border-left: 3px solid var(--gold);
        }

        .admin-requests-submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 10px 13px;
          border: 0;
          border-radius: 8px;
          background: var(--gold);
          color: #0A0A0F;
          font-size: 11px;
          font-weight: 650;
          cursor: pointer;
        }

        .admin-requests-secondary {
          padding: 10px 13px;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: transparent;
          color: var(--foreground);
          font-size: 11px;
          cursor: pointer;
        }

        .admin-requests-form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 9px;
        }

        .admin-requests-toast {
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
          .admin-requests-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .admin-requests-management {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .admin-requests-toolbar {
            align-items: stretch;
          }

          .admin-requests-search {
            max-width: none;
          }

          .admin-requests-filter {
            flex: 1;
          }

          .admin-requests-detail-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <main className="admin-requests">
        <header className="admin-requests-header">
          <div>
            <h1>Requests & Support</h1>
            <p>Review customer requests, coordinate support and track resolutions.</p>
          </div>
        </header>

        <section className="admin-requests-stats">
          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <article className="admin-requests-stat" key={stat.label}>
                <div className="admin-requests-stat-icon">
                  <Icon size={17} />
                </div>
                <div className="admin-requests-stat-value">{stat.value}</div>
                <div className="admin-requests-stat-label">{stat.label}</div>
              </article>
            )
          })}
        </section>

        <section className="admin-requests-toolbar">
          <div className="admin-requests-search">
            <LuSearch size={16} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search requests, customers or references..."
            />
          </div>

          <select
            className="admin-requests-filter"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option>All Requests</option>
            {requestStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>

          <select
            className="admin-requests-filter"
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
          >
            <option>All Categories</option>
            {requestCategories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>

          <select
            className="admin-requests-filter"
            value={priorityFilter}
            onChange={(event) => setPriorityFilter(event.target.value)}
          >
            <option>All Priorities</option>
            {priorities.map((priority) => (
              <option key={priority}>{priority}</option>
            ))}
          </select>
        </section>

        <section className="admin-requests-panel">
          <div className="admin-requests-panel-heading">
            <h2>Customer Requests</h2>
            <span>{filteredRequests.length} requests found</span>
          </div>

          <div className="admin-requests-table-wrap">
            <table className="admin-requests-table">
              <thead>
                <tr>
                  <th>Request</th>
                  <th>Customer</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Assigned To</th>
                  <th>Status</th>
                  <th>Submitted</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredRequests.map((request) => (
                  <tr key={request.id}>
                    <td>
                      <div className="admin-requests-title">{request.title}</div>
                      <div className="admin-requests-reference">{request.id}</div>
                    </td>
                    <td>
                      <div className="admin-requests-customer">{request.customer}</div>
                    </td>
                    <td>
                      <div className="admin-requests-category">{request.category}</div>
                    </td>
                    <td>
                      <span className={`admin-requests-badge ${request.priority.toLowerCase()}`}>
                        {request.priority}
                      </span>
                    </td>
                    <td>{request.assigned}</td>
                    <td>
                      <span className={`admin-requests-badge ${formatStatus(request.status)}`}>
                        {request.status}
                      </span>
                    </td>
                    <td>{request.submitted}</td>
                    <td>
                      <button
                        className="admin-requests-view"
                        onClick={() => {
                          setSelectedRequest(request)
                          setReply('')
                          setInternalNote('')
                        }}
                      >
                        View Request <LuArrowUpRight size={12} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredRequests.length === 0 && (
              <div className="admin-requests-empty">
                No requests match your search.
              </div>
            )}
          </div>
        </section>
      </main>

      {selectedRequest && (
        <div
          className="admin-requests-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedRequest(null)
            }
          }}
        >
          <section className="admin-requests-modal">
            <header className="admin-requests-modal-header">
              <div>
                <h2>{selectedRequest.title}</h2>
                <p>{selectedRequest.id} · {selectedRequest.customer}</p>
              </div>

              <button
                className="admin-requests-close"
                onClick={() => setSelectedRequest(null)}
                aria-label="Close request"
              >
                <LuX size={17} />
              </button>
            </header>

            <div className="admin-requests-modal-body">
              <section className="admin-requests-detail-grid">
                <div className="admin-requests-detail">
                  <div className="admin-requests-detail-label"><LuUserRound size={13} /> Customer</div>
                  <div className="admin-requests-detail-value">{selectedRequest.customer}</div>
                </div>
                <div className="admin-requests-detail">
                  <div className="admin-requests-detail-label"><LuMail size={13} /> Contact</div>
                  <div className="admin-requests-detail-value">{selectedRequest.email}</div>
                </div>
                <div className="admin-requests-detail">
                  <div className="admin-requests-detail-label"><LuFolderKanban size={13} /> Project</div>
                  <div className="admin-requests-detail-value">{selectedRequest.project}</div>
                </div>
                <div className="admin-requests-detail">
                  <div className="admin-requests-detail-label"><LuCalendarDays size={13} /> Submitted</div>
                  <div className="admin-requests-detail-value">{selectedRequest.submitted}</div>
                </div>
              </section>

              <section>
                <h3 className="admin-requests-section-title">Request Description</h3>
                <p className="admin-requests-description">{selectedRequest.description}</p>
              </section>

              <section className="admin-requests-management">
                <div className="admin-requests-field">
                  <label>Request Status</label>
                  <select
                    value={selectedRequest.status}
                    onChange={(event) =>
                      updateRequest(selectedRequest.id, { status: event.target.value })
                    }
                  >
                    {requestStatuses.map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                </div>

                <div className="admin-requests-field">
                  <label>Priority</label>
                  <select
                    value={selectedRequest.priority}
                    onChange={(event) =>
                      updateRequest(selectedRequest.id, { priority: event.target.value })
                    }
                  >
                    {priorities.map((priority) => (
                      <option key={priority}>{priority}</option>
                    ))}
                  </select>
                </div>

                <div className="admin-requests-field">
                  <label>Assigned Team Member</label>
                  <select
                    value={selectedRequest.assigned}
                    onChange={(event) =>
                      updateRequest(selectedRequest.id, { assigned: event.target.value })
                    }
                  >
                    <option>Unassigned</option>
                    {teamMembers.map((member) => (
                      <option key={member}>{member}</option>
                    ))}
                  </select>
                </div>
              </section>

              <section className="admin-requests-section">
                <h3>Customer Conversation</h3>
                <div className="admin-requests-conversation">
                  {selectedRequest.replies.length ? (
                    selectedRequest.replies.map((message, index) => (
                      <article className="admin-requests-message" key={index}>
                        <div className="admin-requests-message-header">
                          <strong>{message.author}</strong>
                          <span>{message.date}</span>
                        </div>
                        <p>{message.text}</p>
                      </article>
                    ))
                  ) : (
                    <p className="admin-requests-description">No replies yet.</p>
                  )}
                </div>
              </section>

              <section className="admin-requests-section">
                <h3>Send Customer Reply</h3>
                <div className="admin-requests-field">
                  <textarea
                    value={reply}
                    onChange={(event) => setReply(event.target.value)}
                    placeholder="Write a response to the customer..."
                  />
                </div>
                <div className="admin-requests-form-actions">
                  <button
                    className="admin-requests-submit"
                    onClick={submitReply}
                    disabled={!reply.trim()}
                  >
                    <LuSend size={14} /> Send Reply
                  </button>
                </div>
              </section>

              <section className="admin-requests-section">
                <h3>Internal Notes</h3>
                <div className="admin-requests-conversation">
                  {selectedRequest.notes.length ? (
                    selectedRequest.notes.map((note, index) => (
                      <article className="admin-requests-message admin-requests-note" key={index}>
                        <div className="admin-requests-message-header">
                          <strong>{note.author}</strong>
                          <span>{note.date}</span>
                        </div>
                        <p>{note.text}</p>
                      </article>
                    ))
                  ) : (
                    <p className="admin-requests-description">No internal notes have been added.</p>
                  )}
                </div>

                <div className="admin-requests-field">
                  <textarea
                    value={internalNote}
                    onChange={(event) => setInternalNote(event.target.value)}
                    placeholder="Add an internal note visible only to the team..."
                  />
                </div>
                <div className="admin-requests-form-actions">
                  <button
                    className="admin-requests-secondary"
                    onClick={addInternalNote}
                    disabled={!internalNote.trim()}
                  >
                    <LuPlus size={13} /> Add Internal Note
                  </button>
                </div>
              </section>
            </div>
          </section>
        </div>
      )}

      {toast && <div className="admin-requests-toast">{toast}</div>}
    </>
  )
}
