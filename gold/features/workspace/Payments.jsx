import {
  LuCreditCard,
  LuArrowDownLeft,
  LuCalendarDays,
  LuDownload,
  LuReceipt,
  LuClock,
  LuCheck,
  LuCircleDot,
  LuWallet,
  LuRefreshCw,
  LuShieldCheck,
} from 'react-icons/lu'
import { useProjectContext } from './Workspace'

const developmentPayments = {
  total: 180000,
  paid: 72000,
  outstanding: 108000,
  currency: 'KES',
  milestones: [
    {
      name: 'Initial payment',
      amount: 72000,
      due: '10 Nov 2026',
      status: 'Verified',
    },
    {
      name: 'After design approval',
      amount: 54000,
      due: '8 Jan 2027',
      status: 'Upcoming',
    },
    {
      name: 'Final delivery',
      amount: 54000,
      due: '29 Jan 2027',
      status: 'Not yet due',
    },
  ],
  transactions: [
    {
      id: 'PAY-2026-001',
      description: 'Initial project payment',
      project: 'Kamau & Sons Hardware',
      date: '10 November 2026',
      method: 'M-Pesa',
      reference: 'QK7...92A',
      amount: 72000,
      status: 'Verified',
    },
  ],
}

const existingPayments = {
  total: 24000,
  paid: 24000,
  outstanding: 0,
  currency: 'KES',
  subscription: {
    service: 'Annual Website Maintenance',
    provider: 'GoldRoad U1',
    status: 'Active',
    period: '15 November 2026 – 14 November 2027',
    nextPayment: '15 November 2027',
    amount: 24000,
    billing: 'Annual · Prepaid',
    renewal: 'Manual renewal',
  },
  transactions: [
    {
      id: 'PAY-2026-008',
      description: 'Annual maintenance payment',
      project: 'Anika Initiative',
      date: '15 November 2026',
      method: 'M-Pesa',
      reference: 'QK9...18B',
      amount: 24000,
      status: 'Verified',
    },
  ],
}

const money = (amount) =>
  `KES ${Number(amount).toLocaleString('en-KE')}`

export default function Payments() {
  const { projectContext } = useProjectContext()
  const isExisting = projectContext === 'existing'

  const data = isExisting ? existingPayments : developmentPayments

  const paidPercentage = data.total
    ? Math.min(100, (data.paid / data.total) * 100)
    : 0

  return (
    <>
      <style>{`
        .workspace-payments {
          display: flex;
          flex-direction: column;
          gap: 25px;
          max-width: 1440px;
          margin: 0 auto;
        }

        .payments-heading h2 {
          margin: 0;
          color: var(--foreground);
          font-size: 27px;
          font-weight: 700;
          letter-spacing: -.7px;
        }

        .payments-heading p {
          margin: 7px 0 0;
          color: var(--muted-foreground);
          font-size: 14px;
          line-height: 1.6;
        }

        .payments-summary {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .payments-card,
        .payments-panel,
        .payments-subscription {
          border: 1px solid var(--border);
          border-radius: 16px;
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
          border-radius: 11px;
          background: var(--muted);
          color: var(--gold);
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
          line-height: 1.5;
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
          font-size: 17px;
          font-weight: 650;
        }

        .payments-panel {
          padding: 24px;
        }

        .payments-progress-summary {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .payments-progress-label {
          display: block;
          margin-bottom: 7px;
          color: var(--muted-foreground);
          font-size: 12px;
        }

        .payments-progress-value {
          color: var(--card-foreground);
          font-size: 21px;
          font-weight: 700;
        }

        .payments-progress-track {
          height: 10px;
          overflow: hidden;
          margin-top: 22px;
          border-radius: 20px;
          background: var(--muted);
        }

        .payments-progress-fill {
          height: 100%;
          border-radius: inherit;
          background: var(--teal);
          transition: width 300ms ease;
        }

        .payments-two-column {
          display: grid;
          grid-template-columns: 1.05fr .95fr;
          gap: 18px;
        }

        .payments-milestones {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .payments-milestone {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          align-items: center;
          gap: 12px;
          padding: 16px 0;
          border-bottom: 1px solid var(--border);
        }

        .payments-milestone:last-child {
          border-bottom: 0;
        }

        .payments-milestone-name {
          color: var(--card-foreground);
          font-size: 13px;
          font-weight: 600;
        }

        .payments-milestone-date {
          display: block;
          margin-top: 6px;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .payments-milestone-amount {
          color: var(--card-foreground);
          font-size: 13px;
          font-weight: 650;
          text-align: right;
          white-space: nowrap;
        }

        .payments-status {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          margin-top: 7px;
          padding: 6px 9px;
          border-radius: 30px;
          background: var(--muted);
          color: var(--muted-foreground);
          font-size: 10px;
          font-weight: 650;
        }

        .payments-status.verified {
          color: #299B70;
        }

        .payments-status.upcoming {
          color: var(--gold);
        }

        .payments-status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: currentColor;
        }

        .payments-subscription {
          overflow: hidden;
        }

        .payments-subscription-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 16px;
          padding: 23px;
          border-bottom: 1px solid var(--border);
        }

        .payments-subscription-brand {
          display: flex;
          align-items: center;
          gap: 13px;
        }

        .payments-subscription-icon {
          display: grid;
          width: 46px;
          height: 46px;
          flex-shrink: 0;
          place-items: center;
          border-radius: 13px;
          background: var(--muted);
          color: var(--gold);
        }

        .payments-subscription-brand h4 {
          margin: 0;
          color: var(--card-foreground);
          font-size: 15px;
        }

        .payments-subscription-brand p {
          margin: 5px 0 0;
          color: var(--muted-foreground);
          font-size: 12px;
        }

        .payments-active-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 10px;
          border-radius: 30px;
          background: rgba(41,155,112,.12);
          color: #299B70;
          font-size: 11px;
          font-weight: 700;
          white-space: nowrap;
        }

        .payments-subscription-details {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
          padding: 23px;
        }

        .payments-subscription-details span {
          display: block;
          margin-bottom: 7px;
          color: var(--muted-foreground);
          font-size: 12px;
        }

        .payments-subscription-details strong {
          color: var(--card-foreground);
          font-size: 14px;
          line-height: 1.5;
        }

        .payments-renewal {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin: 0 23px 23px;
          padding: 17px;
          border-radius: 12px;
          background: var(--muted);
        }

        .payments-renewal p {
          margin: 0 0 5px;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .payments-renewal strong {
          color: var(--card-foreground);
          font-size: 16px;
        }

        .payments-renewal-date {
          color: var(--foreground);
          font-size: 12px;
          font-weight: 650;
          text-align: right;
        }

        .payments-transaction-list {
          display: flex;
          flex-direction: column;
        }

        .payments-transaction {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto auto;
          align-items: center;
          gap: 18px;
          padding: 17px 20px;
          border-bottom: 1px solid var(--border);
        }

        .payments-transaction:last-child {
          border-bottom: 0;
        }

        .payments-transaction-name {
          color: var(--card-foreground);
          font-size: 13px;
          font-weight: 650;
        }

        .payments-transaction-meta {
          margin-top: 6px;
          color: var(--muted-foreground);
          font-size: 11px;
          line-height: 1.5;
        }

        .payments-transaction-amount {
          color: var(--card-foreground);
          font-size: 13px;
          font-weight: 700;
          white-space: nowrap;
        }

        .payments-receipt {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 8px 11px;
          border: 1px solid var(--border);
          border-radius: 30px;
          background: transparent;
          color: var(--foreground);
          font-size: 11px;
          cursor: pointer;
        }

        .payments-receipt:hover {
          background: var(--muted);
        }

        .payments-methods {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
        }

        .payments-method {
          padding: 9px 13px;
          border-radius: 30px;
          background: var(--muted);
          color: var(--card-foreground);
          font-size: 12px;
        }

        .payments-empty {
          padding: 28px;
          color: var(--muted-foreground);
          font-size: 13px;
          text-align: center;
        }

        @media (max-width: 850px) {
          .payments-summary {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .payments-two-column {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 550px) {
          .payments-summary {
            grid-template-columns: 1fr;
          }

          .payments-panel {
            padding: 18px;
          }

          .payments-progress-summary {
            grid-template-columns: 1fr;
            gap: 15px;
          }

          .payments-subscription-top {
            flex-direction: column;
          }

          .payments-subscription-details {
            grid-template-columns: 1fr;
          }

          .payments-renewal {
            align-items: flex-start;
            flex-direction: column;
          }

          .payments-renewal-date {
            text-align: left;
          }

          .payments-transaction {
            grid-template-columns: minmax(0, 1fr) auto;
          }

          .payments-transaction .payments-receipt {
            grid-column: 1 / -1;
            justify-self: start;
          }
        }
      `}</style>

      <main className="workspace-payments">
        <header className="payments-heading">
          <h2>Payments</h2>
          <p>
            {isExisting
              ? 'Review your service subscription, renewal and payment history.'
              : 'Review your agreed project cost, payment milestones and receipts.'}
          </p>
        </header>

        <section className="payments-summary">
          <article className="payments-card">
            <div className="payments-card-icon">
              <LuCreditCard size={20} />
            </div>
            <p className="payments-card-label">
              {isExisting ? 'Service fee' : 'Total agreed cost'}
            </p>
            <h3 className="payments-card-value">{money(data.total)}</h3>
            <p className="payments-card-note">
              {isExisting ? 'For the current service period' : 'Agreed project fee'}
            </p>
          </article>

          <article className="payments-card">
            <div className="payments-card-icon">
              <LuArrowDownLeft size={20} />
            </div>
            <p className="payments-card-label">Amount paid</p>
            <h3 className="payments-card-value">{money(data.paid)}</h3>
            <p className="payments-card-note">Verified payments received</p>
          </article>

          <article className="payments-card">
            <div className="payments-card-icon">
              <LuClock size={20} />
            </div>
            <p className="payments-card-label">
              {isExisting ? 'Outstanding balance' : 'Remaining balance'}
            </p>
            <h3 className="payments-card-value">{money(data.outstanding)}</h3>
            <p className="payments-card-note">
              {isExisting ? 'No outstanding payment' : 'Remaining agreed amount'}
            </p>
          </article>
        </section>

        {!isExisting ? (
          <>
            <section className="payments-panel">
              <div className="payments-progress-summary">
                <div>
                  <span className="payments-progress-label">Total agreed cost</span>
                  <strong className="payments-progress-value">{money(data.total)}</strong>
                </div>
                <div>
                  <span className="payments-progress-label">Amount paid</span>
                  <strong className="payments-progress-value">{money(data.paid)}</strong>
                </div>
                <div>
                  <span className="payments-progress-label">Outstanding balance</span>
                  <strong className="payments-progress-value">{money(data.outstanding)}</strong>
                </div>
              </div>

              <div
                className="payments-progress-track"
                role="progressbar"
                aria-label="Project payment progress"
                aria-valuenow={Math.round(paidPercentage)}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="payments-progress-fill"
                  style={{ width: `${paidPercentage}%` }}
                />
              </div>
            </section>

            <section className="payments-two-column">
              <div>
                <div className="payments-section-heading">
                  <h3>Payment Milestones</h3>
                </div>

                <div className="payments-panel">
                  <div className="payments-milestones">
                    {data.milestones.map((milestone) => (
                      <article className="payments-milestone" key={milestone.name}>
                        <div>
                          <span className="payments-milestone-name">
                            {milestone.name}
                          </span>
                          <span className="payments-milestone-date">
                            Due {milestone.due}
                          </span>
                          <span
                            className={`payments-status ${
                              milestone.status === 'Verified'
                                ? 'verified'
                                : milestone.status === 'Upcoming'
                                  ? 'upcoming'
                                  : ''
                            }`}
                          >
                            <span className="payments-status-dot" />
                            {milestone.status}
                          </span>
                        </div>
                        <span className="payments-milestone-amount">
                          {money(milestone.amount)}
                        </span>
                      </article>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className="payments-section-heading">
                  <h3>Upcoming Payment</h3>
                </div>

                <div className="payments-panel">
                  <div className="payments-card-icon">
                    <LuCalendarDays size={20} />
                  </div>
                  <p className="payments-card-label">After design approval</p>
                  <h3 className="payments-card-value">{money(54000)}</h3>
                  <p className="payments-card-note">
                    Due January 8, 2027
                  </p>
                  <p className="payments-card-note">
                    This milestone becomes payable according to the agreed project schedule.
                  </p>
                </div>
              </div>
            </section>
          </>
        ) : (
          <section>
            <div className="payments-section-heading">
              <h3>Current Subscription</h3>
            </div>

            <article className="payments-subscription">
              <div className="payments-subscription-top">
                <div className="payments-subscription-brand">
                  <div className="payments-subscription-icon">
                    <LuRefreshCw size={22} />
                  </div>
                  <div>
                    <h4>{data.subscription.service}</h4>
                    <p>{data.subscription.provider}</p>
                  </div>
                </div>

                <span className="payments-active-badge">
                  <LuCheck size={13} />
                  {data.subscription.status}
                </span>
              </div>

              <div className="payments-subscription-details">
                <div>
                  <span>Subscription period</span>
                  <strong>{data.subscription.period}</strong>
                </div>
                <div>
                  <span>Billing arrangement</span>
                  <strong>{data.subscription.billing}</strong>
                </div>
                <div>
                  <span>Renewal arrangement</span>
                  <strong>{data.subscription.renewal}</strong>
                </div>
                <div>
                  <span>Service provider</span>
                  <strong>GoldRoad U1</strong>
                </div>
              </div>

              <div className="payments-renewal">
                <div>
                  <p>Next payment</p>
                  <strong>{money(data.subscription.amount)}</strong>
                </div>
                <div className="payments-renewal-date">
                  Due {data.subscription.nextPayment}
                </div>
              </div>
            </article>
          </section>
        )}

        <section>
          <div className="payments-section-heading">
            <h3>Transaction History</h3>
          </div>

          <div className="payments-panel" style={{ padding: 0 }}>
            {data.transactions.length > 0 ? (
              <div className="payments-transaction-list">
                {data.transactions.map((transaction) => (
                  <article className="payments-transaction" key={transaction.id}>
                    <div>
                      <div className="payments-transaction-name">
                        {transaction.description}
                      </div>
                      <div className="payments-transaction-meta">
                        {transaction.project} · {transaction.date}
                        <br />
                        {transaction.method} · {transaction.reference}
                      </div>
                      <span className="payments-status verified">
                        <span className="payments-status-dot" />
                        {transaction.status}
                      </span>
                    </div>

                    <span className="payments-transaction-amount">
                      {money(transaction.amount)}
                    </span>

                    <button
                      type="button"
                      className="payments-receipt"
                      onClick={() => window.alert(
                        `Receipt preview for ${transaction.id}.\n\nA live receipt will be available once payment records are connected.`
                      )}
                    >
                      <LuReceipt size={15} />
                      Receipt
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="payments-empty">
                No transactions available yet.
              </div>
            )}
          </div>
        </section>

        <section>
          <div className="payments-section-heading">
            <h3>Payment Methods</h3>
          </div>

          <div className="payments-panel">
            <div className="payments-methods">
              <span className="payments-method">M-Pesa</span>
              <span className="payments-method">Airtel Money</span>
              <span className="payments-method">Debit / Credit card</span>
              <span className="payments-method">Bank transfer</span>
              <span classname="payments-method">Google Pay</span>
            </div>
          </div>
        </section>

        <p style={{
          margin: 0,
          color: 'var(--muted-foreground)',
          fontSize: 11,
          lineHeight: 1.6,
          textAlign: 'center',
        }}>
          Illustrative payment data for interface development. Live payment
          statuses, receipts and subscription records will be provided by
          verified payment and project records.
        </p>
      </main>
    </>
  )
}
