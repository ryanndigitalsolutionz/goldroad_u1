import { useEffect, useRef, useState } from 'react'
import { useRouterState } from '@tanstack/react-router'
import {
  LuBell,
  LuUserRound,
  LuShieldCheck,
  LuSlidersHorizontal,
  LuMessageSquare,
  LuLogOut,
  LuSun,
  LuMoon,
  LuCheck,
} from 'react-icons/lu'
import { useTheme } from '../../context/ThemeContext'

const defaultPageTitles = {
  '/workspace': 'Overview',
  '/workspace/': 'Overview',
  '/workspace/projects': 'My Projects',
  '/workspace/payments': 'Payments',
  '/workspace/requests': 'Requests & Support',
  '/workspace/settings': 'Account Settings',
}

export default function Navbar({
  notifications = [],
  pageTitles = {},
  onNotificationClick,
  onMarkAllRead,
  onProfile,
  onPermissions,
  onPreferences,
  onSupport,
  onSignOut,
}) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })

  const { theme, setTheme } = useTheme()

  const [activeDropdown, setActiveDropdown] = useState(null)
  const navbarRef = useRef(null)

  const pageTitle =
    pageTitles[pathname] ||
    defaultPageTitles[pathname] ||
    'Workspace'

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length

  const toggleDropdown = (dropdown) => {
    setActiveDropdown((current) =>
      current === dropdown ? null : dropdown
    )
  }

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        setActiveDropdown(null)
      }
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setActiveDropdown(null)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const accountItems = [
    { label: 'Profile', icon: LuUserRound, action: onProfile },
    { label: 'Permissions', icon: LuShieldCheck, action: onPermissions },
    {
      label: 'Preferences',
      icon: LuSlidersHorizontal,
      action: onPreferences,
    },
    { label: 'Support', icon: LuMessageSquare, action: onSupport },
  ]

  return (
    <>
      <style>{`
        .workspace-navbar {
          position: sticky;
          top: 0;
          z-index: 50;
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 76px;
          padding: 0 30px;
          border-bottom: 1px solid var(--border);
          background: var(--background);
        }

        .workspace-navbar-title {
          margin: 0;
          color: var(--foreground);
          font-size: 21px;
          font-weight: 650;
        }

        .workspace-navbar-actions {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .workspace-navbar-control {
          position: relative;
        }

        .workspace-navbar-trigger {
          position: relative;
          display: grid;
          width: 43px;
          height: 43px;
          place-items: center;
          border: none;
          border-radius: 9px;
          background: transparent;
          color: var(--muted-foreground);
          cursor: pointer;
          transition: background 160ms ease, color 160ms ease;
        }

        .workspace-navbar-trigger:hover,
        .workspace-navbar-trigger.active {
          background: var(--muted);
          color: var(--workspace-accent);
        }

        [data-theme="dark"] .workspace-navbar {
          --workspace-accent: #D4A017;
        }

        [data-theme="light"] .workspace-navbar {
          --workspace-accent: #0D7377;
        }

        .workspace-navbar-badge {
          position: absolute;
          top: 7px;
          right: 8px;
          width: 9px;
          height: 9px;
          border: 2px solid var(--background);
          border-radius: 50%;
          background: var(--workspace-accent);
        }

        .workspace-navbar-dropdown {
          position: absolute;
          top: calc(100% + 12px);
          right: 0;
          z-index: 60;
          width: 320px;
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 13px;
          background: var(--card);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.14);
          animation: workspace-navbar-enter 160ms ease;
        }

        @keyframes workspace-navbar-enter {
          from {
            opacity: 0;
            transform: translateY(-6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .workspace-navbar-dropdown-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 17px 18px;
          border-bottom: 1px solid var(--border);
        }

        .workspace-navbar-dropdown-header h2 {
          margin: 0;
          color: var(--foreground);
          font-size: 15px;
          font-weight: 650;
        }

        .workspace-navbar-mark-read {
          border: 0;
          background: transparent;
          color: var(--workspace-accent);
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
        }

        .workspace-navbar-notifications {
          max-height: 390px;
          overflow-y: auto;
          scrollbar-width: thin;
          scrollbar-color: var(--border) transparent;
        }

        .workspace-navbar-notification {
          display: flex;
          align-items: flex-start;
          gap: 11px;
          width: 100%;
          padding: 15px 18px;
          border: 0;
          border-bottom: 1px solid var(--border);
          background: transparent;
          text-align: left;
          cursor: pointer;
        }

        .workspace-navbar-notification:hover {
          background: var(--muted);
        }

        .workspace-navbar-notification-dot {
          flex-shrink: 0;
          width: 8px;
          height: 8px;
          margin-top: 6px;
          border-radius: 50%;
          background: var(--workspace-accent);
        }

        .workspace-navbar-notification-dot.read {
          background: var(--border);
        }

        .workspace-navbar-notification-content {
          display: flex;
          flex-direction: column;
          min-width: 0;
          gap: 4px;
        }

        .workspace-navbar-notification-title {
          color: var(--foreground);
          font-size: 13px;
          font-weight: 650;
          line-height: 1.45;
        }

        .workspace-navbar-notification-message,
        .workspace-navbar-notification-date {
          color: var(--muted-foreground);
          font-size: 12px;
          line-height: 1.5;
        }

        .workspace-navbar-notification-date {
          font-size: 11px;
        }

        .workspace-navbar-empty {
          padding: 32px 18px;
          color: var(--muted-foreground);
          font-size: 13px;
          text-align: center;
        }

        .workspace-navbar-account {
          padding: 8px;
        }

        .workspace-navbar-account-item {
          display: flex;
          align-items: center;
          gap: 13px;
          width: 100%;
          padding: 12px;
          border: 0;
          border-radius: 8px;
          background: transparent;
          color: var(--foreground);
          font-size: 14px;
          text-align: left;
          cursor: pointer;
          transition: background 160ms ease, color 160ms ease;
        }

        .workspace-navbar-account-item:hover {
          background: var(--muted);
          color: var(--workspace-accent);
        }

        .workspace-navbar-divider {
          height: 1px;
          margin: 8px 10px;
          background: var(--border);
        }

        .workspace-navbar-signout {
          color: #D65B5B;
        }

        .workspace-navbar-signout:hover {
          background: rgba(214, 91, 91, 0.08);
        }

        .workspace-navbar-theme {
          padding: 8px;
        }

        .workspace-navbar-theme-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 12px;
          border: 0;
          border-radius: 8px;
          background: transparent;
          color: var(--foreground);
          font-size: 13px;
          cursor: pointer;
        }

        .workspace-navbar-theme-item:hover {
          background: var(--muted);
          color: var(--workspace-accent);
        }

        .workspace-navbar-theme-label {
          display: flex;
          align-items: center;
          gap: 11px;
        }

        .workspace-navbar-theme-check {
          color: var(--workspace-accent);
        }

        @media (max-width: 640px) {
          .workspace-navbar {
            min-height: 66px;
            padding: 0 15px;
          }

          .workspace-navbar-title {
            font-size: 18px;
          }

          .workspace-navbar-actions {
            gap: 4px;
          }

          .workspace-navbar-dropdown {
            width: min(320px, calc(100vw - 24px));
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .workspace-navbar-dropdown {
            animation: none;
          }
        }
      `}</style>

      <header className="workspace-navbar" ref={navbarRef}>
        <h1 className="workspace-navbar-title">{pageTitle}</h1>

        <div className="workspace-navbar-actions">
          <div className="workspace-navbar-control">
            <button
              type="button"
              className={`workspace-navbar-trigger ${
                activeDropdown === 'theme' ? 'active' : ''
              }`}
              onClick={() => toggleDropdown('theme')}
              aria-label="Change appearance"
              aria-expanded={activeDropdown === 'theme'}
            >
              {theme === 'light' ? (
                <LuSun size={22} />
              ) : (
                <LuMoon size={22} />
              )}
            </button>

            {activeDropdown === 'theme' && (
              <div className="workspace-navbar-dropdown">
                <div className="workspace-navbar-dropdown-header">
                  <h2>Appearance</h2>
                </div>

                <div className="workspace-navbar-theme">
                  {[
                    { value: 'light', label: 'Light', icon: LuSun },
                    { value: 'dark', label: 'Dark', icon: LuMoon },
                  ].map((option) => {
                    const Icon = option.icon

                    return (
                      <button
                        type="button"
                        key={option.value}
                        className="workspace-navbar-theme-item"
                        onClick={() => {
                          setTheme(option.value)
                          setActiveDropdown(null)
                        }}
                      >
                        <span className="workspace-navbar-theme-label">
                          <Icon size={19} />
                          {option.label}
                        </span>

                        {theme === option.value && (
                          <LuCheck
                            size={18}
                            className="workspace-navbar-theme-check"
                          />
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="workspace-navbar-control">
            <button
              type="button"
              className={`workspace-navbar-trigger ${
                activeDropdown === 'notifications' ? 'active' : ''
              }`}
              onClick={() => toggleDropdown('notifications')}
              aria-label="Notifications"
              aria-expanded={activeDropdown === 'notifications'}
            >
              <LuBell size={23} />

              {unreadCount > 0 && (
                <span className="workspace-navbar-badge" />
              )}
            </button>

            {activeDropdown === 'notifications' && (
              <section className="workspace-navbar-dropdown">
                <div className="workspace-navbar-dropdown-header">
                  <h2>Notifications</h2>

                  {unreadCount > 0 && onMarkAllRead && (
                    <button
                      type="button"
                      className="workspace-navbar-mark-read"
                      onClick={onMarkAllRead}
                    >
                      Mark all as read
                    </button>
                  )}
                </div>

                <div className="workspace-navbar-notifications">
                  {notifications.length > 0 ? (
                    notifications.map((notification) => (
                      <button
                        type="button"
                        key={notification.id}
                        className="workspace-navbar-notification"
                        onClick={() => {
                          onNotificationClick?.(notification)
                          setActiveDropdown(null)
                        }}
                      >
                        <span
                          className={`workspace-navbar-notification-dot ${
                            notification.read ? 'read' : ''
                          }`}
                        />

                        <span className="workspace-navbar-notification-content">
                          <span className="workspace-navbar-notification-title">
                            {notification.title}
                          </span>

                          {notification.message && (
                            <span className="workspace-navbar-notification-message">
                              {notification.message}
                            </span>
                          )}

                          {notification.date && (
                            <span className="workspace-navbar-notification-date">
                              {notification.date}
                            </span>
                          )}
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="workspace-navbar-empty">
                      You're all caught up. No notifications yet.
                    </div>
                  )}
                </div>
              </section>
            )}
          </div>

          <div className="workspace-navbar-control">
            <button
              type="button"
              className={`workspace-navbar-trigger ${
                activeDropdown === 'account' ? 'active' : ''
              }`}
              onClick={() => toggleDropdown('account')}
              aria-label="Account"
              aria-expanded={activeDropdown === 'account'}
            >
              <LuUserRound size={23} />
            </button>

            {activeDropdown === 'account' && (
              <section className="workspace-navbar-dropdown">
                <div className="workspace-navbar-account">
                  {accountItems.map((item) => {
                    const Icon = item.icon

                    return (
                      <button
                        type="button"
                        key={item.label}
                        className="workspace-navbar-account-item"
                        onClick={() => {
                          item.action?.()
                          setActiveDropdown(null)
                        }}
                      >
                        <Icon size={19} strokeWidth={1.7} />
                        {item.label}
                      </button>
                    )
                  })}

                  <div className="workspace-navbar-divider" />

                  <button
                    type="button"
                    className="workspace-navbar-account-item workspace-navbar-signout"
                    onClick={() => {
                      onSignOut?.()
                      setActiveDropdown(null)
                    }}
                  >
                    <LuLogOut size={19} strokeWidth={1.7} />
                    Sign out
                  </button>
                </div>
              </section>
            )}
          </div>
        </div>
      </header>
    </>
  )
}
