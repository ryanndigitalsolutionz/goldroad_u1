
import { useState } from 'react'
import {
  LuUsers,
  LuFolderKanban,
  LuMessageSquare,
  LuWallet,
  LuArrowUpRight,
  LuArrowDownRight,
  LuClock3,
  LuCircleCheck,
  LuFileText,
  LuCreditCard,
  LuArrowRight,
  LuActivity,
  LuCalendarDays,
  LuPlus,
} from 'react-icons/lu'

const metrics = [
  {
    label: 'Total Customers',
    value: '128',
    change: '+12.8%',
    trend: 'up',
    description: 'Compared to last month',
    icon: LuUsers,
  },
  {
    label: 'Active Projects',
    value: '24',
    change: '+8.4%',
    trend: 'up',
    description: 'Currently in development',
    icon: LuFolderKanban,
  },
  {
    label: 'Pending Requests',
    value: '09',
    change: '3 urgent',
    trend: 'neutral',
    description: 'Require administrative attention',
    icon: LuMessageSquare,
  },
  {
    label: 'Outstanding Payments',
    value: 'KES 184,500',
    change: '+5.2%',
    trend: 'down',
    description: 'Awaiting customer payment',
    icon: LuWallet,
  },
]

const projects = [
  {
    name: 'Business Website Development',
    customer: 'Anika Initiative',
    reference: 'GRU-2026-001',
    progress: 75,
    status: 'In Development',
    color: '#D4A017',
  },
  {
    name: 'Payment Integration',
    customer: 'Nexa Solutions',
    reference: 'GRU-2026-002',
    progress: 45,
    status: 'In Development',
    color: '#0D7377',
  },
  {
    name: 'Annual Website Maintenance',
    customer: 'Urban Spaces',
    reference: 'GRU-2026-003',
    progress: 100,
    status: 'Active',
    color: '#16A36A',
  },
]

const transactions = [
  {
    customer: 'Anika Initiative',
    reference: 'TXN-00841',
    amount: 'KES 20,000',
    date: '22 Dec 2026',
    status: 'Completed',
  },
  {
    customer: 'Nexa Solutions',
    reference: 'TXN-00840',
    amount: 'KES 15,000',
    date: '21 Dec 2026',
    status: 'Completed',
  },
  {
    customer: 'Urban Spaces',
    reference: 'TXN-00839',
    amount: 'KES 24,000',
    date: '20 Dec 2026',
    status: 'Pending',
  },
]

const attentionItems = [
  {
    title: 'New project submission',
    detail: 'A customer submitted a website development offer.',
    time: '12 minutes ago',
    icon: LuFileText,
    type: 'Review',
  },
  {
    title: 'SOW awaiting acceptance',
    detail: 'Nexa Solutions has not signed its project agreement.',
    time: '1 hour ago',
    icon: LuClock3,
    type: 'Agreement',
  },
  {
    title: 'Emergency assistance request',
    detail: 'A customer reported a website access issue.',
    time: '3 hours ago',
    icon: LuMessageSquare,
    type: 'Urgent',
  },
]

const activity = [
  {
    title: 'Project milestone updated',
    detail: 'Anika Initiative · Frontend development',
    time: '18 minutes ago',
  },
  {
    title: 'Payment received',
    detail: 'Nexa Solutions · KES 15,000',
    time: '1 hour ago',
  },
  {
    title: 'New team assignment',
    detail: 'Urban Spaces · Daniel assigned',
    time: 'Yesterday',
  },
]

export default function AdminOverview() {
  const [period, setPeriod] = useState('This month')

  return (
    <>
      <style>{`
        .admin-overview {
          display: flex;
          flex-direction: column;
          gap: 28px;
          width: 100%;
          color: var(--foreground);
        }

        .admin-overview-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }

        .admin-overview-header h1 {
          margin: 0;
          font-size: clamp(24px, 3vw, 30px);
          font-weight: 650;
          letter-spacing: -0.8px;
        }

        .admin-overview-header p {
          margin: 7px 0 0;
          color: var(--muted-foreground);
          font-size: 13px;
        }

        .admin-overview-period {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 10px 13px;
          border: 1px solid var(--border);
          border-radius: 9px;
          background: var(--card);
          color: var(--foreground);
          font: inherit;
          font-size: 12px;
          cursor: pointer;
        }

        .admin-overview-metrics {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 15px;
        }

        .admin-overview-card {
          min-width: 0;
          padding: 19px;
          border: 1px solid var(--border);
          border-radius: 13px;
          background: var(--card);
        }

        .admin-overview-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .admin-overview-icon {
          display: grid;
          place-items: center;
          width: 37px;
          height: 37px;
          border-radius: 10px;
          background: var(--muted);
          color: var(--gold);
        }

        .admin-overview-change {
          display: flex;
          align-items: center;
          gap: 3px;
          font-size: 11px;
          color: #16A36A;
        }

        .admin-overview-change.neutral {
          color: var(--gold);
        }

        .admin-overview-value {
          margin-top: 21px;
          font-size: clamp(19px, 2vw, 25px);
          font-weight: 650;
          letter-spacing: -0.7px;
          overflow-wrap: anywhere;
        }

        .admin-overview-label {
          margin-top: 5px;
          color: var(--muted-foreground);
          font-size: 12px;
        }

        .admin-overview-main-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.55fr) minmax(280px, 1fr);
          gap: 18px;
          align-items: start;
        }

        .admin-overview-panel {
          min-width: 0;
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 13px;
          background: var(--card);
        }

        .admin-overview-panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 19px;
          border-bottom: 1px solid var(--border);
        }

        .admin-overview-panel-header h2 {
          margin: 0;
          font-size: 14px;
          font-weight: 650;
        }

        .admin-overview-panel-header p {
          margin: 5px 0 0;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .admin-overview-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 0;
          border: 0;
          background: transparent;
          color: var(--gold);
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
        }

        .admin-overview-project {
          padding: 18px 19px;
          border-bottom: 1px solid var(--border);
        }

        .admin-overview-project:last-child {
          border-bottom: 0;
        }

        .admin-overview-project-top {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          align-items: flex-start;
        }

        .admin-overview-project-name {
          font-size: 12px;
          font-weight: 600;
        }

        .admin-overview-project-customer {
          margin-top: 5px;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .admin-overview-status {
          flex-shrink: 0;
          padding: 5px 8px;
          border-radius: 6px;
          background: var(--muted);
          color: var(--gold);
          font-size: 10px;
        }

        .admin-overview-progress-track {
          height: 6px;
          margin-top: 17px;
          overflow: hidden;
          border-radius: 10px;
          background: var(--muted);
        }

        .admin-overview-progress-fill {
          height: 100%;
          border-radius: inherit;
        }

        .admin-overview-progress-label {
          display: flex;
          justify-content: space-between;
          margin-top: 8px;
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-overview-attention {
          padding: 0 19px;
        }

        .admin-overview-attention-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 17px 0;
          border-bottom: 1px solid var(--border);
        }

        .admin-overview-attention-item:last-child {
          border-bottom: 0;
        }

        .admin-overview-attention-icon {
          display: grid;
          place-items: center;
          flex-shrink: 0;
          width: 34px;
          height: 34px;
          border-radius: 9px;
          background: var(--muted);
          color: var(--gold);
        }

        .admin-overview-attention-content {
          flex: 1;
          min-width: 0;
        }

        .admin-overview-attention-content strong {
          display: block;
          font-size: 11px;
          font-weight: 600;
        }

        .admin-overview-attention-content p {
          margin: 5px 0;
          color: var(--muted-foreground);
          font-size: 11px;
          line-height: 1.5;
        }

        .admin-overview-attention-content small {
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-overview-bottom-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.4fr) minmax(280px, 1fr);
          gap: 18px;
          align-items: start;
        }

        .admin-overview-table-wrap {
          overflow-x: auto;
        }

        .admin-overview-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          white-space: nowrap;
        }

        .admin-overview-table th {
          padding: 13px 18px;
          color: var(--muted-foreground);
          font-size: 10px;
          font-weight: 500;
        }

        .admin-overview-table td {
          padding: 15px 18px;
          border-top: 1px solid var(--border);
          font-size: 11px;
        }

        .admin-overview-table td:first-child {
          font-weight: 600;
        }

        .admin-overview-transaction-status {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          color: #16A36A;
          font-size: 10px;
        }

        .admin-overview-transaction-status.pending {
          color: var(--gold);
        }

        .admin-overview-activity {
          padding: 0 19px;
        }

        .admin-overview-activity-item {
          display: flex;
          gap: 12px;
          padding: 16px 0;
          border-bottom: 1px solid var(--border);
        }

        .admin-overview-activity-item:last-child {
          border-bottom: 0;
        }

        .admin-overview-activity-dot {
          flex-shrink: 0;
          width: 8px;
          height: 8px;
          margin-top: 4px;
          border-radius: 50%;
          background: var(--teal);
        }

        .admin-overview-activity-item strong {
          display: block;
          font-size: 11px;
          font-weight: 600;
        }

        .admin-overview-activity-item p {
          margin: 5px 0;
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-overview-activity-item small {
          color: var(--muted-foreground);
          font-size: 10px;
        }

        @media (max-width: 1100px) {
          .admin-overview-metrics {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 800px) {
          .admin-overview-main-grid,
          .admin-overview-bottom-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 480px) {
          .admin-overview-metrics {
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }

          .admin-overview-card {
            padding: 14px;
          }

          .admin-overview-value {
            font-size: 19px;
          }

          .admin-overview-panel-header {
            padding: 15px;
          }
        }
      `}</style>

      <div className="admin-overview">
        <header className="admin-overview-header">
          <div>
            <h1>Overview</h1>
            <p>Here's what's happening across GoldRoad U1.</p>
          </div>

          <button className="admin-overview-period" type="button">
            <LuCalendarDays size={15} />
            {period}
          </button>
        </header>

        <section className="admin-overview-metrics">
          {metrics.map((metric) => {
            const Icon = metric.icon

            return (
              <article className="admin-overview-card" key={metric.label}>
                <div className="admin-overview-card-top">
                  <div className="admin-overview-icon">
                    <Icon size={18} />
                  </div>

                  <span className={`admin-overview-change ${metric.trend === 'neutral' ? 'neutral' : ''}`}>
                    {metric.trend === 'up' && <LuArrowUpRight size={13} />}
                    {metric.trend === 'down' && <LuArrowDownRight size={13} />}
                    {metric.change}
                  </span>
                </div>

                <div className="admin-overview-value">{metric.value}</div>
                <div className="admin-overview-label">{metric.label}</div>
                <div className="admin-overview-label">{metric.description}</div>
              </article>
            )
          })}
        </section>

        <section className="admin-overview-main-grid">
          <article className="admin-overview-panel">
            <div className="admin-overview-panel-header">
              <div>
                <h2>Project Overview</h2>
                <p>Progress across selected active projects.</p>
              </div>
              <button className="admin-overview-link" type="button">
                All projects <LuArrowRight size={14} />
              </button>
            </div>

            {projects.map((project) => (
              <div className="admin-overview-project" key={project.reference}>
                <div className="admin-overview-project-top">
                  <div>
                    <div className="admin-overview-project-name">{project.name}</div>
                    <div className="admin-overview-project-customer">
                      {project.customer} · {project.reference}
                    </div>
                  </div>
                  <span className="admin-overview-status">{project.status}</span>
                </div>

                <div className="admin-overview-progress-track">
                  <div
                    className="admin-overview-progress-fill"
                    style={{
                      width: `${project.progress}%`,
                      background: project.color,
                    }}
                  />
                </div>

                <div className="admin-overview-progress-label">
                  <span>Project progress</span>
                  <span>{project.progress}%</span>
                </div>
              </div>
            ))}
          </article>

          <article className="admin-overview-panel">
            <div className="admin-overview-panel-header">
              <div>
                <h2>Needs Attention</h2>
                <p>Items requiring administrative action.</p>
              </div>
              <LuActivity size={17} color="var(--gold)" />
            </div>

            <div className="admin-overview-attention">
              {attentionItems.map((item) => {
                const Icon = item.icon

                return (
                  <div className="admin-overview-attention-item" key={item.title}>
                    <div className="admin-overview-attention-icon">
                      <Icon size={16} />
                    </div>
                    <div className="admin-overview-attention-content">
                      <strong>{item.title}</strong>
                      <p>{item.detail}</p>
                      <small>{item.time} · {item.type}</small>
                    </div>
                  </div>
                )
              })}
            </div>
          </article>
        </section>

        <section className="admin-overview-bottom-grid">
          <article className="admin-overview-panel">
            <div className="admin-overview-panel-header">
              <div>
                <h2>Recent Transactions</h2>
                <p>Latest payment activity across customers.</p>
              </div>
              <button className="admin-overview-link" type="button">
                All records <LuArrowRight size={14} />
              </button>
            </div>

            <div className="admin-overview-table-wrap">
              <table className="admin-overview-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Reference</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((transaction) => (
                    <tr key={transaction.reference}>
                      <td>{transaction.customer}</td>
                      <td>{transaction.reference}</td>
                      <td>{transaction.amount}</td>
                      <td>{transaction.date}</td>
                      <td>
                        <span className={`admin-overview-transaction-status ${transaction.status === 'Pending' ? 'pending' : ''}`}>
                          {transaction.status === 'Pending' ? (
                            <LuClock3 size={12} />
                          ) : (
                            <LuCircleCheck size={12} />
                          )}
                          {transaction.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          <article className="admin-overview-panel">
            <div className="admin-overview-panel-header">
              <div>
                <h2>Recent Activity</h2>
                <p>Latest updates from the team.</p>
              </div>
              <LuActivity size={17} color="var(--teal)" />
            </div>

            <div className="admin-overview-activity">
              {activity.map((item) => (
                <div className="admin-overview-activity-item" key={item.title}>
                  <span className="admin-overview-activity-dot" />
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.detail}</p>
                    <small>{item.time}</small>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>
      </div>
    </>
  )
}
