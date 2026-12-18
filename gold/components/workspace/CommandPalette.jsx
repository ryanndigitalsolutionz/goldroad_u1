import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { NAV, services } from '../../features/workspace/workspaceData'
import { useWorkspace } from '../../features/workspace/WorkspaceContext'

export default function CommandPalette({ open, onClose }) {
  const navigate = useNavigate()
  const { setPrefill } = useWorkspace()
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const input = useRef(null)

  const items = useMemo(() => {
    const all = [
      ...NAV.map((n) => ({ t: n.label, d: 'Page', go: () => navigate({ to: n.to }) })),
      ...services.map((s) => ({ t: s[0], d: 'Service', go: () => { setPrefill(s[0]); navigate({ to: '/workspace/requests' }) } })),
    ]
    return all.filter((i) => i.t.toLowerCase().includes(q.toLowerCase()))
  }, [q, navigate, setPrefill])

  useEffect(() => { if (open) { setQ(''); setSel(0); setTimeout(() => input.current?.focus(), 0) } }, [open])

  if (!open) return null
  const run = (i) => { i?.go(); onClose() }
  const onKey = (e) => {
    if (e.key === 'Escape') onClose()
    else if (e.key === 'ArrowDown') { e.preventDefault(); setSel(Math.min(sel + 1, items.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel(Math.max(sel - 1, 0)) }
    else if (e.key === 'Enter') run(items[sel])
  }

  return (
    <div className="pal" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="pbox" role="dialog" aria-label="Search pages and services">
        <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setSel(0) }} onKeyDown={onKey} placeholder="Search pages and services…" autoComplete="off" />
        <ul className="list pal-list" role="listbox">
          {items.length === 0 && <li className="mute">No matches. Try another word.</li>}
          {items.map((i, n) => (
            <li key={i.t} role="option" aria-selected={n === sel} onClick={() => run(i)}>
              <span>{i.t}</span><small className="mono">{i.d}</small>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}