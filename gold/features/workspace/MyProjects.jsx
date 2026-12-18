import { useState } from 'react'
import { useToast } from '../../components/workspace/Toast'
import { project, stages, requirements, pendingRequirement, deliverables, assignedServices } from './workspaceData'

export default function MyProjects() {
  const toast = useToast()
  const [approved, setApproved] = useState(false)

  return (
    <>
      <h1>My Projects</h1>
      <p className="mute page-sub">Only approved requirements are shown as committed deliverables.</p>

      <div className="card mb">
        <div className="between">
          <div><h2 className="flush">{project.name}</h2><span className="mute">{project.id}</span></div>
          <span className="chip gold"><i />{project.status}</span>
        </div>
        <p className="intro">{project.desc}</p>
        <div className="facts">
          <div><div className="lbl">Started</div><div className="val">{project.start}</div></div>
          <div><div className="lbl">Expected completion</div><div className="val">{project.end}</div></div>
          <div className="full">
            <div className="lbl">Assigned services</div>
            <div className="chips tight">{assignedServices.map((s) => <span key={s} className="chip teal"><i />{s}</span>)}</div>
          </div>
        </div>
      </div>

      <div className="grid g2">
        <div className="card">
          <h2>Project progress</h2>
          <ol className="tl">
            {stages.map(([name, text, state], i) => (
              <li key={name} className={state}>
                <div className="dot">{state === 'done' ? '✓' : i + 1}</div>
                <div><h3>{name}</h3><p>{text}</p></div>
              </li>
            ))}
          </ol>
        </div>

        <div className="grid top-align">
          <div className="card">
            <h2>Approved requirements</h2>
            <ul className="list">
              {requirements.map((r) => <li key={r}><span>{r}</span><span className="chip ok"><i />Approved</span></li>)}
              <li>
                <span>{pendingRequirement}</span>
                {approved ? <span className="chip ok"><i />Approved</span> : (
                  <span className="inline">
                    <span className="chip warn"><i />Awaiting your approval</span>
                    <button className="btn sm" onClick={() => { setApproved(true); toast('Requirement approved') }}>Approve</button>
                  </span>
                )}
              </li>
            </ul>
            <p className="mute small mt-s">Items awaiting approval are not yet committed deliverables.</p>
          </div>
          <div className="card">
            <h2>Agreed deliverables</h2>
            <ul className="list">{deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
        </div>
      </div>
    </>
  )
}