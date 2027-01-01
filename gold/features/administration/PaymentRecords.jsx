
import { useMemo, useState } from 'react'
import {
  LuSearch,
  LuWallet,
  LuTrendingUp,
  LuClock3,
  LuRefreshCcw,
  LuCreditCard,
  LuArrowUpRight,
  LuArrowDownLeft,
  LuCircleCheck,
  LuCircleX,
  LuX,
  LuCalendarDays,
  LuUserRound,
  LuFolderKanban,
  LuReceipt,
  LuDownload,
  LuChevronDown,
  LuArrowRight,
} from 'react-icons/lu'

const initialTransactions = [
  {
    id: 'TXN-00841',
    customer: 'Anika Initiative',
    customerId: 'CUS-001',
    project: 'Business Website Development',
    projectId: 'GRU-2026-001',
    amount: 20000,
    date: '22 Dec 2026',
    method: 'M-Pesa',
    phone: '+254 712 345 678',
    type: 'Initial Milestone',
    status: 'Completed',
    reference: 'QKL82M9X1A',
    description: 'Initial 50% project payment.',
  },
  {
    id: 'TXN-00840',
    customer: 'Nexa Solutions',
    customerId: 'CUS-002',
    project: 'Payment Integration',
    projectId: 'GRU-2026-002',
    amount: 15000,
    date: '21 Dec 2026',
    method: 'M-Pesa',
    phone: '+254 722 456 789',
    type: 'Initial Milestone',
    status: 'Completed',
    reference: 'QKL72M8X2B',
    description: 'Initial 50% project payment.',
  },
  {
    id: 'TXN-00839',
    customer: 'Urban Spaces',
    customerId: 'CUS-003',
    project: 'Annual Website Maintenance',
    projectId: 'GRU-2026-003',
    amount: 24000,
    date: '20 Dec 2026',
    method: 'M-Pesa',
    phone: '+254 733 567 890',
    type: 'Annual Payment',
    status: 'Completed',
    reference: 'QKL62M7X3C',
    description: 'Annual maintenance fee paid upfront.',
  },
  {
    id: 'TXN-00838',
    customer: 'Anika Initiative',
    customerId: 'CUS-001',
    project: 'Business Website Development',
    projectId: 'GRU-2026-001',
    amount: 10000,
    date: '18 Dec 2026',
    method: 'Bank Transfer',
    phone: 'Bank transfer',
    type: 'Intermediate Milestone',
    status: 'Completed',
    reference: 'BNK-20261218-001',
    description: 'Intermediate 25% project payment.',
  },
  {
    id: 'TXN-00837',
    customer: 'Nexa Solutions',
    customerId: 'CUS-002',
    project: 'Payment Integration',
    projectId: 'GRU-2026-002',
    amount: 7500,
    date: '22 Dec 2026',
    method: 'M-Pesa',
    phone: '+254 722 456 789',
    type: 'Intermediate Milestone',
    status: 'Pending',
    reference: 'QKL52M6X4D',
    description: 'Intermediate 25% project payment awaiting confirmation.',
  },
  {
    id: 'TXN-00836',
    customer: 'Mavuno Enterprises',
    customerId: 'CUS-004',
    project: 'Brand Identity Refresh',
    projectId: 'GRU-2026-004',
    amount: 9000,
    date: '19 Dec 2026',
    method: 'M-Pesa',
    phone: '+254 711 678 901',
    type: 'Initial Milestone',
    status: 'Failed',
    reference: 'QKL42M5X5E',
    description: 'Initial project payment was unsuccessful.',
  },
  {
    id: 'TXN-00835',
    customer: 'BrightPath Academy',
    customerId: 'CUS-005',
    project: 'Domain Registration',
    projectId: 'GRU-2026-005',
    amount: 8500,
    date: '19 Dec 2026',
    method: 'M-Pesa',
    phone: '+254 701 789 012',
    type: 'Service Payment',
    status: 'Refunded',
    reference: 'QKL32M4X6F',
    description: 'Payment refunded following cancellation.',
  },
]

const refundRequests = [
  {
    id: 'REF-001',
    customer: 'BrightPath Academy',
    project: 'Domain Registration',
    amount: 8500,
    reason: 'Project cancelled before service delivery.',
    status: 'Pending Review',
  },
  {
    id: 'REF-002',
    customer: 'Mavuno Enterprises',
    project: 'Brand Identity Refresh',
    amount: 3000,
    reason: 'Customer requested a partial refund.',
    status: 'Under Review',
  },
]

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    maximumFractionDigits: 0,
  }).format(amount)

const statusClass = (status) => {
  if (status === 'Completed') return 'completed'
  if (status === 'Pending') return 'pending'
  if (status === 'Failed') return 'failed'
  if (status === 'Refunded') return 'refunded'
  return 'pending'
}

export default function PaymentRecords() {
  const [transactions, setTransactions] = useState(initialTransactions)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All Statuses')
  const [typeFilter, setTypeFilter] = useState('All Types')
  const [selectedTransaction, setSelectedTransaction] = useState(null)
  const [activeTab, setActiveTab] = useState('Transactions')
  const [refunds, setRefunds] = useState(refundRequests)
  const [toast, setToast] = useState('')

  const completedTransactions = transactions.filter(
    (transaction) => transaction.status === 'Completed'
  )

  const stats = [
    {
      label: 'Total Received',
      value: formatCurrency(
        completedTransactions.reduce((sum, item) => sum + item.amount, 0)
      ),
      icon: LuWallet,
      description: 'Confirmed payments',
    },
    {
      label: 'Pending Payments',
      value: formatCurrency(
        transactions
          .filter((item) => item.status === 'Pending')
          .reduce((sum, item) => sum + item.amount, 0)
      ),
      icon: LuClock3,
      description: 'Awaiting confirmation',
    },
    {
      label: 'Transactions',
      value: transactions.length,
      icon: LuCreditCard,
      description: 'Recorded payment attempts',
    },
    {
      label: 'Refund Requests',
      value: refunds.filter((item) => item.status !== 'Completed').length,
      icon: LuRefreshCcw,
      description: 'Awaiting resolution',
    },
  ]

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const query = search.toLowerCase()

      const matchesSearch = [
        transaction.id,
        transaction.customer,
        transaction.project,
        transaction.projectId,
        transaction.reference,
      ].some((value) => value.toLowerCase().includes(query))

      const matchesStatus =
        statusFilter === 'All Statuses' ||
        transaction.status === statusFilter

      const matchesType =
        typeFilter === 'All Types' ||
        transaction.type === typeFilter

      return matchesSearch && matchesStatus && matchesType
    })
  }, [transactions, search, statusFilter, typeFilter])

  const showToast = (message) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2500)
  }

  const updateTransactionStatus = (id, status) => {
    setTransactions((current) =>
      current.map((transaction) =>
        transaction.id === id
          ? { ...transaction, status }
          : transaction
      )
    )

    setSelectedTransaction((current) =>
      current ? { ...current, status } : current
    )

    showToast(`Transaction marked ${status.toLowerCase()}.`)
  }

  const updateRefundStatus = (id, status) => {
    setRefunds((current) =>
      current.map((refund) =>
        refund.id === id ? { ...refund, status } : refund
      )
    )

    showToast(`Refund request marked ${status.toLowerCase()}.`)
  }

  return (
    <>
      <style>{`
        .admin-payments {
          display: flex;
          flex-direction: column;
          gap: 25px;
          width: 100%;
          color: var(--foreground);
        }

        .admin-payments-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 15px;
        }

        .admin-payments-header h1 {
          margin: 0;
          font-size: clamp(24px, 3vw, 30px);
          font-weight: 650;
          letter-spacing: -.8px;
        }

        .admin-payments-header p {
          margin: 7px 0 0;
          color: var(--muted-foreground);
          font-size: 13px;
        }

        .admin-payments-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
        }

        .admin-payments-stat {
          padding: 18px;
          border: 1px solid var(--border);
          border-radius: 12px;
          background: var(--card);
        }

        .admin-payments-stat-icon {
          display: grid;
          place-items: center;
          width: 36px;
          height: 36px;
          border-radius: 9px;
          background: var(--muted);
          color: var(--gold);
        }

        .admin-payments-stat-value {
          margin-top: 17px;
          font-size: clamp(18px, 2vw, 23px);
          font-weight: 650;
          overflow-wrap: anywhere;
        }

        .admin-payments-stat-label {
          margin-top: 5px;
          font-size: 11px;
          color: var(--muted-foreground);
        }

        .admin-payments-stat-description {
          margin-top: 5px;
          font-size: 10px;
          color: var(--muted-foreground);
        }

        .admin-payments-tabs {
          display: flex;
          align-items: center;
          gap: 23px;
          border-bottom: 1px solid var(--border);
        }

        .admin-payments-tab {
          padding: 12px 1px;
          border: 0;
          border-bottom: 2px solid transparent;
          background: transparent;
          color: var(--muted-foreground);
          font: inherit;
          font-size: 12px;
          cursor: pointer;
        }

        .admin-payments-tab.active {
          border-bottom-color: var(--gold);
          color: var(--foreground);
          font-weight: 650;
        }

        .admin-payments-toolbar {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 11px;
        }

        .admin-payments-search {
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

        .admin-payments-search input {
          width: 100%;
          border: 0;
          outline: 0;
          background: transparent;
          color: var(--foreground);
          font: inherit;
          font-size: 12px;
        }

        .admin-payments-search input::placeholder {
          color: var(--muted-foreground);
        }

        .admin-payments-filter {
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

        .admin-payments-table-panel {
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 13px;
          background: var(--card);
        }

        .admin-payments-table-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 18px 20px;
          border-bottom: 1px solid var(--border);
        }

        .admin-payments-table-heading h2 {
          margin: 0;
          font-size: 14px;
          font-weight: 650;
        }

        .admin-payments-table-heading span {
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .admin-payments-table-wrap {
          overflow-x: auto;
        }

        .admin-payments-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          white-space: nowrap;
        }

        .admin-payments-table th {
          padding: 14px 18px;
          color: var(--muted-foreground);
          font-size: 10px;
          font-weight: 550;
        }

        .admin-payments-table td {
          padding: 16px 18px;
          border-top: 1px solid var(--border);
          font-size: 11px;
        }

        .admin-payments-transaction-id {
          font-size: 11px;
          font-weight: 600;
        }

        .admin-payments-transaction-customer {
          margin-top: 5px;
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-payments-status {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 6px 9px;
          border-radius: 6px;
          background: var(--muted);
          font-size: 10px;
        }

        .admin-payments-status.completed {
          color: #16A36A;
        }

        .admin-payments-status.pending {
          color: var(--gold);
        }

        .admin-payments-status.failed {
          color: #D46B6B;
        }

        .admin-payments-status.refunded {
          color: #0D9DA1;
        }

        .admin-payments-view {
          padding: 7px 10px;
          border: 1px solid var(--border);
          border-radius: 7px;
          background: transparent;
          color: var(--foreground);
          font-size: 10px;
          cursor: pointer;
        }

        .admin-payments-empty {
          padding: 45px 20px;
          color: var(--muted-foreground);
          text-align: center;
          font-size: 12px;
        }

        .admin-payments-refunds {
          display: flex;
          flex-direction: column;
        }

        .admin-payments-refund {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          padding: 18px 20px;
          border-bottom: 1px solid var(--border);
        }

        .admin-payments-refund:last-child {
          border-bottom: 0;
        }

        .admin-payments-refund h3 {
          margin: 0;
          font-size: 12px;
        }

        .admin-payments-refund p {
          margin: 6px 0;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .admin-payments-refund small {
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-payments-refund-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          justify-content: flex-end;
          gap: 7px;
        }

        .admin-payments-action {
          padding: 8px 10px;
          border: 1px solid var(--border);
          border-radius: 7px;
          background: transparent;
          color: var(--foreground);
          font-size: 10px;
          cursor: pointer;
        }

        .admin-payments-action.approve {
          border-color: #16A36A;
          color: #16A36A;
        }

        .admin-payments-action.reject {
          color: #D46B6B;
        }

        .admin-payments-modal-backdrop {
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

        .admin-payments-modal {
          width: min(580px, 100%);
          max-height: 90vh;
          overflow-y: auto;
          border: 1px solid var(--border);
          border-radius: 15px;
          background: var(--card);
          color: var(--foreground);
        }

        .admin-payments-modal-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          padding: 20px;
          border-bottom: 1px solid var(--border);
        }

        .admin-payments-modal-header h2 {
          margin: 0;
          font-size: 17px;
        }

        .admin-payments-modal-header p {
          margin: 6px 0 0;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .admin-payments-close {
          display: grid;
          place-items: center;
          width: 32px;
          height: 32px;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: transparent;
          color: var(--foreground);
          cursor: pointer;
        }

        .admin-payments-modal-body {
          display: flex;
          flex-direction: column;
          gap: 19px;
          padding: 20px;
        }

        .admin-payments-amount {
          padding: 20px;
          border: 1px solid var(--border);
          border-radius: 11px;
          background: var(--background);
          text-align: center;
        }

        .admin-payments-amount span {
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .admin-payments-amount strong {
          display: block;
          margin-top: 9px;
          font-size: 27px;
          font-weight: 650;
        }

        .admin-payments-detail-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }

        .admin-payments-detail {
          padding: 13px;
          border: 1px solid var(--border);
          border-radius: 9px;
          min-width: 0;
        }

        .admin-payments-detail-label {
          display: flex;
          align-items: center;
          gap: 7px;
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-payments-detail-value {
          margin-top: 8px;
          font-size: 12px;
          font-weight: 600;
          overflow-wrap: anywhere;
        }

        .admin-payments-description {
          color: var(--muted-foreground);
          font-size: 12px;
          line-height: 1.6;
        }

        .admin-payments-modal-actions {
          display: flex;
          justify-content: flex-end;
          flex-wrap: wrap;
          gap: 9px;
          padding-top: 15px;
          border-top: 1px solid var(--border);
        }

        .admin-payments-toast {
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
          .admin-payments-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .admin-payments-stats {
            gap: 9px;
          }

          .admin-payments-stat {
            padding: 13px;
          }

          .admin-payments-toolbar {
            align-items: stretch;
          }

          .admin-payments-search {
            max-width: none;
          }

          .admin-payments-filter {
            flex: 1;
          }

          .admin-payments-refund {
            align-items: flex-start;
            flex-direction: column;
          }

          .admin-payments-refund-actions {
            justify-content: flex-start;
          }

          .admin-payments-detail-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <main className="admin-payments">
        <header className="admin-payments-header">
          <div>
            <h1>Payment Records</h1>
            <p>Monitor transactions, outstanding payments and refunds.</p>
          </div>
        </header>

        <section className="admin-payments-stats">
          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <article className="admin-payments-stat" key={stat.label}>
                <div className="admin-payments-stat-icon">
                  <Icon size={17} />
                </div>
                <div className="admin-payments-stat-value">{stat.value}</div>
                <div className="admin-payments-stat-label">{stat.label}</div>
                <div className="admin-payments-stat-description">{stat.description}</div>
              </article>
            )
          })}
        </section>

        <nav className="admin-payments-tabs">
          <button
            className={`admin-payments-tab ${activeTab === 'Transactions' ? 'active' : ''}`}
            onClick={() => setActiveTab('Transactions')}
          >
            Transactions
          </button>
          <button
            className={`admin-payments-tab ${activeTab === 'Refunds' ? 'active' : ''}`}
            onClick={() => setActiveTab('Refunds')}
          >
            Refund Requests ({refunds.filter((item) => item.status !== 'Completed').length})
          </button>
        </nav>

        {activeTab === 'Transactions' ? (
          <>
            <section className="admin-payments-toolbar">
              <div className="admin-payments-search">
                <LuSearch size={16} />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search transactions, customers or references..."
                />
              </div>

              <select
                className="admin-payments-filter"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
              >
                <option>All Statuses</option>
                <option>Completed</option>
                <option>Pending</option>
                <option>Failed</option>
                <option>Refunded</option>
              </select>

              <select
                className="admin-payments-filter"
                value={typeFilter}
                onChange={(event) => setTypeFilter(event.target.value)}
              >
                <option>All Types</option>
                <option>Initial Milestone</option>
                <option>Intermediate Milestone</option>
                <option>Final Milestone</option>
                <option>Annual Payment</option>
                <option>Service Payment</option>
              </select>
            </section>

            <section className="admin-payments-table-panel">
              <div className="admin-payments-table-heading">
                <h2>Transaction History</h2>
                <span>{filteredTransactions.length} records</span>
              </div>

              <div className="admin-payments-table-wrap">
                <table className="admin-payments-table">
                  <thead>
                    <tr>
                      <th>Transaction</th>
                      <th>Customer</th>
                      <th>Project</th>
                      <th>Amount</th>
                      <th>Method</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTransactions.map((transaction) => (
                      <tr key={transaction.id}>
                        <td>{transaction.id}</td>
                        <td>{transaction.customer}</td>
                        <td>{transaction.project}</td>
                        <td>{formatCurrency(transaction.amount)}</td>
                        <td>{transaction.method}</td>
                        <td>{transaction.date}</td>
                        <td>
                          <span className={`admin-payments-status ${statusClass(transaction.status)}`}>
                            {transaction.status === 'Completed' && <LuCircleCheck size={11} />}
                            {transaction.status === 'Pending' && <LuClock3 size={11} />}
                            {transaction.status === 'Failed' && <LuCircleX size={11} />}
                            {transaction.status === 'Refunded' && <LuRefreshCcw size={11} />}
                            {transaction.status}
                          </span>
                        </td>
                        <td>
                          <button
                            className="admin-payments-view"
                            onClick={() => setSelectedTransaction(transaction)}
                          >
                            Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredTransactions.length === 0 && (
                  <div className="admin-payments-empty">
                    No transactions match your search.
                  </div>
                )}
              </div>
            </section>
          </>
        ) : (
          <section className="admin-payments-table-panel">
            <div className="admin-payments-table-heading">
              <h2>Refund Requests</h2>
              <span>{refunds.length} requests</span>
            </div>

            <div className="admin-payments-refunds">
              {refunds.map((refund) => (
                <article className="admin-payments-refund" key={refund.id}>
                  <div>
                    <h3>{refund.customer}</h3>
                    <p>{refund.project} · {refund.id}</p>
                    <p>{refund.reason}</p>
                    <small>{formatCurrency(refund.amount)} · {refund.status}</small>
                  </div>

                  {refund.status === 'Completed' || refund.status === 'Rejected' ? (
                    <span className="admin-payments-status completed">{refund.status}</span>
                  ) : (
                    <div className="admin-payments-refund-actions">
                      <button
                        className="admin-payments-action approve"
                        onClick={() => updateRefundStatus(refund.id, 'Completed')}
                      >
                        Mark Completed
                      </button>
                      <button
                        className="admin-payments-action reject"
                        onClick={() => updateRefundStatus(refund.id, 'Rejected')}
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      {selectedTransaction && (
        <div
          className="admin-payments-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedTransaction(null)
            }
          }}
        >
          <section className="admin-payments-modal">
            <header className="admin-payments-modal-header">
              <div>
                <h2>Transaction Details</h2>
                <p>{selectedTransaction.id}</p>
              </div>
              <button
                className="admin-payments-close"
                onClick={() => setSelectedTransaction(null)}
                aria-label="Close transaction details"
              >
                <LuX size={17} />
              </button>
            </header>

            <div className="admin-payments-modal-body">
              <div className="admin-payments-amount">
                <span>Transaction Amount</span>
                <strong>{formatCurrency(selectedTransaction.amount)}</strong>
                <span className={`admin-payments-status ${statusClass(selectedTransaction.status)}`}>
                  {selectedTransaction.status}
                </span>
              </div>

              <div className="admin-payments-detail-grid">
                <div className="admin-payments-detail">
                  <div className="admin-payments-detail-label"><LuUserRound size={13} /> Customer</div>
                  <div className="admin-payments-detail-value">{selectedTransaction.customer}</div>
                </div>

                <div className="admin-payments-detail">
                  <div className="admin-payments-detail-label"><LuFolderKanban size={13} /> Project</div>
                  <div className="admin-payments-detail-value">{selectedTransaction.project}</div>
                </div>

                <div className="admin-payments-detail">
                  <div className="admin-payments-detail-label"><LuCalendarDays size={13} /> Date</div>
                  <div className="admin-payments-detail-value">{selectedTransaction.date}</div>
                </div>

                <div className="admin-payments-detail">
                  <div className="admin-payments-detail-label"><LuCreditCard size={13} /> Payment Method</div>
                  <div className="admin-payments-detail-value">{selectedTransaction.method}</div>
                </div>

                <div className="admin-payments-detail">
                  <div className="admin-payments-detail-label"><LuReceipt size={13} /> Payment Reference</div>
                  <div className="admin-payments-detail-value">{selectedTransaction.reference}</div>
                </div>

                <div className="admin-payments-detail">
                  <div className="admin-payments-detail-label"><LuWallet size={13} /> Payment Type</div>
                  <div className="admin-payments-detail-value">{selectedTransaction.type}</div>
                </div>
              </div>

              <div>
                <div className="admin-payments-detail-label">Description</div>
                <p className="admin-payments-description">{selectedTransaction.description}</p>
              </div>

              {selectedTransaction.status === 'Pending' && (
                <div className="admin-payments-modal-actions">
                  <button
                    className="admin-payments-action"
                    onClick={() => updateTransactionStatus(selectedTransaction.id, 'Failed')}
                  >
                    Mark Failed
                  </button>
                  <button
                    className="admin-payments-action approve"
                    onClick={() => updateTransactionStatus(selectedTransaction.id, 'Completed')}
                  >
                    Confirm Payment
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {toast && <div className="admin-payments-toast">{toast}</div>}
    </>
  )
}
