
import { useLocation, useNavigate } from '@tanstack/react-router'
import {
  LuLayoutDashboard,
  LuUsers,
  LuFolderKanban,
  LuWallet,
  LuMessageSquare,
  LuUsersRound,
  LuSettings,
} from 'react-icons/lu'

const navigation = [
  { label: 'Overview', path: '/admin/', icon: LuLayoutDashboard },
  { label: 'Customers', path: '/admin/customers', icon: LuUsers },
  { label: 'Projects', path: '/admin/projects', icon: LuFolderKanban },
  { label: 'Payments', path: '/admin/payments', icon: LuWallet },
  { label: 'Requests & Support', path: '/admin/requests', icon: LuMessageSquare },
  { label: 'Team Management', path: '/admin/team', icon: LuUsersRound },
]

export default function AdminSidebar({ mobileMenuOpen = false, onClose }) {
  const location = useLocation()
  const navigate = useNavigate()
  const currentPath = location.pathname.replace(/\/+$/, '') || '/admin'

  const isActive = (path) =>
    currentPath === (path.replace(/\/+$/, '') || '/admin')

  const goTo = (path) => {
    navigate({ to: path })
    onClose?.()
  }

  return (
    <>
      <style>{`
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
          justify-content: center;
          align-items: center;
          padding: 5px 5px 25px;
          border-bottom: 1px solid rgba(255,255,255,.17);
        }

        .admin-sidebar-brand img {
          display: block;
          width: 100%;
          max-width: 190px;
          height: 68px;
          object-fit: contain;
          border-radius: 35px;
          background: #08080d;
        }

        .admin-sidebar-section {
          margin: 27px 0 10px;
          padding: 0 10px;
          color: rgba(255,255,255,.55);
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
          color: rgba(255,255,255,.78);
          text-align: left;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: background .2s, color .2s;
        }

        .admin-sidebar-link:hover {
          background: rgba(255,255,255,.1);
          color: #fff;
        }

        .admin-sidebar-link.active {
          background: var(--gold);
          color: #111;
          font-weight: 750;
        }

        .admin-sidebar-bottom {
          margin-top: auto;
          padding: 17px 8px 4px;
          border-top: 1px solid rgba(255,255,255,.17);
        }

        .admin-sidebar-user {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .admin-sidebar-avatar {
          display: grid;
          place-items: center;
          width: 38px;
          height: 38px;
          flex-shrink: 0;
          border-radius: 50%;
          background: rgba(255,255,255,.16);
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
          color: rgba(255,255,255,.62);
          font-size: 9px;
        }

        .admin-sidebar-overlay {
          display: none;
        }

        @media (max-width: 760px) {
          .admin-sidebar {
            position: fixed;
            inset: 0 auto 0 0;
            z-index: 50;
            width: 260px;
            min-height: 100dvh;
            overflow-y: auto;
            transform: translateX(-100%);
            transition: transform .25s ease;
          }

          .admin-sidebar.mobile-open {
            transform: translateX(0);
          }

          .admin-sidebar-overlay {
            position: fixed;
            inset: 0;
            z-index: 40;
            display: block;
            background: rgba(0,0,0,.5);
          }
        }
      `}</style>

      {mobileMenuOpen && (
        <div
          className="admin-sidebar-overlay"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside className={`admin-sidebar ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="admin-sidebar-brand">
          <img src="/logo/favicon.png" alt="GoldRoad U1" />
        </div>

        <div className="admin-sidebar-section">Workspace</div>

        <nav className="admin-sidebar-nav" aria-label="Administration navigation">
          {navigation.map(({ label, path, icon: Icon }) => (
            <button
              type="button"
              key={path}
              className={`admin-sidebar-link ${isActive(path) ? 'active' : ''}`}
              aria-current={isActive(path) ? 'page' : undefined}
              onClick={() => goTo(path)}
            >
              <Icon size={17} />
              {label}
            </button>
          ))}
        </nav>

        <div className="admin-sidebar-section">Configuration</div>

        <button
          type="button"
          className={`admin-sidebar-link ${isActive('/admin/settings') ? 'active' : ''}`}
          aria-current={isActive('/admin/settings') ? 'page' : undefined}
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
    </>
  )
}
