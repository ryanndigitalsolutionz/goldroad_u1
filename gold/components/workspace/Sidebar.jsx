
import { Link, useRouterState } from '@tanstack/react-router'
import {
  LuLayoutDashboard,
  LuFolder,
  LuCreditCard,
  LuMessageCircle,
  LuSettings,
} from 'react-icons/lu'

const navigation = [
  {
    label: 'Overview',
    path: '/workspace',
    icon: LuLayoutDashboard,
    exact: true,
  },
  {
    label: 'My Projects',
    path: '/workspace/projects',
    icon: LuFolder,
  },
  {
    label: 'Payments',
    path: '/workspace/payments',
    icon: LuCreditCard,
  },
  {
    label: 'Requests & Support',
    path: '/workspace/requests',
    icon: LuMessageCircle,
  },
]

export default function Sidebar({ customer = {} }) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })

  const displayName = customer.name || 'Your Account'
  const customerId = customer.id || 'Customer workspace'

  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')

  const isActive = (item) => {
    if (item.exact) {
      return pathname === item.path || pathname === `${item.path}/`
    }

    return pathname === item.path || pathname.startsWith(`${item.path}/`)
  }

  const settingsActive =
    pathname === '/workspace/settings' ||
    pathname.startsWith('/workspace/settings/')

  return (
    <>
      <style>{`
        .workspace-sidebar {
          position: sticky;
          top: 0;
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
          width: 260px;
          height: 100vh;
          min-height: 0;
          padding: 22px 15px 17px;
          overflow-y: auto;
          background: var(--sidebar-background);
          color: var(--sidebar-foreground);
          transition: background 200ms ease, color 200ms ease;
        }

        [data-theme="light"] .workspace-sidebar {
          --sidebar-background: #D8BC7A;
          --sidebar-foreground: #17150F;
          --sidebar-muted: rgba(23, 21, 15, 0.65);
          --sidebar-hover: rgba(23, 21, 15, 0.09);
          --sidebar-active: rgba(23, 21, 15, 0.14);
          --sidebar-divider: rgba(23, 21, 15, 0.18);
        }

        [data-theme="dark"] .workspace-sidebar {
          --sidebar-background: #0D7377;
          --sidebar-foreground: #FFFFFF;
          --sidebar-muted: rgba(255, 255, 255, 0.68);
          --sidebar-hover: rgba(255, 255, 255, 0.09);
          --sidebar-active: rgba(255, 255, 255, 0.16);
          --sidebar-divider: rgba(255, 255, 255, 0.2);
        }

        .workspace-sidebar-brand {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 3px 5px 25px;
          border-bottom: 1px solid var(--sidebar-divider);
        }

        .workspace-sidebar-brand img {
          display: block;
          width: 100%;
          max-width: 230px;
          height: 76px;
          object-fit: contain;
          border-radius: 999px;
        }

        .workspace-sidebar-navigation {
          display: flex;
          flex-direction: column;
          gap: 7px;
          padding-top: 25px;
        }

        .workspace-sidebar-link {
          display: flex;
          align-items: center;
          gap: 13px;
          width: 100%;
          min-height: 47px;
          padding: 0 13px;
          border: 0;
          border-radius: 9px;
          background: transparent;
          color: var(--sidebar-foreground);
          font-family: inherit;
          font-size: 14px;
          font-weight: 550;
          text-align: left;
          text-decoration: none;
          transition: background 160ms ease, color 160ms ease;
        }

        .workspace-sidebar-link:hover {
          background: var(--sidebar-hover);
        }

        .workspace-sidebar-link.active {
          background: var(--sidebar-active);
          font-weight: 700;
        }

        .workspace-sidebar-link svg {
          flex-shrink: 0;
        }

        .workspace-sidebar-bottom {
          margin-top: auto;
          padding-top: 15px;
          border-top: 1px solid var(--sidebar-divider);
        }

        .workspace-sidebar-customer {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          padding: 12px 9px 5px;
        }

        .workspace-sidebar-avatar {
          display: grid;
          place-items: center;
          width: 39px;
          height: 39px;
          flex-shrink: 0;
          border: 1px solid var(--sidebar-divider);
          border-radius: 50%;
          background: var(--sidebar-hover);
          color: var(--sidebar-foreground);
          font-size: 12px;
          font-weight: 750;
        }

        .workspace-sidebar-customer-info {
          min-width: 0;
        }

        .workspace-sidebar-customer-info strong {
          display: block;
          overflow: hidden;
          color: var(--sidebar-foreground);
          font-size: 12px;
          font-weight: 700;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .workspace-sidebar-customer-info span {
          display: block;
          margin-top: 4px;
          overflow: hidden;
          color: var(--sidebar-muted);
          font-size: 10px;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        @media (max-width: 640px) {
          .workspace-sidebar {
            width: 215px;
            padding: 18px 11px 14px;
          }

          .workspace-sidebar-brand {
            padding: 3px 2px 20px;
          }

          .workspace-sidebar-brand img {
            height: 65px;
          }

          .workspace-sidebar-navigation {
            padding-top: 20px;
          }

          .workspace-sidebar-link {
            gap: 10px;
            padding: 0 10px;
            font-size: 13px;
          }
        }
      `}</style>

      <aside className="workspace-sidebar">
        <div className="workspace-sidebar-brand">
          <img
            src="/logo/favicon.png"
            alt="GoldRoad U1"
          />
        </div>

        <nav
          className="workspace-sidebar-navigation"
          aria-label="Customer navigation"
        >
          {navigation.map((item) => {
            const Icon = item.icon
            const active = isActive(item)

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`workspace-sidebar-link ${active ? 'active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                <Icon size={20} strokeWidth={1.8} />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="workspace-sidebar-bottom">
          <Link
            to="/workspace/settings"
            className={`workspace-sidebar-link ${settingsActive ? 'active' : ''}`}
            aria-current={settingsActive ? 'page' : undefined}
          >
            <LuSettings size={20} strokeWidth={1.8} />
            <span>Account Settings</span>
          </Link>

          <div className="workspace-sidebar-customer">
            <div className="workspace-sidebar-avatar">
              {initials || 'CU'}
            </div>

            <div className="workspace-sidebar-customer-info">
              <strong>{displayName}</strong>
              <span>{customerId}</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
