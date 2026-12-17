import {
  LuCreditCard,
  LuArrowDownLeft,
  LuCalendarDays,
  LuDownload,
  LuReceipt,
  LuClock,
} from 'react-icons/lu'

const transactions = [
  {
    id: 'PAY-001',
    description: 'Initial project payment',
    project: 'Business Website Development',
    date: 'December 5, 2026',
    amount: 'KES 15,000',
    status: 'Successful',
  },
  {
    id: 'PAY-002',
    description: 'Domain registration',
    project: 'Business Website Development',
    date: 'December 7, 2026',
    amount: 'KES 2,000',
    status: 'Successful',
  },
]

export default function Payments() {
  return (
    <>
      <style>{`
        .workspace-payments {
          display: flex;
          flex-direction: column;
          gap: 26px;
          max-width: 1440px;
          margin: 0 auto;
        }

        .payments-heading h2 {
          margin: 0;
          color: var(--foreground);
          font-size: 25px;
          font-weight: 700;
        }

        .payments-heading p {
          margin: 7px 0 0;
          color: var(--muted-foreground);
          font-size: 14px;
        }

        .payments-summary {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .payments-card,
        .payments-table-container,
        .payments-upcoming {
          border: 1px solid var(--border);
          border-radius: 13px;
          background: var(--card);
        }

        .payments-card {
          padding: 21px;
        }

        .payments-card-icon {
          display: grid;
          width: 40px;
          height: 40px;
          place-items: center;
          border-radius: 10px;
          background: var(--muted);
          color: var(--foreground);
        }

        .payments-card-label {
          margin: 17px 0 7px;
          color: var(--muted-foreground);
          font-size: 13px;
        }

        .payments-card-value {
          margin: 0;
          color: var(--card-foreground);
          font-size: 23px;
          font-weight: 700;
        }

        .payments-card-note {
          margin: 7px 0 0;
          color: var(--muted-foreground);
          font-size: 12px;
        }

        .payments-section-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 15px;
        }

        .payments-section-heading h3 {
          margin: 0;
          color: var(--foreground);
          font-size: 16px;
          font-weight: 650;
        }

        .payments-upcoming {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 20px;
        }

        .payments-upcoming-info {
          display: flex;
          align-items: flex-start;
          gap: 13px;
        }

        .payments-upcoming-icon {
          display: grid;
          flex-shrink: 0;
          width: 40px;
          height: 40px;
          place-items: center;
          border-radius: 10px;
          background: var(--muted);
          color: var(--foreground);
        }

        .payments-upcoming-info h4 {
          margin: 0;
          color: var(--card-foreground);
          font-size: 14px;
        }

        .payments-upcoming-info p {
          margin: 6px 0 0;
          color: var(--muted-foreground);
          font-size: 12px;
        }

        .payments-upcoming-amount {
          color: var(--card-foreground);
          font-size: 16px;
          font-weight: 700;
          white-space: nowrap;
        }

        .payments-table-container {
          overflow: hidden;
        }

        .payments-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .payments-table th {
          padding: 15px 18px;
          background: var(--muted);
          color: var(--muted-foreground);
          font-size: 11px;
          font-weight: 650;
          white-space: nowrap;
        }

        .payments-table td {
          padding: 17px 18px;
          border-top: 1px solid var(--border);
          color: var(--card-foreground);
          font-size: 12px;
        }

        .payments-table td:first-child {
          font-weight: 650;
        }

        .payments-table small {
          display: block;
          margin-top: 5px;
          color: var(--muted-foreground);
          font-size: 11px;
          font-weight: 400;
        }

        .payments-status {
          display: inline-flex;
          padding: 6px 9px;
          border-radius: 30px;
          background: rgba(13, 115, 119, 0.12);
          color: #0D7377;
          font-size: 11px;
          font-weight: 650;
        }

        [data-theme="dark"] .payments-status {
          background: rgba(212, 160, 23, 0.12);
          color: #D4A017;
        }

        .payments-empty {
          padding: 30px;
          color: var(--muted-foreground);
          font-size: 13px;
          text-align: center;
        }

        @media (max-width: 850px) {
          .payments-summary {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .payments-table-container {
            overflow-x: auto;
          }

          .payments-table {
            min-width: 680px;
          }
        }

        @media (max-width: 520px) {
          .payments-summary {
            grid-template-columns: 1fr;
          }

          .payments-upcoming {
            align-items: flex-start;
            flex-direction: column;
          }
        }
      `}</style>

      <main className="workspace-payments">
        <header className="payments-heading">
          <h2>Payments</h2>
          <p>Manage your project costs, payment milestones and receipts.</p>
        </header>

        <section className="payments-summary">
          <article className="payments-card">
            <div className="payments-card-icon">
              <LuCreditCard size={20} />
            </div>

            <p className="payments-card-label">Total agreed cost</p>
            <h3 className="payments-card-value">KES 35,000</h3>
            <p className="payments-card-note">Across illustrative projects</p>
          </article>

          <article className="payments-card">
            <div className="payments-card-icon">
              <LuArrowDownLeft size={20} />
            </div>

            <p className="payments-card-label">Amount paid</p>
            <h3 className="payments-card-value">KES 17,000</h3>
            <p className="payments-card-note">Payments received</p>
          </article>

          <article className="payments-card">
            <div className="payments-card-icon">
              <LuClock size={20} />
            </div>

            <p className="payments-card-label">Outstanding balance</p>
            <h3 className="payments-card-value">KES 18,000</h3>
            <p className="payments-card-note">Remaining agreed amount</p>
          </article>
        </section>

        <section>
          <div className="payments-section-heading">
            <h3>Upcoming Payments</h3>
          </div>

          <article className="payments-upcoming">
            <div className="payments-upcoming-info">
              <div className="payments-upcoming-icon">
                <LuCalendarDays size={20} />
              </div>

              <div>
                <h4>Development milestone payment</h4>
                <p>Business Website Development · Due December 20, 2026</p>
              </div>
            </div>

            <span className="payments-upcoming-amount">
              KES 10,000
            </span>
          </article>
        </section>

        <section>
          <div className="payments-section-heading">
            <h3>Transaction History</h3>
          </div>

          <div className="payments-table-container">
            {transactions.length > 0 ? (
              <table className="payments-table">
                <thead>
                  <tr>
                    <th>Transaction</th>
                    <th>Project</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Receipt</th>
                  </tr>
                </thead>

                <tbody>
                  {transactions.map((transaction) => (
                    <tr key={transaction.id}>
                      <td>
                        {transaction.description}
                        <small>{transaction.id}</small>
                      </td>

                      <td>{transaction.project}</td>
                      <td>{transaction.date}</td>
                      <td>{transaction.amount}</td>

                      <td>
                        <span className="payments-status">
                          {transaction.status}
                        </span>
                      </td>

                      <td>
                        <button
                          type="button"
                          aria-label={`View receipt for ${transaction.id}`}
                          title="Receipt preview"
                          style={{
                            border: 0,
                            background: 'transparent',
                            color: 'var(--muted-foreground)',
                            cursor: 'pointer',
                          }}
                        >
                          <LuReceipt size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="payments-empty">
                No transactions available yet.
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  )
}
