import { useState } from 'react'
import { Outlet, useLocation, useNavigate } from '@tanstack/react-router'
import {
  LuLayoutDashboard,
  LuUsers,
  LuFolderKanban,
  LuWallet,
  LuMessageSquare,
  LuUsersRound,
  LuSettings,
  LuBell,
  LuSun,
  LuMoon,
  LuUserRound,
  LuLogOut,
  LuShieldCheck,
  LuMenu,
} from 'react-icons/lu'
import { useTheme } from '../../context/ThemeContext'

const navigation = [
  { label: 'Overview', path: '/admin/', icon: LuLayoutDashboard },
  { label: 'Customers', path: '/admin/customers', icon: LuUsers },
  { label: 'Projects', path: '/admin/projects', icon: LuFolderKanban },
  { label: 'Payments', path: '/admin/payments', icon: LuWallet },
  { label: 'Requests & Support', path: '/admin/requests', icon: LuMessageSquare },
  { label: 'Team Management', path: '/admin/team', icon: LuUsersRound },
]

export default function AdminWorkspace() {
  const location = useLocation()
  const navigate = useNavigate()
  const { theme, setTheme } = useTheme()

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)

  const currentPath = location.pathname.replace(/\/+$/, '') || '/admin'
  const isSettingsPage = currentPath === '/admin/settings'

  const currentPage = isSettingsPage
    ? 'Administration'
    : navigation.find((item) => item.path.replace(/\/+$/, '') === currentPath)?.label || 'Overview'

  const goTo = (path) => {
    navigate({ to: path })
    setMobileMenuOpen(false)
    setActiveDropdown(null)
  }

  const toggleDropdown = (name) => {
    setActiveDropdown((current) => current === name ? null : name)
  }

  return (
    <>
      <style>{`
        .admin-workspace {
          display: flex;
          width: 100%;
          min-height: 100vh;
          overflow: clip;
          background: var(--background);
          color: var(--foreground);
        }

        .admin-sidebar {
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
          width: 250px;
          min-height: 100vh;
          padding: 22px 15px;
          background: var(--teal);
          color: #fff;
        }

        .admin-sidebar-brand {
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 5px 9px 27px;
          border-bottom: 1px solid rgba(255,255,255,0.17);
        }

        .admin-sidebar-brand-mark {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 39px;
          height: 39px;
          border-radius: 10px;
          background: var(--gold);
          color: #111;
          font-size: 15px;
          font-weight: 900;
        }

        .admin-sidebar-brand h2 {
          margin: 0;
          font-size: 15px;
          font-weight: 800;
          letter-spacing: -0.3px;
        }

        .admin-sidebar-brand p {
          margin: 4px 0 0;
          color: rgba(255,255,255,0.65);
          font-size: 9px;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .admin-sidebar-section {
          margin: 27px 0 10px;
          padding: 0 10px;
          color: rgba(255,255,255,0.55);
          font-size: 9px;
          font-weight: 750;
          letter-spacing: 1.3px;
          text-transform: uppercase;
        }

        .admin-sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .admin-sidebar-link {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          min-height: 44px;
          padding: 0 12px;
          border: 0;
          border-radius: 8px;
          background: transparent;
          color: rgba(255,255,255,0.78);
          text-align: left;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
        }

        .admin-sidebar-link:hover {
          background: rgba(255,255,255,0.1);
          color: #fff;
        }

        .admin-sidebar-link.active {
          background: var(--gold);
          color: #111;
          font-weight: 750;
        }

        .admin-sidebar-bottom {
          display: flex;
          flex-direction: column;
          gap: 7px;
          margin-top: auto;
          padding-top: 17px;
          border-top: 1px solid rgba(255,255,255,0.17);
        }

        .admin-sidebar-user {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 11px 8px 4px;
        }

        .admin-sidebar-avatar {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(255,255,255,0.16);
          color: #fff;
          font-size: 11px;
          font-weight: 750;
        }

        .admin-sidebar-user strong {
          display: block;
          font-size: 11px;
        }

        .admin-sidebar-user span {
          display: block;
          margin-top: 4px;
          color: rgba(255,255,255,0.62);
          font-size: 9px;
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
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border: 1px solid var(--border);
          border-radius: 9px;
          background: transparent;
          color: var(--foreground);
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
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
          box-shadow: 0 12px 35px rgba(0,0,0,0.18);
        }

        .admin-navbar-dropdown-title {
          padding: 9px 10px;
          color: var(--muted-foreground);
          font-size: 10px;
          font-weight: 750;
          letter-spacing: 0.8px;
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

        .admin-mobile-menu {
          display: none;
        }

        .admin-sidebar-overlay {
          display: none;
        }

        @media (max-width: 900px) {
          .admin-sidebar {
            position: fixed;
            top: 0;
            bottom: 0;
            left: 0;
            z-index: 50;
            width: 260px;
            transform: translateX(-100%);
            transition: transform 0.25s ease;
          }

          .admin-sidebar.mobile-open {
            transform: translateX(0);
          }

          .admin-sidebar-overlay {
            position: fixed;
            inset: 0;
            z-index: 40;
            display: block;
            background: rgba(0,0,0,0.5);
          }

          .admin-mobile-menu {
            display: flex;
          }
        }

        @media (max-width: 600px) {
          .admin-workspace-navbar {
            min-height: 66px;
            padding: 0 15px;
          }

          .admin-workspace-content {
            padding: 20px 15px;
          }

          .admin-navbar-subtitle {
            display: none;
          }

          .admin-navbar-actions {
            gap: 7px;
          }

          .admin-navbar-icon {
            width: 35px;
            height: 35px;
          }
        }
      `}</style>

      <div className="admin-workspace">
        {mobileMenuOpen && (
          <div
            className="admin-sidebar-overlay"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        <aside className={`admin-sidebar ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <div className="admin-sidebar-brand">
            <div className="admin-sidebar-brand-mark">U1</div>
            <div>
              <h2>GoldRoad U1</h2>
              <p>Administration</p>
            </div>
          </div>

          <div className="admin-sidebar-section">Workspace</div>

          <nav className="admin-sidebar-nav">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = item.path === '/admin/'
                ? currentPath === '/admin'
                : currentPath === item.path

              return (
                <button
                  type="button"
                  key={item.path}
                  className={`admin-sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={() => goTo(item.path)}
                >
                  <Icon size={17} />
                  {item.label}
                </button>
              )
            })}
          </nav>

          <div className="admin-sidebar-section">Configuration</div>

          <button
            type="button"
            className={`admin-sidebar-link ${isSettingsPage ? 'active' : ''}`}
            onClick={() => goTo('/admin/settings')}
          >
            <LuSettings size={17} />
            Administration
          </button>

          <div className="admin-sidebar-bottom">

            <div className="admin-sidebar-user">
              <div className="admin-sidebar-avatar">AD</div>
              <div>
                <strong>Administrator</strong>
                <span>Admin workspace</span>
              </div>
            </div>
          </div>
        </aside>

        <div className="admin-workspace-main">
          <header className="admin-workspace-navbar">
            <div className="admin-navbar-left">
              <button
                type="button"
                className="admin-navbar-icon admin-mobile-menu"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation"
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
                  onClick={() => toggleDropdown('account')}
                >
                  <LuUserRound size={17} />
                </button>

                {activeDropdown === 'account' && (
                  <div className="admin-navbar-dropdown">
                    <div className="admin-navbar-dropdown-title">Admin Account</div>
                    <button type="button" onClick={() => setActiveDropdown(null)}>
                      <LuUserRound size={15} /> Profile
                    </button>
                    <button type="button" onClick={() => goTo('/admin/settings')}>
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
