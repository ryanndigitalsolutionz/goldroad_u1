import { useEffect, useRef, useState } from 'react'
import Icon from '../../components/workspace/Icon'
import { useToast } from '../../components/workspace/Toast'
import { useWorkspace } from './WorkspaceContext'
import { requestTypes, requestsSeed, services } from './workspaceData'

export default function RequestsSupport() {
  const toast = useToast()
  const { prefill, setPrefill } = useWorkspace()
  const [type, setType] = useState(0)
  const [text, setText] = useState('')
  const [list, setList] = useState(requestsSeed)
  const area = useRef(null)

  // A service chosen from the cards or the search palette pre-fills the form.
  useEffect(() => {
    if (!prefill) return
    setType(2)
    setText(`I would like to request: ${prefill}.`)
    area.current?.focus()
    setPrefill(null)
  }, [prefill, setPrefill])

  const send = () => {
    if (!text.trim()) return toast('Describe what you need first')
    const ref = `REQ-${String(32 + list.length - requestsSeed.length).padStart(4, '0')}`
    setList([{ title: text.trim().slice(0, 80), meta: `${ref} · ${requestTypes[type][0]} · Today`, status: 'Received', tone: 'gold' }, ...list])
    setText('')
    toast(`Request sent: ${ref}`)
  }

  return (
    <>
      <h1>Requests &amp; Support</h1>
      <p className="mute page-sub">Every request gets a reference so you can follow it.</p>

      <div className="card mb">
        <h2>New request</h2>
        <div className="opts">
          {requestTypes.map(([name, hint], i) => (
            <button key={name} className="opt" aria-pressed={i === type} onClick={() => setType(i)}>{name}<small>{hint}</small></button>
          ))}
        </div>
        <div className="field">
          <label htmlFor="rq">Describe what you need</label>
          <textarea id="rq" ref={area} rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="Tell us what to change, and on which page" />
        </div>
        <button className="btn" onClick={send}>Send request</button>
      </div>

      <div className="card mb">
        <h2>Our services</h2>
        <p className="mute svc-sub">Request any service for your website or business.</p>
        <div className="svc-grid">
          {services.map(([name, desc, icon], i) => (
            <button key={name} className="sv" onClick={() => setPrefill(name)}>
              <span className="svh"><span className="svi"><Icon d={icon} size={22} /></span><span className="mono mute">0{i + 1}</span></span>
              <h3>{name}</h3>
              <span className="mute">{desc}</span>
              <span className="svl">Request service ↗</span>
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <h2>Your requests</h2>
        <ul className="list">
          {list.map((r) => (
            <li key={r.meta}><span>{r.title}<small>{r.meta}</small></span><span className={`chip ${r.tone}`}><i />{r.status}</span></li>
          ))}
        </ul>
      </div>
    </>
  )
}