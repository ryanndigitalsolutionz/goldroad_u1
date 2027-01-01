
import { useMemo, useState } from 'react'
import {
  LuSearch,
  LuSlidersHorizontal,
  LuFolderKanban,
  LuClock3,
  LuCircleCheck,
  LuFileText,
  LuArrowUpRight,
  LuArrowRight,
  LuX,
  LuCalendarDays,
  LuUserRound,
  LuWallet,
  LuClipboardList,
  LuExternalLink,
  LuChevronDown,
  LuPlus,
} from 'react-icons/lu'

const initialProjects = [
  {
    id: 'GRU-2026-001',
    title: 'Business Website Development',
    customer: 'Anika Initiative',
    email: 'info@anikainitiative.com',
    service: 'Website Design/Hosting',
    fee: 40000,
    paid: 30000,
    progress: 75,
    status: 'In Development',
    priority: 'Normal',
    duration: '1–3 months',
    startDate: '02 Dec 2026',
    deliveryDate: '28 Dec 2026',
    team: ['Daniel', 'Ryan'],
    milestone: 'Frontend Development',
    specifications: 'A responsive organisational website with service pages, contact forms and an administrative content management experience.',
    paymentArrangement: '50% initial, 25% intermediate, 25% final',
    sowStatus: 'Accepted',
  },
  {
    id: 'GRU-2026-002',
    title: 'Payment Integration',
    customer: 'Nexa Solutions',
    email: 'hello@nexasolutions.co.ke',
    service: 'Payment Microservices',
    fee: 30000,
    paid: 15000,
    progress: 45,
    status: 'In Development',
    priority: 'High',
    duration: 'Less than one month',
    startDate: '10 Dec 2026',
    deliveryDate: '29 Dec 2026',
    team: ['Daniel'],
    milestone: 'API Integration',
    specifications: 'Integration of payment processing capabilities into the customer platform.',
    paymentArrangement: '50% initial, 25% intermediate, 25% final',
    sowStatus: 'Accepted',
  },
  {
    id: 'GRU-2026-003',
    title: 'Annual Website Maintenance',
    customer: 'Urban Spaces',
    email: 'admin@urbanspaces.co.ke',
    service: 'Website Design/Hosting',
    fee: 24000,
    paid: 24000,
    progress: 100,
    status: 'Active',
    priority: 'Normal',
    duration: '12 months',
    startDate: '01 Dec 2026',
    deliveryDate: '30 Nov 2027',
    team: ['Ryan'],
    milestone: 'Ongoing Maintenance',
    specifications: 'Annual website maintenance and technical support.',
    paymentArrangement: 'Annual fee paid upfront',
    sowStatus: 'Accepted',
  },
  {
    id: 'GRU-2026-004',
    title: 'Brand Identity Refresh',
    customer: 'Mavuno Enterprises',
    email: 'hello@mavuno.co.ke',
    service: 'Graphic Design',
    fee: 18000,
    paid: 0,
    progress: 0,
    status: 'Awaiting Agreement',
    priority: 'Normal',
    duration: 'Less than one month',
    startDate: 'Not started',
    deliveryDate: 'Not agreed',
    team: [],
    milestone: 'Awaiting SOW acceptance',
    specifications: 'A visual brand refresh including logo refinement and supporting brand assets.',
    paymentArrangement: 'Awaiting agreement',
    sowStatus: 'Pending',
  },
  {
    id: 'GRU-2026-005',
    title: 'Domain Registration',
    customer: 'BrightPath Academy',
    email: 'contact@brightpath.co.ke',
    service: 'Domain Registration/Hosting',
    fee: 8500,
    paid: 0,
    progress: 0,
    status: 'Under Review',
    priority: 'Normal',
    duration: 'Not agreed',
    startDate: 'Not started',
    deliveryDate: 'Not agreed',
    team: [],
    milestone: 'Project assessment',
    specifications: 'Domain registration and hosting requirements submitted for review.',
    paymentArrangement: 'Not configured',
    sowStatus: 'Not prepared',
  },
  {
    id: 'GRU-2026-006',
    title: 'Website SSL Configuration',
    customer: 'Northstar Traders',
    email: 'support@northstar.co.ke',
    service: 'SSL Certificates',
    fee: 12000,
    paid: 0,
    progress: 0,
    status: 'Awaiting Review',
    priority: 'High',
    duration: 'Not agreed',
    startDate: 'Not started',
    deliveryDate: 'Not agreed',
    team: [],
    milestone: 'Submission review',
    specifications: 'SSL certificate configuration and deployment for an existing website.',
    paymentArrangement: 'Not configured',
    sowStatus: 'Not prepared',
  },
]

const statusOptions = [
  'All Projects',
  'Under Review',
  'Awaiting Review',
  'Awaiting Agreement',
  'In Development',
  'Active',
  'Completed',
  'Cancelled',
]

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    maximumFractionDigits: 0,
  }).format(amount)

const statusClass = (status) => {
  const classes = {
    'In Development': 'development',
    Active: 'active',
    Completed: 'completed',
    'Under Review': 'review',
    'Awaiting Review': 'review',
    'Awaiting Agreement': 'agreement',
    Cancelled: 'cancelled',
  }

  return classes[status] || 'review'
}

export default function Projects() {
  const [projects, setProjects] = useState(initialProjects)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All Projects')
  const [selectedProject, setSelectedProject] = useState(null)
  const [editingProject, setEditingProject] = useState(false)
  const [newStatus, setNewStatus] = useState('')
  const [newProgress, setNewProgress] = useState(0)
  const [newTeam, setNewTeam] = useState('')
  const [toast, setToast] = useState('')

  const stats = [
    {
      label: 'Total Projects',
      value: projects.length,
      icon: LuFolderKanban,
    },
    {
      label: 'In Development',
      value: projects.filter((p) => p.status === 'In Development').length,
      icon: LuClock3,
    },
    {
      label: 'Awaiting Review',
      value: projects.filter((p) =>
        ['Under Review', 'Awaiting Review', 'Awaiting Agreement'].includes(p.status)
      ).length,
      icon: LuFileText,
    },
    {
      label: 'Completed / Active',
      value: projects.filter((p) =>
        ['Completed', 'Active'].includes(p.status)
      ).length,
      icon: LuCircleCheck,
    },
  ]

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch = [
        project.title,
        project.customer,
        project.id,
        project.service,
      ].some((value) => value.toLowerCase().includes(search.toLowerCase()))

      const matchesStatus =
        statusFilter === 'All Projects' || project.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [projects, search, statusFilter])

  const openProject = (project) => {
    setSelectedProject(project)
    setEditingProject(false)
    setNewStatus(project.status)
    setNewProgress(project.progress)
    setNewTeam(project.team.join(', '))
  }

  const saveChanges = () => {
    setProjects((current) =>
      current.map((project) =>
        project.id === selectedProject.id
          ? {
              ...project,
              status: newStatus,
              progress: Number(newProgress),
              team: newTeam
                .split(',')
                .map((member) => member.trim())
                .filter(Boolean),
            }
          : project
      )
    )

    setSelectedProject((current) => ({
      ...current,
      status: newStatus,
      progress: Number(newProgress),
      team: newTeam
        .split(',')
        .map((member) => member.trim())
        .filter(Boolean),
    }))

    setEditingProject(false)
    setToast('Project changes saved.')
    window.setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <style>{`
        .admin-projects {
          display: flex;
          flex-direction: column;
          gap: 25px;
          width: 100%;
          color: var(--foreground);
        }

        .admin-projects-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 15px;
        }

        .admin-projects-header h1 {
          margin: 0;
          font-size: clamp(24px, 3vw, 30px);
          font-weight: 650;
          letter-spacing: -.8px;
        }

        .admin-projects-header p {
          margin: 7px 0 0;
          color: var(--muted-foreground);
          font-size: 13px;
        }

        .admin-projects-primary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 11px 15px;
          border: 0;
          border-radius: 8px;
          background: var(--gold);
          color: #0A0A0F;
          font-size: 12px;
          font-weight: 650;
          cursor: pointer;
        }

        .admin-projects-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
        }

        .admin-projects-stat {
          padding: 18px;
          border: 1px solid var(--border);
          border-radius: 12px;
          background: var(--card);
        }

        .admin-projects-stat-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .admin-projects-stat-icon {
          display: grid;
          place-items: center;
          width: 35px;
          height: 35px;
          border-radius: 9px;
          background: var(--muted);
          color: var(--gold);
        }

        .admin-projects-stat-value {
          margin-top: 17px;
          font-size: 24px;
          font-weight: 650;
        }

        .admin-projects-stat-label {
          margin-top: 5px;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .admin-projects-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }

        .admin-projects-search {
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

        .admin-projects-search input {
          width: 100%;
          border: 0;
          outline: 0;
          background: transparent;
          color: var(--foreground);
          font: inherit;
          font-size: 12px;
        }

        .admin-projects-search input::placeholder {
          color: var(--muted-foreground);
        }

        .admin-projects-filter {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 11px 13px;
          border: 1px solid var(--border);
          border-radius: 9px;
          background: var(--card);
          color: var(--foreground);
          font: inherit;
          font-size: 12px;
          outline: none;
          cursor: pointer;
        }

        .admin-projects-table-panel {
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 13px;
          background: var(--card);
        }

        .admin-projects-table-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 18px 20px;
          border-bottom: 1px solid var(--border);
        }

        .admin-projects-table-heading h2 {
          margin: 0;
          font-size: 14px;
          font-weight: 650;
        }

        .admin-projects-table-heading span {
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .admin-projects-table-wrap {
          overflow-x: auto;
        }

        .admin-projects-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          white-space: nowrap;
        }

        .admin-projects-table th {
          padding: 14px 18px;
          color: var(--muted-foreground);
          font-size: 10px;
          font-weight: 550;
        }

        .admin-projects-table td {
          padding: 16px 18px;
          border-top: 1px solid var(--border);
          font-size: 11px;
        }

        .admin-projects-name {
          font-size: 12px;
          font-weight: 600;
        }

        .admin-projects-reference {
          margin-top: 5px;
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-projects-customer {
          font-size: 11px;
          font-weight: 550;
        }

        .admin-projects-service {
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-projects-status {
          display: inline-flex;
          padding: 6px 9px;
          border-radius: 6px;
          background: var(--muted);
          font-size: 10px;
        }

        .admin-projects-status.development {
          color: var(--gold);
        }

        .admin-projects-status.active,
        .admin-projects-status.completed {
          color: #16A36A;
        }

        .admin-projects-status.review {
          color: #D4A017;
        }

        .admin-projects-status.agreement {
          color: #0D9DA1;
        }

        .admin-projects-status.cancelled {
          color: #D46B6B;
        }

        .admin-projects-row-progress {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .admin-projects-mini-track {
          width: 65px;
          height: 5px;
          overflow: hidden;
          border-radius: 5px;
          background: var(--muted);
        }

        .admin-projects-mini-fill {
          height: 100%;
          border-radius: inherit;
          background: var(--teal);
        }

        .admin-projects-view-btn {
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

        .admin-projects-empty {
          padding: 50px 20px;
          text-align: center;
          color: var(--muted-foreground);
          font-size: 12px;
        }

        .admin-projects-modal-backdrop {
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

        .admin-projects-modal {
          width: min(650px, 100%);
          max-height: 90vh;
          overflow-y: auto;
          border: 1px solid var(--border);
          border-radius: 15px;
          background: var(--card);
          color: var(--foreground);
        }

        .admin-projects-modal-header {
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

        .admin-projects-modal-header h2 {
          margin: 0;
          font-size: 17px;
        }

        .admin-projects-modal-header p {
          margin: 6px 0 0;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .admin-projects-close {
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

        .admin-projects-modal-body {
          display: flex;
          flex-direction: column;
          gap: 20px;
          padding: 20px;
        }

        .admin-projects-detail-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }

        .admin-projects-detail {
          padding: 13px;
          border: 1px solid var(--border);
          border-radius: 9px;
        }

        .admin-projects-detail-label {
          display: flex;
          align-items: center;
          gap: 7px;
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-projects-detail-value {
          margin-top: 9px;
          font-size: 12px;
          font-weight: 600;
          overflow-wrap: anywhere;
        }

        .admin-projects-section-title {
          margin: 0 0 10px;
          font-size: 12px;
          font-weight: 650;
        }

        .admin-projects-description {
          color: var(--muted-foreground);
          font-size: 12px;
          line-height: 1.7;
        }

        .admin-projects-modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 9px;
          padding-top: 15px;
          border-top: 1px solid var(--border);
        }

        .admin-projects-secondary-btn {
          padding: 10px 14px;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: transparent;
          color: var(--foreground);
          font-size: 11px;
          cursor: pointer;
        }

        .admin-projects-edit-form {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .admin-projects-field label {
          display: block;
          margin-bottom: 7px;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .admin-projects-field input,
        .admin-projects-field select {
          width: 100%;
          box-sizing: border-box;
          padding: 11px;
          border: 1px solid var(--border);
          border-radius: 8px;
          outline: none;
          background: var(--background);
          color: var(--foreground);
          font: inherit;
          font-size: 12px;
        }

        .admin-projects-toast {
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
          .admin-projects-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 520px) {
          .admin-projects-stats {
            gap: 9px;
          }

          .admin-projects-stat {
            padding: 13px;
          }

          .admin-projects-stat-value {
            font-size: 20px;
          }

          .admin-projects-toolbar {
            align-items: stretch;
          }

          .admin-projects-search {
            max-width: none;
          }

          .admin-projects-filter {
            width: 100%;
          }

          .admin-projects-detail-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="admin-projects">
        <header className="admin-projects-header">
          <div>
            <h1>Projects</h1>
            <p>Review, coordinate and monitor customer projects.</p>
          </div>
        </header>

        <section className="admin-projects-stats">
          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <article className="admin-projects-stat" key={stat.label}>
                <div className="admin-projects-stat-top">
                  <div className="admin-projects-stat-icon">
                    <Icon size={17} />
                  </div>
                  <LuArrowUpRight size={15} color="var(--muted-foreground)" />
                </div>
                <div className="admin-projects-stat-value">{stat.value}</div>
                <div className="admin-projects-stat-label">{stat.label}</div>
              </article>
            )
          })}
        </section>

        <section className="admin-projects-toolbar">
          <div className="admin-projects-search">
            <LuSearch size={16} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search projects, customers or references..."
            />
          </div>

          <select
            className="admin-projects-filter"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </section>

        <section className="admin-projects-table-panel">
          <div className="admin-projects-table-heading">
            <h2>All Projects</h2>
            <span>{filteredProjects.length} projects found</span>
          </div>

          <div className="admin-projects-table-wrap">
            <table className="admin-projects-table">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Customer</th>
                  <th>Service</th>
                  <th>Project Fee</th>
                  <th>Progress</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredProjects.map((project) => (
                  <tr key={project.id}>
                    <td>
                      <div className="admin-projects-name">{project.title}</div>
                      <div className="admin-projects-reference">{project.id}</div>
                    </td>
                    <td>
                      <div className="admin-projects-customer">{project.customer}</div>
                    </td>
                    <td>
                      <div className="admin-projects-service">{project.service}</div>
                    </td>
                    <td>{formatCurrency(project.fee)}</td>
                    <td>
                      <div className="admin-projects-row-progress">
                        <div className="admin-projects-mini-track">
                          <div
                            className="admin-projects-mini-fill"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        {project.progress}%
                      </div>
                    </td>
                    <td>
                      <span className={`admin-projects-status ${statusClass(project.status)}`}>
                        {project.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="admin-projects-view-btn"
                        onClick={() => openProject(project)}
                      >
                        View <LuArrowUpRight size={12} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredProjects.length === 0 && (
              <div className="admin-projects-empty">
                No projects match your search.
              </div>
            )}
          </div>
        </section>
      </div>

      {selectedProject && (
        <div
          className="admin-projects-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProject(null)
            }
          }}
        >
          <section className="admin-projects-modal">
            <header className="admin-projects-modal-header">
              <div>
                <h2>{selectedProject.title}</h2>
                <p>{selectedProject.id} · {selectedProject.customer}</p>
              </div>
              <button
                className="admin-projects-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <LuX size={17} />
              </button>
            </header>

            <div className="admin-projects-modal-body">
              {!editingProject ? (
                <>
                  <div className="admin-projects-detail-grid">
                    <div className="admin-projects-detail">
                      <div className="admin-projects-detail-label"><LuFolderKanban size={13} /> Status</div>
                      <div className="admin-projects-detail-value">{selectedProject.status}</div>
                    </div>
                    <div className="admin-projects-detail">
                      <div className="admin-projects-detail-label"><LuWallet size={13} /> Project Fee</div>
                      <div className="admin-projects-detail-value">{formatCurrency(selectedProject.fee)}</div>
                    </div>
                    <div className="admin-projects-detail">
                      <div className="admin-projects-detail-label"><LuWallet size={13} /> Amount Paid</div>
                      <div className="admin-projects-detail-value">{formatCurrency(selectedProject.paid)}</div>
                    </div>
                    <div className="admin-projects-detail">
                      <div className="admin-projects-detail-label"><LuCalendarDays size={13} /> Delivery Estimate</div>
                      <div className="admin-projects-detail-value">{selectedProject.deliveryDate}</div>
                    </div>
                    <div className="admin-projects-detail">
                      <div className="admin-projects-detail-label"><LuUserRound size={13} /> Customer Contact</div>
                      <div className="admin-projects-detail-value">{selectedProject.email}</div>
                    </div>
                    <div className="admin-projects-detail">
                      <div className="admin-projects-detail-label"><LuFileText size={13} /> SOW Status</div>
                      <div className="admin-projects-detail-value">{selectedProject.sowStatus}</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="admin-projects-section-title">Project Specifications</h3>
                    <p className="admin-projects-description">{selectedProject.specifications}</p>
                  </div>

                  <div>
                    <h3 className="admin-projects-section-title">Project Details</h3>
                    <p className="admin-projects-description">
                      <strong>Service:</strong> {selectedProject.service}<br />
                      <strong>Duration:</strong> {selectedProject.duration}<br />
                      <strong>Current milestone:</strong> {selectedProject.milestone}<br />
                      <strong>Payment arrangement:</strong> {selectedProject.paymentArrangement}<br />
                      <strong>Assigned team:</strong> {selectedProject.team.length ? selectedProject.team.join(', ') : 'Not assigned'}
                    </p>
                  </div>

                  <div>
                    <h3 className="admin-projects-section-title">Development Progress</h3>
                    <div className="admin-projects-row-progress">
                      <div className="admin-projects-mini-track" style={{ flex: 1 }}>
                        <div className="admin-projects-mini-fill" style={{ width: `${selectedProject.progress}%` }} />
                      </div>
                      <strong style={{ fontSize: 12 }}>{selectedProject.progress}%</strong>
                    </div>
                  </div>

                  <div className="admin-projects-modal-actions">
                    <button className="admin-projects-secondary-btn" onClick={() => setSelectedProject(null)}>
                      Close
                    </button>
                    <button className="admin-projects-primary-btn" onClick={() => setEditingProject(true)}>
                      Manage Project <LuArrowRight size={14} />
                    </button>
                  </div>
                </>
              ) : (
                <div className="admin-projects-edit-form">
                  <div className="admin-projects-field">
                    <label>Project Status</label>
                    <select value={newStatus} onChange={(event) => setNewStatus(event.target.value)}>
                      {statusOptions.filter((status) => status !== 'All Projects').map((status) => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </div>

                  <div className="admin-projects-field">
                    <label>Progress (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={newProgress}
                      onChange={(event) => setNewProgress(event.target.value)}
                    />
                  </div>

                  <div className="admin-projects-field">
                    <label>Assigned Team Members (comma separated)</label>
                    <input
                      value={newTeam}
                      onChange={(event) => setNewTeam(event.target.value)}
                      placeholder="e.g. Daniel, Ryan"
                    />
                  </div>

                  <div className="admin-projects-modal-actions">
                    <button className="admin-projects-secondary-btn" onClick={() => setEditingProject(false)}>
                      Cancel
                    </button>
                    <button className="admin-projects-primary-btn" onClick={saveChanges}>
                      Save Changes
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {toast && <div className="admin-projects-toast">{toast}</div>}
    </>
  )
}
