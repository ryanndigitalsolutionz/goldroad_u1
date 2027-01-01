
import { useMemo, useState } from 'react'
import {
  LuSearch,
  LuUsers,
  LuUserPlus,
  LuFolderKanban,
  LuClipboardList,
  LuCircleCheck,
  LuClock3,
  LuMail,
  LuPhone,
  LuShieldCheck,
  LuShield,
  LuX,
  LuArrowUpRight,
  LuArrowRight,
  LuCalendarDays,
  LuBriefcaseBusiness,
  LuActivity,
  LuPlus,
  LuPencil,
  LuTrash2,
  LuEllipsis,
} from 'react-icons/lu'

const initialMembers = [
  {
    id: 'TEAM-001',
    name: 'Ryan',
    fullName: 'Ryan Makori',
    email: 'ryan@goldroadu1.co.ke',
    phone: '+254 700 000 001',
    role: 'Founder & Product Lead',
    department: 'Management',
    status: 'Active',
    projects: 3,
    tasks: 8,
    completedTasks: 5,
    joined: '01 Dec 2026',
    skills: ['Product Architecture', 'Backend Integration', 'Project Management'],
    permissions: ['Project Management', 'Customer Management', 'Administration'],
    assignments: [
      { name: 'Business Website Development', reference: 'GRU-2026-001', role: 'Product Lead', status: 'In Development' },
      { name: 'Annual Website Maintenance', reference: 'GRU-2026-003', role: 'Maintenance', status: 'Active' },
      { name: 'Brand Identity Refresh', reference: 'GRU-2026-004', role: 'Project Oversight', status: 'Under Review' },
    ],
  },
  {
    id: 'TEAM-002',
    name: 'Daniel',
    fullName: 'Daniel',
    email: 'daniel@goldroadu1.co.ke',
    phone: '+254 700 000 002',
    role: 'Backend Developer',
    department: 'Development',
    status: 'Active',
    projects: 2,
    tasks: 7,
    completedTasks: 3,
    joined: '01 Dec 2026',
    skills: ['Backend Development', 'API Integration', 'Database Management'],
    permissions: ['Project Management', 'Technical Support'],
    assignments: [
      { name: 'Business Website Development', reference: 'GRU-2026-001', role: 'Backend Developer', status: 'In Development' },
      { name: 'Payment Integration', reference: 'GRU-2026-002', role: 'Backend Developer', status: 'In Development' },
    ],
  },
  {
    id: 'TEAM-003',
    name: 'Ray',
    fullName: 'Ray Brian',
    email: 'ray@goldroadu1.co.ke',
    phone: '+254 700 000 003',
    role: 'Frontend Developer',
    department: 'Development',
    status: 'Active',
    projects: 2,
    tasks: 6,
    completedTasks: 4,
    joined: '01 Dec 2026',
    skills: ['Frontend Development', 'UI Styling', 'Web Animations'],
    permissions: ['Project Management'],
    assignments: [
      { name: 'Business Website Development', reference: 'GRU-2026-001', role: 'Frontend Developer', status: 'In Development' },
      { name: 'Payment Integration', reference: 'GRU-2026-002', role: 'Interface Development', status: 'In Development' },
    ],
  },
]

const formatStatus = (status) => status.toLowerCase().replaceAll(' ', '-')

export default function TeamManagement() {
  const [members, setMembers] = useState(initialMembers)
  const [search, setSearch] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('All Departments')
  const [statusFilter, setStatusFilter] = useState('All Statuses')
  const [selectedMember, setSelectedMember] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingMember, setEditingMember] = useState(false)
  const [toast, setToast] = useState('')

  const [newMember, setNewMember] = useState({
    fullName: '',
    email: '',
    role: 'Frontend Developer',
    department: 'Development',
  })

  const stats = [
    {
      label: 'Total Team Members',
      value: members.length,
      icon: LuUsers,
    },
    {
      label: 'Active Members',
      value: members.filter((member) => member.status === 'Active').length,
      icon: LuCircleCheck,
    },
    {
      label: 'Assigned Projects',
      value: members.reduce((sum, member) => sum + member.projects, 0),
      icon: LuFolderKanban,
    },
    {
      label: 'Completed Tasks',
      value: members.reduce((sum, member) => sum + member.completedTasks, 0),
      icon: LuClipboardList,
    },
  ]

  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      const query = search.toLowerCase()

      const matchesSearch = [
        member.fullName,
        member.email,
        member.role,
        member.id,
      ].some((value) => value.toLowerCase().includes(query))

      const matchesDepartment =
        departmentFilter === 'All Departments' ||
        member.department === departmentFilter

      const matchesStatus =
        statusFilter === 'All Statuses' ||
        member.status === statusFilter

      return matchesSearch && matchesDepartment && matchesStatus
    })
  }, [members, search, departmentFilter, statusFilter])

  const showToast = (message) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2500)
  }

  const updateMember = (id, updates) => {
    setMembers((current) =>
      current.map((member) =>
        member.id === id ? { ...member, ...updates } : member
      )
    )

    setSelectedMember((current) =>
      current ? { ...current, ...updates } : current
    )
  }

  const addMember = () => {
    if (!newMember.fullName.trim() || !newMember.email.trim()) return

    const member = {
      id: `TEAM-${String(members.length + 1).padStart(3, '0')}`,
      name: newMember.fullName.trim().split(' ')[0],
      fullName: newMember.fullName.trim(),
      email: newMember.email.trim(),
      phone: 'Not provided',
      role: newMember.role,
      department: newMember.department,
      status: 'Active',
      projects: 0,
      tasks: 0,
      completedTasks: 0,
      joined: '22 Dec 2026',
      skills: [],
      permissions: ['Project Management'],
      assignments: [],
    }

    setMembers((current) => [...current, member])
    setShowAddModal(false)
    setNewMember({
      fullName: '',
      email: '',
      role: 'Frontend Developer',
      department: 'Development',
    })
    showToast('Team member added to the demo.')
  }

  const saveMemberChanges = () => {
    if (!selectedMember) return

    updateMember(selectedMember.id, {
      role: selectedMember.role,
      department: selectedMember.department,
      status: selectedMember.status,
    })

    setEditingMember(false)
    showToast('Team member details updated.')
  }

  const togglePermission = (permission) => {
    const current = selectedMember.permissions || []
    const updated = current.includes(permission)
      ? current.filter((item) => item !== permission)
      : [...current, permission]

    updateMember(selectedMember.id, { permissions: updated })
  }

  return (
    <>
      <style>{`
        .admin-team {
          display: flex;
          flex-direction: column;
          gap: 25px;
          width: 100%;
          color: var(--foreground);
        }

        .admin-team-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 15px;
        }

        .admin-team-header h1 {
          margin: 0;
          font-size: clamp(24px, 3vw, 30px);
          font-weight: 650;
          letter-spacing: -.8px;
        }

        .admin-team-header p {
          margin: 7px 0 0;
          color: var(--muted-foreground);
          font-size: 13px;
        }

        .admin-team-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 11px 15px;
          border: 0;
          border-radius: 8px;
          background: var(--gold);
          color: #0A0A0F;
          font-size: 11px;
          font-weight: 650;
          cursor: pointer;
        }

        .admin-team-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
        }

        .admin-team-stat {
          padding: 18px;
          border: 1px solid var(--border);
          border-radius: 12px;
          background: var(--card);
        }

        .admin-team-stat-icon {
          display: grid;
          place-items: center;
          width: 36px;
          height: 36px;
          border-radius: 9px;
          background: var(--muted);
          color: var(--gold);
        }

        .admin-team-stat-value {
          margin-top: 17px;
          font-size: 24px;
          font-weight: 650;
        }

        .admin-team-stat-label {
          margin-top: 5px;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .admin-team-toolbar {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 11px;
        }

        .admin-team-search {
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

        .admin-team-search input {
          width: 100%;
          border: 0;
          outline: 0;
          background: transparent;
          color: var(--foreground);
          font: inherit;
          font-size: 12px;
        }

        .admin-team-search input::placeholder {
          color: var(--muted-foreground);
        }

        .admin-team-filter {
          padding: 11px 13px;
          border: 1px solid var(--border);
          border-radius: 9px;
          outline: none;
          background: var(--card);
          color: var(--foreground);
          font: inherit;
          font-size: 11px;
          cursor: pointer;
        }

        .admin-team-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 15px;
        }

        .admin-team-member {
          min-width: 0;
          padding: 19px;
          border: 1px solid var(--border);
          border-radius: 13px;
          background: var(--card);
        }

        .admin-team-member-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 10px;
        }

        .admin-team-avatar {
          display: grid;
          place-items: center;
          width: 46px;
          height: 46px;
          flex-shrink: 0;
          border-radius: 12px;
          background: var(--muted);
          color: var(--gold);
          font-size: 17px;
          font-weight: 700;
        }

        .admin-team-status {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 6px 9px;
          border-radius: 6px;
          background: var(--muted);
          font-size: 10px;
          color: var(--muted-foreground);
        }

        .admin-team-status.active {
          color: #16A36A;
        }

        .admin-team-status.inactive {
          color: #D46B6B;
        }

        .admin-team-member h3 {
          margin: 16px 0 5px;
          font-size: 14px;
          font-weight: 650;
        }

        .admin-team-role {
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .admin-team-email {
          margin-top: 12px;
          color: var(--muted-foreground);
          font-size: 10px;
          overflow-wrap: anywhere;
        }

        .admin-team-member-stats {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
          margin-top: 18px;
          padding: 13px 0;
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
        }

        .admin-team-member-stat span {
          display: block;
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-team-member-stat strong {
          display: block;
          margin-top: 6px;
          font-size: 16px;
          font-weight: 650;
        }

        .admin-team-card-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: 15px;
        }

        .admin-team-department {
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-team-view {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 10px;
          border: 1px solid var(--border);
          border-radius: 7px;
          background: transparent;
          color: var(--foreground);
          font-size: 10px;
          cursor: pointer;
        }

        .admin-team-empty {
          grid-column: 1 / -1;
          padding: 50px 20px;
          border: 1px solid var(--border);
          border-radius: 12px;
          color: var(--muted-foreground);
          text-align: center;
          font-size: 12px;
        }

        .admin-team-modal-backdrop {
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

        .admin-team-modal {
          width: min(680px, 100%);
          max-height: 90vh;
          overflow-y: auto;
          border: 1px solid var(--border);
          border-radius: 15px;
          background: var(--card);
          color: var(--foreground);
        }

        .admin-team-modal-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          padding: 20px;
          border-bottom: 1px solid var(--border);
        }

        .admin-team-modal-header h2 {
          margin: 0;
          font-size: 17px;
        }

        .admin-team-modal-header p {
          margin: 6px 0 0;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .admin-team-close {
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

        .admin-team-modal-body {
          display: flex;
          flex-direction: column;
          gap: 21px;
          padding: 20px;
        }

        .admin-team-profile {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .admin-team-profile .admin-team-avatar {
          width: 55px;
          height: 55px;
          font-size: 20px;
        }

        .admin-team-profile h3 {
          margin: 0;
          font-size: 15px;
        }

        .admin-team-profile p {
          margin: 5px 0 0;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .admin-team-detail-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 11px;
        }

        .admin-team-detail {
          padding: 13px;
          border: 1px solid var(--border);
          border-radius: 9px;
          min-width: 0;
        }

        .admin-team-detail-label {
          display: flex;
          align-items: center;
          gap: 7px;
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-team-detail-value {
          margin-top: 8px;
          font-size: 12px;
          font-weight: 600;
          overflow-wrap: anywhere;
        }

        .admin-team-section h3 {
          margin: 0 0 12px;
          font-size: 12px;
          font-weight: 650;
        }

        .admin-team-assignment {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 13px 0;
          border-top: 1px solid var(--border);
        }

        .admin-team-assignment strong {
          font-size: 11px;
        }

        .admin-team-assignment p {
          margin: 5px 0 0;
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-team-permissions {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .admin-team-permission {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 8px 10px;
          border: 1px solid var(--border);
          border-radius: 7px;
          background: var(--background);
          color: var(--foreground);
          font-size: 10px;
          cursor: pointer;
        }

        .admin-team-permission.enabled {
          border-color: var(--teal);
          color: var(--teal);
        }

        .admin-team-field {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .admin-team-field label {
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-team-field input,
        .admin-team-field select {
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

        .admin-team-form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 13px;
        }

        .admin-team-modal-actions {
          display: flex;
          justify-content: flex-end;
          flex-wrap: wrap;
          gap: 9px;
          padding-top: 15px;
          border-top: 1px solid var(--border);
        }

        .admin-team-secondary {
          padding: 10px 13px;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: transparent;
          color: var(--foreground);
          font-size: 11px;
          cursor: pointer;
        }

        .admin-team-toast {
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

        @media (max-width: 1050px) {
          .admin-team-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .admin-team-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .admin-team-grid {
            grid-template-columns: 1fr;
          }

          .admin-team-toolbar {
            align-items: stretch;
          }

          .admin-team-search {
            max-width: none;
          }

          .admin-team-filter {
            flex: 1;
          }

          .admin-team-detail-grid,
          .admin-team-form-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <main className="admin-team">
        <header className="admin-team-header">
          <div>
            <h1>Team Management</h1>
            <p>Coordinate your team, manage assignments and monitor workloads.</p>
          </div>

          <button
            className="admin-team-primary"
            onClick={() => setShowAddModal(true)}
          >
            <LuUserPlus size={15} /> Add Team Member
          </button>
        </header>

        <section className="admin-team-stats">
          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <article className="admin-team-stat" key={stat.label}>
                <div className="admin-team-stat-icon">
                  <Icon size={17} />
                </div>
                <div className="admin-team-stat-value">{stat.value}</div>
                <div className="admin-team-stat-label">{stat.label}</div>
              </article>
            )
          })}
        </section>

        <section className="admin-team-toolbar">
          <div className="admin-team-search">
            <LuSearch size={16} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search team members..."
            />
          </div>

          <select
            className="admin-team-filter"
            value={departmentFilter}
            onChange={(event) => setDepartmentFilter(event.target.value)}
          >
            <option>All Departments</option>
            <option>Management</option>
            <option>Development</option>
            <option>Design</option>
            <option>Operations</option>
          </select>

          <select
            className="admin-team-filter"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option>All Statuses</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </section>

        <section className="admin-team-grid">
          {filteredMembers.map((member) => (
            <article className="admin-team-member" key={member.id}>
              <div className="admin-team-member-top">
                <div className="admin-team-avatar">
                  {member.name.slice(0, 1).toUpperCase()}
                </div>

                <span className={`admin-team-status ${formatStatus(member.status)}`}>
                  {member.status}
                </span>
              </div>

              <h3>{member.fullName}</h3>
              <div className="admin-team-role">{member.role}</div>
              <div className="admin-team-email">
                <LuMail size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                {member.email}
              </div>

              <div className="admin-team-member-stats">
                <div className="admin-team-member-stat">
                  <span>Assigned Projects</span>
                  <strong>{member.projects}</strong>
                </div>
                <div className="admin-team-member-stat">
                  <span>Completed Tasks</span>
                  <strong>{member.completedTasks}/{member.tasks}</strong>
                </div>
              </div>

              <div className="admin-team-card-bottom">
                <span className="admin-team-department">{member.department}</span>
                <button
                  className="admin-team-view"
                  onClick={() => {
                    setSelectedMember(member)
                    setEditingMember(false)
                  }}
                >
                  View Profile <LuArrowUpRight size={12} />
                </button>
              </div>
            </article>
          ))}

          {filteredMembers.length === 0 && (
            <div className="admin-team-empty">
              No team members match your search.
            </div>
          )}
        </section>
      </main>

      {selectedMember && (
        <div
          className="admin-team-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedMember(null)
            }
          }}
        >
          <section className="admin-team-modal">
            <header className="admin-team-modal-header">
              <div>
                <h2>Team Member Profile</h2>
                <p>{selectedMember.id}</p>
              </div>
              <button
                className="admin-team-close"
                onClick={() => setSelectedMember(null)}
                aria-label="Close team member profile"
              >
                <LuX size={17} />
              </button>
            </header>

            <div className="admin-team-modal-body">
              <div className="admin-team-profile">
                <div className="admin-team-avatar">
                  {selectedMember.name.slice(0, 1).toUpperCase()}
                </div>
                <div>
                  <h3>{selectedMember.fullName}</h3>
                  <p>{selectedMember.role}</p>
                  <p>Joined {selectedMember.joined}</p>
                </div>
              </div>

              <section className="admin-team-detail-grid">
                <div className="admin-team-detail">
                  <div className="admin-team-detail-label"><LuMail size={13} /> Email</div>
                  <div className="admin-team-detail-value">{selectedMember.email}</div>
                </div>
                <div className="admin-team-detail">
                  <div className="admin-team-detail-label"><LuPhone size={13} /> Phone</div>
                  <div className="admin-team-detail-value">{selectedMember.phone}</div>
                </div>
                <div className="admin-team-detail">
                  <div className="admin-team-detail-label"><LuBriefcaseBusiness size={13} /> Department</div>
                  <div className="admin-team-detail-value">{selectedMember.department}</div>
                </div>
                <div className="admin-team-detail">
                  <div className="admin-team-detail-label"><LuActivity size={13} /> Account Status</div>
                  <div className="admin-team-detail-value">{selectedMember.status}</div>
                </div>
              </section>

              <section className="admin-team-section">
                <h3>Project Assignments</h3>
                {selectedMember.assignments.length ? (
                  selectedMember.assignments.map((assignment) => (
                    <div className="admin-team-assignment" key={assignment.reference}>
                      <div>
                        <strong>{assignment.name}</strong>
                        <p>{assignment.reference} · {assignment.role}</p>
                      </div>
                      <span className="admin-team-status">{assignment.status}</span>
                    </div>
                  ))
                ) : (
                  <p className="admin-team-role">No project assignments yet.</p>
                )}
              </section>

              <section className="admin-team-section">
                <h3>Skills & Responsibilities</h3>
                <div className="admin-team-permissions">
                  {selectedMember.skills.length ? (
                    selectedMember.skills.map((skill) => (
                      <span className="admin-team-permission" key={skill}>{skill}</span>
                    ))
                  ) : (
                    <span className="admin-team-role">No skills added.</span>
                  )}
                </div>
              </section>

              <section className="admin-team-section">
                <h3>Administrative Permissions</h3>
                <div className="admin-team-permissions">
                  {['Project Management', 'Customer Management', 'Technical Support', 'Administration'].map((permission) => (
                    <button
                      key={permission}
                      className={`admin-team-permission ${selectedMember.permissions.includes(permission) ? 'enabled' : ''}`}
                      onClick={() => togglePermission(permission)}
                    >
                      {selectedMember.permissions.includes(permission) ? (
                        <LuShieldCheck size={13} />
                      ) : (
                        <LuShield size={13} />
                      )}
                      {permission}
                    </button>
                  ))}
                </div>
              </section>

              {editingMember && (
                <section className="admin-team-form-grid">
                  <div className="admin-team-field">
                    <label>Role</label>
                    <select
                      value={selectedMember.role}
                      onChange={(event) =>
                        setSelectedMember((current) => ({ ...current, role: event.target.value }))
                      }
                    >
                      <option>Founder & Product Lead</option>
                      <option>Backend Developer</option>
                      <option>Frontend Developer</option>
                      <option>Designer</option>
                      <option>Project Manager</option>
                      <option>Support Specialist</option>
                    </select>
                  </div>

                  <div className="admin-team-field">
                    <label>Department</label>
                    <select
                      value={selectedMember.department}
                      onChange={(event) =>
                        setSelectedMember((current) => ({ ...current, department: event.target.value }))
                      }
                    >
                      <option>Management</option>
                      <option>Development</option>
                      <option>Design</option>
                      <option>Operations</option>
                    </select>
                  </div>

                  <div className="admin-team-field">
                    <label>Account Status</label>
                    <select
                      value={selectedMember.status}
                      onChange={(event) =>
                        setSelectedMember((current) => ({ ...current, status: event.target.value }))
                      }
                    >
                      <option>Active</option>
                      <option>Inactive</option>
                    </select>
                  </div>
                </section>
              )}

              <div className="admin-team-modal-actions">
                <button
                  className="admin-team-secondary"
                  onClick={() => setSelectedMember(null)}
                >
                  Close
                </button>

                {editingMember ? (
                  <button className="admin-team-primary" onClick={saveMemberChanges}>
                    Save Changes
                  </button>
                ) : (
                  <button
                    className="admin-team-primary"
                    onClick={() => setEditingMember(true)}
                  >
                    <LuPencil size={13} /> Edit Member
                  </button>
                )}
              </div>
            </div>
          </section>
        </div>
      )}

      {showAddModal && (
        <div
          className="admin-team-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowAddModal(false)
            }
          }}
        >
          <section className="admin-team-modal">
            <header className="admin-team-modal-header">
              <div>
                <h2>Add Team Member</h2>
                <p>Create a new member entry for the demo.</p>
              </div>
              <button
                className="admin-team-close"
                onClick={() => setShowAddModal(false)}
                aria-label="Close add member form"
              >
                <LuX size={17} />
              </button>
            </header>

            <div className="admin-team-modal-body">
              <div className="admin-team-form-grid">
                <div className="admin-team-field">
                  <label>Full Name</label>
                  <input
                    value={newMember.fullName}
                    onChange={(event) =>
                      setNewMember((current) => ({ ...current, fullName: event.target.value }))
                    }
                    placeholder="Enter full name"
                  />
                </div>

                <div className="admin-team-field">
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={newMember.email}
                    onChange={(event) =>
                      setNewMember((current) => ({ ...current, email: event.target.value }))
                    }
                    placeholder="name@goldroadu1.co.ke"
                  />
                </div>

                <div className="admin-team-field">
                  <label>Role</label>
                  <select
                    value={newMember.role}
                    onChange={(event) =>
                      setNewMember((current) => ({ ...current, role: event.target.value }))
                    }
                  >
                    <option>Frontend Developer</option>
                    <option>Backend Developer</option>
                    <option>Designer</option>
                    <option>Project Manager</option>
                    <option>Support Specialist</option>
                  </select>
                </div>

                <div className="admin-team-field">
                  <label>Department</label>
                  <select
                    value={newMember.department}
                    onChange={(event) =>
                      setNewMember((current) => ({ ...current, department: event.target.value }))
                    }
                  >
                    <option>Development</option>
                    <option>Management</option>
                    <option>Design</option>
                    <option>Operations</option>
                  </select>
                </div>
              </div>

              <div className="admin-team-modal-actions">
                <button
                  className="admin-team-secondary"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
                <button
                  className="admin-team-primary"
                  onClick={addMember}
                  disabled={!newMember.fullName.trim() || !newMember.email.trim()}
                >
                  <LuUserPlus size={14} /> Add Member
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {toast && <div className="admin-team-toast">{toast}</div>}
    </>
  )
}
