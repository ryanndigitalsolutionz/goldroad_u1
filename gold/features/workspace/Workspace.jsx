import { useEffect, useState } from 'react'
import { Outlet, useNavigate } from '@tanstack/react-router'
import Sidebar from '../../components/workspace/Sidebar'
import Navbar from '../../components/workspace/Navbar'
import CommandPalette from '../../components/workspace/CommandPalette'
import { ToastProvider } from '../../components/workspace/Toast'
import { WorkspaceCtx } from './WorkspaceContext'
import './workspace.css'

const sampleNotifications = [
  { id: 1, title: 'Homepage design ready for review', message: 'Approve it or request changes.', date: '15 Dec', read: false, to: '/workspace/projects' },
  { id: 2, title: 'Initial payment verified', message: 'KES 72,000 received.', date: '10 Nov', read: true, to: '/workspace/payments' },
]

export default function Workspace() {
  const navigate = useNavigate()
  const [mode, setMode] = useState('dev') // 'dev' = website under development, 'live' = existing website
  const [searchOpen, setSearchOpen] = useState(false)
  const [prefill, setPrefill] = useState(null)
  const [notifications, setNotifications] = useState(sampleNotifications)

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const go = (to) => () => navigate({ to })

  return (
    <WorkspaceCtx.Provider
      value={{ mode, setMode, prefill, setPrefill, openSearch: () => setSearchOpen(true) }}
    >
      <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--background)' }}>
        <Sidebar />

        <div style={{ flex: 1, minWidth: 0 }}>
          <Navbar
            notifications={notifications}
            onMarkAllRead={() => setNotifications((list) => list.map((n) => ({ ...n, read: true })))}
            onNotificationClick={(n) => {
              setNotifications((list) => list.map((x) => (x.id === n.id ? { ...x, read: true } : x)))
              if (n.to) navigate({ to: n.to })
            }}
            onProfile={go('/workspace/settings')}
            onPermissions={go('/workspace/settings')}
            onPreferences={go('/workspace/settings')}
            onSupport={go('/workspace/requests')}
            onSignOut={go('/')}
          />

          <div className="ws ws-embedded">
            <ToastProvider>
              <main>
                <div className="top">
                  <div className="seg" role="group" aria-label="Preview customer situation">
                    <button aria-pressed={mode === 'dev'} onClick={() => setMode('dev')}>
                      Website under development
                    </button>
                    <button aria-pressed={mode === 'live'} onClick={() => setMode('live')}>
                      Existing website
                    </button>
                  </div>

                  <button className="cmdk" onClick={() => setSearchOpen(true)} aria-label="Search pages and services">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <circle cx="11" cy="11" r="7" />
                      <path d="M21 21l-4-4" />
                    </svg>
                    <span>Search services…</span>
                    <kbd>Ctrl K</kbd>
                  </button>
                </div>

                <Outlet />

                <p className="note">
                  Sample data shown for design preview. The live dashboard will show recorded project, payment and website data.
                </p>
              </main>

              <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
            </ToastProvider>
          </div>
        </div>
      </div>
    </WorkspaceCtx.Provider>
  )
}