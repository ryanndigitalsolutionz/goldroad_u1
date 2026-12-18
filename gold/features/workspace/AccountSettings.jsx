import { useToast } from '../../components/workspace/Toast'
import { customer } from './workspaceData'

const NOTIFY = ['Project and milestone updates', 'Payment reminders', 'Renewal and maintenance notices', 'Request replies']

export default function AccountSettings() {
  const toast = useToast()
  return (
    <>
      <h1>Account Settings</h1>
      <p className="mute page-sub">Manage your details, security and notifications.</p>

      <div className="grid g2">
        <div className="card">
          <h2>Personal information</h2>
          <div className="form">
            <div><label htmlFor="a1">Full name</label><input id="a1" defaultValue={customer.name} /></div>
            <div><label htmlFor="a2">Email address</label><input id="a2" type="email" defaultValue={customer.email} /></div>
            <div><label htmlFor="a3">Phone</label><input id="a3" defaultValue={customer.phone} /></div>
            <div><label htmlFor="a4">Business name</label><input id="a4" defaultValue={customer.business} /></div>
          </div>
          <button className="btn mt" onClick={() => toast('Changes saved')}>Save changes</button>
        </div>

        <div className="grid top-align">
          <div className="card">
            <h2>Security</h2>
            <div className="form">
              <div><label htmlFor="p1">Current password</label><input id="p1" type="password" autoComplete="current-password" /></div>
              <div><label htmlFor="p2">New password</label><input id="p2" type="password" autoComplete="new-password" /></div>
            </div>
            <button className="btn ghost mt" onClick={() => toast('Password updated')}>Update password</button>
          </div>
          <div className="card">
            <h2>Notifications</h2>
            {NOTIFY.map((n) => <div key={n} className="sw"><span>{n}</span><input type="checkbox" defaultChecked aria-label={n} /></div>)}
          </div>
        </div>
      </div>
    </>
  )
}