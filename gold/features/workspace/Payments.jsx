import { useToast } from '../../components/workspace/Toast'
import { payments, milestones, transactions, methods, kes } from './workspaceData'

export default function Payments() {
  const toast = useToast()
  const outstanding = payments.total - payments.paid
  const pct = Math.round((payments.paid / payments.total) * 100)

  return (
    <>
      <h1>Payments</h1>
      <p className="mute page-sub">Statuses update only after your payment provider confirms.</p>

      <div className="card mb">
        <div className="facts">
          <div><div className="lbl">Total agreed cost</div><div className="val">{kes(payments.total)}</div></div>
          <div><div className="lbl">Amount paid</div><div className="val">{kes(payments.paid)}</div></div>
          <div><div className="lbl">Outstanding balance</div><div className="val">{kes(outstanding)}</div></div>
        </div>
        <div className="bar" role="img" aria-label={`${kes(payments.paid)} of ${kes(payments.total)} paid`}><b style={{ width: `${pct}%` }} /></div>
      </div>

      <div className="grid g2">
        <div className="card">
          <h2>Payment milestones</h2>
          <div className="scroll">
            <table>
              <thead><tr><th>Milestone</th><th>Amount</th><th>Due</th><th>Status</th></tr></thead>
              <tbody>
                {milestones.map(([name, amt, due, status, tone]) => (
                  <tr key={name}><td>{name}</td><td>{kes(amt)}</td><td>{due}</td><td><span className={`chip ${tone}`}><i />{status}</span></td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <button className="btn mt" onClick={() => toast('Choose a payment method to continue')}>Pay next instalment</button>
        </div>

        <div className="grid top-align">
          <div className="card">
            <h2>Transaction history</h2>
            <ul className="list">
              {transactions.map((t) => (
                <li key={t.title}><span>{t.title}<small>{t.meta}</small></span><button className="btn ghost sm" onClick={() => toast('Receipt downloaded')}>Receipt</button></li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h2>Payment methods</h2>
            <div className="chips tight">{methods.map((m) => <span key={m} className="chip">{m}</span>)}</div>
          </div>
        </div>
      </div>
    </>
  )
}