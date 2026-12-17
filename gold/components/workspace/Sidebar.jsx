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

export default function Sidebar() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })

  const isActive = (item) => {
    if (item.exact) return pathname === item.path
    return pathname === item.path || pathname.startsWith(`${item.path}/`)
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
          width: 260px;
          height: 100vh;
          padding: 25px 17px 18px;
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
          flex-direction: column;
          gap: 5px;
          padding: 5px 12px 30px;
        }

        .workspace-sidebar-brand h2 {
          margin: 0;
          color: var(--sidebar-foreground);
          font-size: 19px;
          font-weight: 700;
          letter-spacing: -0.4px;
        }

        .workspace-sidebar-brand span {
          color: var(--sidebar-muted);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.5px;
        }

        .workspace-sidebar-navigation {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .workspace-sidebar-link {
          display: flex;
          align-items: center;
          gap: 13px;
          width: 100%;
          min-height: 47px;
          padding: 0 13px;
          border-radius: 9px;
          color: var(--sidebar-foreground);
          font-size: 14px;
          font-weight: 550;
          text-decoration: none;
          transition: background 160ms ease;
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
          padding-top: 14px;
          border-top: 1px solid var(--sidebar-divider);
        }

        @media (max-width: 640px) {
          .workspace-sidebar {
            width: 215px;
            padding: 20px 11px 14px;
          }

          .workspace-sidebar-brand {
            padding-left: 10px;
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
          <h2>GoldRoad U1</h2>
          <span>CUSTOMER WORKSPACE</span>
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
                className={`workspace-sidebar-link ${
                  active ? 'active' : ''
                }`}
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
            className={`workspace-sidebar-link ${
              pathname === '/workspace/settings' ? 'active' : ''
            }`}
            aria-current={
              pathname === '/workspace/settings' ? 'page' : undefined
            }
          >
            <LuSettings size={20} strokeWidth={1.8} />
            <span>Account Settings</span>
          </Link>
        </div>
      </aside>
    </>
  )
}
