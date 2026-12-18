import { Link } from '@tanstack/react-router'
import ParticleRing from '../../components/workspace/ParticleRing'
import Pipeline from '../../components/workspace/Pipeline'
import { useWorkspace } from './WorkspaceContext'
import { customer, project, stages, updates, liveSite, requestsSeed, kes, milestones } from './workspaceData'

const Chip = ({ tone = '', children }) => <span className={`chip ${tone}`}><i />{children}</span>

export function UpdatesLog() {
  return (
    <div className="log">
      {updates.map(([when, who, text]) => (
        <div key={when}><span className="mono mute">{when}<br />{who}</span><span>{text}</span></div>
      ))}
    </div>
  )
}

export default function Overview() {
  const { mode } = useWorkspace()
  const next = milestones.find((m) => m[3] === 'Upcoming')
  const stageNo = stages.findIndex((s) => s[2] === 'cur') + 1

  if (mode === 'dev') {
    return (
      <>
        <div className="card hero">
          <ParticleRing />
          <div className="txt">
            <p className="lbl">Good afternoon, {customer.first}</p>
            <h1>Your online store is in design.</h1>
            <p className="mute">{project.name} · {project.id}</p>
            <div className="chips">
              <Chip tone="gold">Project: {project.status}</Chip>
              <Chip tone="ok">Payments: On schedule</Chip>
              <Chip>Website: Not live yet</Chip>
            </div>
          </div>
        </div>

        <div className="card mb">
          <div className="facts">
            <div><div className="lbl">Current milestone</div><div className="val">{stages[stageNo - 1][0]}</div></div>
            <div><div className="lbl">Stage</div><div className="val">{stageNo} of {stages.length}</div></div>
            <div><div className="lbl">Expected delivery</div><div className="val">{project.end}</div></div>
          </div>
          <Pipeline stages={stages} />
          <p className="mute small">Progress follows completed stages, not estimates.</p>
        </div>

        <div className="grid g2">
          <div className="card">
            <h2>Needs your action</h2>
            <ul className="list">
              <li><span>Approve homepage design<small>Requested 15 Dec</small></span><Link to="/workspace/projects" className="btn sm">Review</Link></li>
              <li><span>Approve “Customer order history”<small>Added to requirements</small></span><Link to="/workspace/projects" className="btn sm">Review</Link></li>
            </ul>
          </div>
          <div className="card">
            <h2>Upcoming payment</h2>
            <div className="val">{kes(next[1])}</div>
            <p className="mute">{next[0]} · due {next[2]} 2027</p>
            <Link to="/workspace/payments" className="btn ghost sm mt">View payments</Link>
          </div>
        </div>

        <div className="card mt"><h2>Recent team updates</h2><UpdatesLog /></div>
      </>
    )
  }

  return (
    <>
      <div className="card hero">
        <ParticleRing />
        <div className="txt">
          <p className="lbl">Good afternoon, {customer.first}</p>
          <h1>Your website is live and healthy.</h1>
          <p className="mute">{liveSite.url}</p>
          <div className="chips">
            <Chip tone="ok">Website: Online</Chip>
            <Chip tone="ok">SSL: Valid</Chip>
            <Chip tone="warn">Domain renews in 28 days</Chip>
          </div>
        </div>
      </div>

      <div className="grid g3 mb">
        <div className="card"><div className="lbl">Availability</div><div className="val">Online</div><p className="mute small">Last checked {liveSite.checked}</p></div>
        <div className="card"><div className="lbl">Domain renewal</div><div className="val">{liveSite.renewal}</div><p className="mute small">Annual · KES 1,800</p></div>
        <div className="card"><div className="lbl">Next maintenance</div><div className="val">{liveSite.maintenance}</div><p className="mute small">Updates and backup</p></div>
      </div>

      <div className="grid g2">
        <div className="card">
          <h2>Domain, hosting and SSL</h2>
          <ul className="list">
            <li><span>Hosting</span><Chip tone="ok">Active</Chip></li>
            <li><span>SSL certificate<small>{liveSite.ssl}</small></span><Chip tone="ok">Valid</Chip></li>
            <li><span>Domain</span><Chip tone="warn">Renewal due</Chip></li>
          </ul>
          <Link to="/workspace/website" className="btn ghost sm mt">Open My Website</Link>
        </div>
        <div className="card">
          <h2>Support and services</h2>
          <ul className="list">
            <li><span>{requestsSeed[0].title}<small>REQ-0031 · 12 Dec</small></span><Chip tone="teal">In progress</Chip></li>
          </ul>
          <div className="row-btns mt">
            <Link to="/workspace/requests" className="btn sm">Request a change</Link>
            <Link to="/workspace/requests" className="btn ghost sm">Add a service</Link>
          </div>
        </div>
      </div>
    </>
  )
}