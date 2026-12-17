import { Outlet } from '@tanstack/react-router'
import Sidebar from '../../components/workspace/Sidebar'
import Navbar from '../../components/workspace/Navbar'

export default function Workspace() {
  return (
    <>
      <style>{`
        .goldroad-workspace {
          display: flex;
          width: 100%;
          min-height: 100vh;
          overflow: clip;
          background: var(--background);
        }

        .goldroad-workspace-main {
          display: flex;
          flex: 1;
          flex-direction: column;
          min-width: 0;
          min-height: 100vh;
        }

        .goldroad-workspace-content {
          flex: 1;
          width: 100%;
          min-width: 0;
          padding: 30px;
          background: var(--background);
        }

        @media (max-width: 640px) {
          .goldroad-workspace-content {
            padding: 20px 15px;
          }
        }
      `}</style>

      <div className="goldroad-workspace">
        <Sidebar />

        <div className="goldroad-workspace-main">
          <Navbar />

          <main className="goldroad-workspace-content">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  )
}
