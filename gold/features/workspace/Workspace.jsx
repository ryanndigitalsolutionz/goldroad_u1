import { createContext, useContext, useState } from 'react'
import { Outlet, useRouterState } from '@tanstack/react-router'
import Sidebar from '../../components/workspace/Sidebar'
import Navbar from '../../components/workspace/Navbar'
import ProjectSwitch from '../../components/workspace/ProjectSwitch'

const ProjectContext = createContext(null)

export function useProjectContext() {
  const context = useContext(ProjectContext)

  if (!context) {
    throw new Error(
      'useProjectContext must be used inside the Workspace component.'
    )
  }

  return context
}

export default function Workspace() {
  const [projectContext, setProjectContext] = useState('development')

  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })

  const showProjectSwitch = [
    '/workspace',
    '/workspace/',
    '/workspace/projects',
    '/workspace/payments',
  ].includes(pathname)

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

        .goldroad-workspace-switch-row {
          display: flex;
          align-items: center;
          width: 100%;
          min-width: 0;
          padding: 14px 30px 0;
          background: var(--background);
        }

        .goldroad-workspace-content {
          flex: 1;
          width: 100%;
          min-width: 0;
          padding: 30px;
          background: var(--background);
        }

        .goldroad-workspace-switch-row + .goldroad-workspace-content {
          padding-top: 22px;
        }

        @media (max-width: 640px) {
          .goldroad-workspace-switch-row {
            padding: 12px 15px 0;
          }

          .goldroad-workspace-content {
            padding: 20px 15px;
          }

          .goldroad-workspace-switch-row + .goldroad-workspace-content {
            padding-top: 18px;
          }
        }
      `}</style>

      <ProjectContext.Provider
        value={{
          projectContext,
          setProjectContext,
        }}
      >
        <div className="goldroad-workspace">
          <Sidebar />

          <div className="goldroad-workspace-main">
            <Navbar />

            {showProjectSwitch && (
              <div className="goldroad-workspace-switch-row">
                <ProjectSwitch
                  value={projectContext}
                  onChange={setProjectContext}
                />
              </div>
            )}

            <main className="goldroad-workspace-content">
              <Outlet />
            </main>
          </div>
        </div>
      </ProjectContext.Provider>
    </>
  )
}
