
import { useState } from 'react'
import { Outlet, useLocation, useNavigate } from '@tanstack/react-router'
import {
  LuBell,
  LuSun,
  LuMoon,
  LuUserRound,
  LuLogOut,
  LuShieldCheck,
  LuMenu,
} from 'react-icons/lu'
import { useTheme } from '../../context/ThemeContext'
import AdminSidebar from '../../components/administration/AdminSidebar'

export default function AdminWorkspace() {
  const location = useLocation()
  const navigate = useNavigate()
  const { theme, setTheme } = useTheme()

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)

  const currentPath = location.pathname.replace(/\/+$/, '') || '/admin'
  const pageNames = {
    '/admin': 'Overview',
    '/admin/customers': 'Customers',
    '/admin/projects': 'Projects',
    '/admin/payments': 'Payments',
    '/admin/requests': 'Requests & Support',
    '/admin/team': 'Team Management',
    '/admin/settings': 'Administration',
  }

  const currentPage = pageNames[currentPath] || 'Overview'

  const goTo = (path) => {
    navigate({ to: path })
    setActiveDropdown(null)
    setMobileMenuOpen(false)
  }

  const toggleDropdown = (name) =>
    setActiveDropdown((current) => current === name ? null : name)

  return (
    <>
      <style>{`
        .admin-workspace {
          display: flex;
          width: 100%;
          min-height: 100vh;
          background: var(--background);
          color: var(--foreground);
        }
        .admin-workspace-main {
          display: flex;
          flex: 1;
          flex-direction: column;
          min-width: 0;
          min-height: 100vh;
        }
        .admin-workspace-navbar {
          position: relative;
          z-index: 20;
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 74px;
          padding: 0 30px;
          border-bottom: 1px solid var(--border);
          background: var(--card);
        }
        .admin-navbar-left,
        .admin-navbar-actions {
          display: flex;
          align-items: center;
          gap: 13px;
        }
        .admin-navbar-title {
          margin: 0;
          font-size: 16px;
          font-weight: 750;
        }
        .admin-navbar-subtitle {
          margin: 4px 0 0;
          color: var(--muted-foreground);
          font-size: 10px;
        }
        .admin-navbar-icon {
          position: relative;
          display: grid;
          place-items: center;
          width: 38px;
          height: 38px;
          border: 1px solid var(--border);
          border-radius: 9px;
          background: transparent;
          color: var(--foreground);
          cursor: pointer;
          transition: background .2s, color .2s;
        }
        .admin-navbar-icon:hover,
        .admin-navbar-icon.active {
          background: var(--muted);
          color: var(--gold);
        }
        .admin-navbar-dot {
          position: absolute;
          top: 7px;
          right: 7px;
          width: 7px;
          height: 7px;
          border: 1px solid var(--card);
          border-radius: 50%;
          background: var(--gold);
        }
        .admin-navbar-dropdown {
          position: absolute;
          top: calc(100% + 10px);
          right: 0;
          z-index: 30;
          width: 225px;
          padding: 9px;
          border: 1px solid var(--border);
          border-radius: 11px;
          background: var(--card);
          box-shadow: 0 12px 35px rgba(0,0,0,.18);
        }
        .admin-navbar-dropdown-title {
          padding: 9px 10px;
          color: var(--muted-foreground);
          font-size: 10px;
          font-weight: 750;
          letter-spacing: .8px;
          text-transform: uppercase;
        }
        .admin-navbar-dropdown button {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          padding: 11px 10px;
          border: 0;
          border-radius: 7px;
          background: transparent;
          color: var(--foreground);
          text-align: left;
          font-size: 11px;
          cursor: pointer;
        }
        .admin-navbar-dropdown button:hover {
          background: var(--muted);
        }
        .admin-navbar-dropdown button.selected {
          color: var(--gold);
        }
        .admin-navbar-divider {
          height: 1px;
          margin: 6px 0;
          background: var(--border);
        }
        .admin-workspace-content {
          flex: 1;
          width: 100%;
          min-width: 0;
          padding: 30px;
          background: var(--background);
        }
        .admin-mobile-menu { display: none; }

        @media (max-width: 760px) {
          .admin-mobile-menu { display: grid; }
        }
        @media (max-width: 600px) {
          .admin-workspace-navbar {
            min-height: 66px;
            padding: 0 15px;
          }
          .admin-workspace-content { padding: 20px 15px; }
          .admin-navbar-subtitle { display: none; }
          .admin-navbar-actions { gap: 7px; }
          .admin-navbar-icon {
            width: 35px;
            height: 35px;
          }
        }
      `}</style>

      <div className="admin-workspace">
        <AdminSidebar
          mobileMenuOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
        />

        <div className="admin-workspace-main">
          <header className="admin-workspace-navbar">
            <div className="admin-navbar-left">
              <button
                type="button"
                className="admin-navbar-icon admin-mobile-menu"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation"
                aria-expanded={mobileMenuOpen}
              >
                <LuMenu size={19} />
              </button>

              <div>
                <h1 className="admin-navbar-title">{currentPage}</h1>
                <p className="admin-navbar-subtitle">
                  GoldRoad U1 / Administration
                </p>
              </div>
            </div>

            <div className="admin-navbar-actions">
              <div style={{ position: 'relative' }}>
                <button
                  type="button"
                  className={`admin-navbar-icon ${activeDropdown === 'theme' ? 'active' : ''}`}
                  aria-label="Theme settings"
                  aria-expanded={activeDropdown === 'theme'}
                  onClick={() => toggleDropdown('theme')}
                >
                  {theme === 'dark' ? <LuMoon size={17} /> : <LuSun size={17} />}
                </button>

                {activeDropdown === 'theme' && (
                  <div className="admin-navbar-dropdown">
                    <div className="admin-navbar-dropdown-title">Appearance</div>
                    <button
                      type="button"
                      className={theme === 'light' ? 'selected' : ''}
                      onClick={() => {
                        setTheme('light')
                        setActiveDropdown(null)
                      }}
                    >
                      <LuSun size={15} /> Light Theme
                    </button>
                    <button
                      type="button"
                      className={theme === 'dark' ? 'selected' : ''}
                      onClick={() => {
                        setTheme('dark')
                        setActiveDropdown(null)
                      }}
                    >
                      <LuMoon size={15} /> Dark Theme
                    </button>
                  </div>
                )}
              </div>

              <div style={{ position: 'relative' }}>
                <button
                  type="button"
                  className={`admin-navbar-icon ${activeDropdown === 'notifications' ? 'active' : ''}`}
                  aria-label="Notifications"
                  aria-expanded={activeDropdown === 'notifications'}
                  onClick={() => toggleDropdown('notifications')}
                >
                  <LuBell size={17} />
                  <span className="admin-navbar-dot" />
                </button>

                {activeDropdown === 'notifications' && (
                  <div className="admin-navbar-dropdown">
                    <div className="admin-navbar-dropdown-title">Notifications</div>
                    <div style={{
                      padding: '15px 10px',
                      color: 'var(--muted-foreground)',
                      fontSize: 11,
                      lineHeight: 1.6,
                    }}>
                      No notification service is connected yet.
                    </div>
                  </div>
                )}
              </div>

              <div style={{ position: 'relative' }}>
                <button
                  type="button"
                  className={`admin-navbar-icon ${activeDropdown === 'account' ? 'active' : ''}`}
                  aria-label="Admin account"
                  aria-expanded={activeDropdown === 'account'}
                  onClick={() => toggleDropdown('account')}
                >
                  <LuUserRound size={17} />
                </button>

                {activeDropdown === 'account' && (
                  <div className="admin-navbar-dropdown">
                    <div className="admin-navbar-dropdown-title">Admin Account</div>
                    <button
                      type="button"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <LuUserRound size={15} /> Profile
                    </button>
                    <button
                      type="button"
                      onClick={() => goTo('/admin/settings')}
                    >
                      <LuShieldCheck size={15} /> Security & Settings
                    </button>
                    <div className="admin-navbar-divider" />
                    <button
                      type="button"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <LuLogOut size={15} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </header>

          <main className="admin-workspace-content">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  )
}
