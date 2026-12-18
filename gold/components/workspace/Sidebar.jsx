import { Link, useRouterState } from '@tanstack/react-router'
import Icon from './Icon'
import { customer } from '../../features/workspace/workspaceData'

const navigation = [
  {
    label: 'Overview',
    path: '/workspace',
    exact: true,
    description: 'Project summary and important updates',
    icon: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  },
  {
    label: 'My Projects',
    path: '/workspace/projects',
    description: 'Project details, requirements and development progress',
    icon: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  },
  {
    label: 'My Website',
    path: '/workspace/website',
    description: 'Website information, pages, features and management',
    icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M3 12h18 M12 3a14 14 0 0 1 0 18 M12 3a14 14 0 0 0 0 18',
  },
  {
    label: 'Payments',
    path: '/workspace/payments',
    description: 'Payment plans, upcoming instalments, outstanding balances and receipts',
    icon: 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M2 10h20',
  },
  {
    label: 'Requests & Support',
    path: '/workspace/requests',
    description: 'Revision requests, additional services, emergency requests and customer communication',
    icon: 'M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z',
  },
  {
    label: 'Account Settings',
    path: '/workspace/settings',
    description: 'Personal information, account preferences and security',
    icon: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M4 21a8 8 0 0 1 16 0',
  },
]

export default function Sidebar() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })

  const current = pathname.replace(/\/+$/, '') || '/'

  const isActive = (item) => {
    if (item.exact) return current === item.path
    return current === item.path || current.startsWith(`${item.path}/`)
  }

  return (
    <>
      <style>{`
        .workspace-sidebar {
          position: sticky;
          top: 0;
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
          gap: 22px;
          width: 300px;
          height: 100vh;
          padding: 20px 16px;
          overflow-y: auto;
          border-right: 1px solid var(--border);
          background: var(--background);
          color: var(--foreground);
          transition: background 200ms ease, color 200ms ease;
        }

        .workspace-sidebar-logo {
          display: block;
          padding: 8px 14px;
          border-radius: 999px;
          background: #0A0A0F;
        }

        .workspace-sidebar-logo img {
          display: block;
          height: 46px;
          max-width: 100%;
          margin: 0 auto;
        }

        .workspace-sidebar-navigation {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .workspace-sidebar-link {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 12px 14px;
          border-radius: 14px;
          color: var(--muted-foreground);
          font-weight: 600;
          text-decoration: none;
          transition: background 160ms ease, color 160ms ease;
        }

        .workspace-sidebar-link svg {
          flex-shrink: 0;
          margin-top: 2px;
        }

        .workspace-sidebar-link:hover {
          background: var(--muted);
          color: var(--foreground);
        }

        .workspace-sidebar-link.is-current {
          background: var(--gold);
          color: #0A0A0F;
        }

        .workspace-sidebar-label {
          display: block;
          font-size: 15px;
          font-weight: 700;
        }

        .workspace-sidebar-description {
          display: block;
          margin-top: 2px;
          font-size: 11.5px;
          font-weight: 500;
          line-height: 1.35;
          opacity: 0.75;
        }

        .workspace-sidebar-user {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: auto;
          padding: 12px 14px 12px 12px;
          border: 1px solid var(--border);
          border-radius: 16px;
          background: var(--card);
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04), 0 8px 24px rgba(0, 0, 0, 0.06);
          color: var(--foreground);
          text-decoration: none;
          transition: border-color 180ms ease, transform 180ms ease, box-shadow 180ms ease;
        }

        .workspace-sidebar-user:hover {
          border-color: var(--gold);
          transform: translateY(-1px);
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05), 0 12px 28px rgba(0, 0, 0, 0.1);
        }

        .workspace-sidebar-avatar {
          position: relative;
          display: grid;
          flex-shrink: 0;
          width: 42px;
          height: 42px;
          place-items: center;
          border-radius: 50%;
          background: var(--teal);
          box-shadow: 0 0 0 2px var(--card), 0 0 0 4px var(--gold);
          color: #FFFFFF;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.02em;
        }

        .workspace-sidebar-status {
          position: absolute;
          right: -2px;
          bottom: -2px;
          width: 12px;
          height: 12px;
          border: 2px solid var(--card);
          border-radius: 50%;
          background: #2FB37A;
          animation: workspace-sidebar-pulse 2s infinite;
        }

        @keyframes workspace-sidebar-pulse {
          50% {
            box-shadow: 0 0 0 4px rgba(47, 179, 122, 0.15);
          }
        }

        .workspace-sidebar-user-info {
          display: flex;
          flex-direction: column;
          flex: 1;
          gap: 3px;
          min-width: 0;
        }

        .workspace-sidebar-user-info strong {
          overflow: hidden;
          font-size: 14px;
          font-weight: 700;
          line-height: 1.2;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .workspace-sidebar-id {
          align-self: flex-start;
          padding: 2px 7px;
          border-radius: 6px;
          background: var(--muted);
          color: var(--muted-foreground);
          font-family: "JetBrains Mono", ui-monospace, monospace;
          font-size: 10.5px;
          letter-spacing: 0.04em;
        }

        .workspace-sidebar-state {
          color: #2FB37A;
          font-size: 11.5px;
          font-weight: 600;
        }

        .workspace-sidebar-user > svg {
          flex-shrink: 0;
          color: var(--muted-foreground);
          transition: color 180ms ease, transform 180ms ease;
        }

        .workspace-sidebar-user:hover > svg {
          color: var(--gold);
          transform: translateX(2px);
        }

        @media (max-width: 860px) {
          .workspace-sidebar {
            position: fixed;
            inset: auto 0 0 0;
            z-index: 60;
            flex-direction: row;
            gap: 0;
            width: auto;
            height: auto;
            padding: 6px 6px calc(6px + env(safe-area-inset-bottom, 0px));
            overflow: visible;
            border-right: 0;
            border-top: 1px solid var(--border);
            background: var(--card);
          }

          .workspace-sidebar-logo,
          .workspace-sidebar-user,
          .workspace-sidebar-description {
            display: none;
          }

          .workspace-sidebar-navigation {
            flex-direction: row;
            justify-content: space-around;
            width: 100%;
          }

          .workspace-sidebar-link {
            flex: 1;
            flex-direction: column;
            align-items: center;
            gap: 2px;
            padding: 8px 4px;
            text-align: center;
          }

          .workspace-sidebar-link svg {
            margin-top: 0;
          }

          .workspace-sidebar-label {
            font-size: 10px;
            line-height: 1.15;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .workspace-sidebar-status {
            animation: none;
          }
        }
      `}</style>

      <aside className="workspace-sidebar">
        <Link
          to="/workspace"
          className="workspace-sidebar-logo"
          aria-label="GoldRoad U1 workspace home"
        >
          <img src="/logo/goldroad-logo.png" alt="GoldRoad U1" />
        </Link>

        <nav
          className="workspace-sidebar-navigation"
          aria-label="Customer navigation"
        >
          {navigation.map((item) => {
            const active = isActive(item)

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`workspace-sidebar-link ${active ? 'is-current' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                <Icon d={item.icon} />
                <span>
                  <span className="workspace-sidebar-label">{item.label}</span>
                  <span className="workspace-sidebar-description">
                    {item.description}
                  </span>
                </span>
              </Link>
            )
          })}
        </nav>

        <Link
          to="/workspace/settings"
          className="workspace-sidebar-user"
          aria-label="Open account settings"
        >
          <span className="workspace-sidebar-avatar">
            {customer.initials}
            <span className="workspace-sidebar-status" />
          </span>

          <span className="workspace-sidebar-user-info">
            <strong>{customer.name}</strong>
            <span className="workspace-sidebar-id">{customer.id}</span>
            <span className="workspace-sidebar-state">Workspace active</span>
          </span>

          <Icon d="M9 6l6 6-6 6" size={18} />
        </Link>
      </aside>
    </>
  )
}