import { useState } from 'react'
import {
  LuFolderKanban,
  LuGlobe,
  LuArrowUpRight,
  LuCalendarDays,
  LuCheck,
  LuCircleDot,
  LuClock,
  LuWrench,
} from 'react-icons/lu'

const projects = [
  {
    id: 'GRU-2026-001',
    name: 'Business Website Development',
    description: 'Design and development of a professional business website.',
    type: 'Website Development',
    status: 'In Development',
    progress: 65,
    start: 'December 2, 2026',
    delivery: 'December 28, 2026',
    services: ['Website Design', 'Hosting', 'Domain Registration', 'SSL'],
    milestones: [
      ['Project Description', 'completed'],
      ['Assessment', 'completed'],
      ['Agreement', 'completed'],
      ['Initial Payment', 'completed'],
      ['Design', 'completed'],
      ['Development', 'current'],
      ['Testing & Quality Assurance', 'upcoming'],
      ['Customer Review', 'upcoming'],
      ['Final Delivery', 'upcoming'],
    ],
  },
  {
    id: 'GRU-2026-002',
    name: 'Website Maintenance',
    description: 'Ongoing website maintenance and technical support.',
    type: 'Maintenance',
    status: 'Active',
    progress: 100,
    start: 'November 15, 2026',
    delivery: 'Ongoing',
    services: ['Website Maintenance', 'SSL Monitoring', 'Technical Support'],
    milestones: [
      ['Project Description', 'completed'],
      ['Assessment', 'completed'],
      ['Agreement', 'completed'],
      ['Maintenance Setup', 'completed'],
      ['Ongoing Maintenance', 'current'],
    ],
  },
]

const milestoneDescriptions = {
  'Project Description': 'Your project requirements were submitted.',
  Assessment: 'The team reviewed the submitted requirements.',
  Agreement: 'The project scope and terms were agreed upon.',
  'Initial Payment': 'The initial payment was received.',
  Design: 'The approved design was completed.',
  Development: 'The team is implementing the approved requirements.',
  'Testing & Quality Assurance': 'The project will undergo technical testing.',
  'Customer Review': 'You will be invited to review the completed work.',
  'Final Delivery': 'The agreed deliverables will be handed over.',
  'Maintenance Setup': 'Your maintenance arrangement was configured.',
  'Ongoing Maintenance': 'Your website is under ongoing maintenance.',
}

export default function MyProjects() {
  const [selectedProject, setSelectedProject] = useState(projects[0])
  const [showTimeline, setShowTimeline] = useState(true)

  return (
    <>
      <style>{`
        .my-projects {
          display: flex;
          flex-direction: column;
          gap: 25px;
          max-width: 1440px;
          margin: 0 auto;
        }

        .mp-heading h2 {
          margin: 0;
          color: var(--foreground);
          font-size: 25px;
          font-weight: 700;
        }

        .mp-heading p {
          margin: 7px 0 0;
          color: var(--muted-foreground);
          font-size: 14px;
          line-height: 1.6;
        }

        .mp-project-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .mp-project-card,
        .mp-detail-card {
          border: 1px solid var(--border);
          border-radius: 13px;
          background: var(--card);
        }

        .mp-project-card {
          padding: 19px;
          cursor: pointer;
          transition: border-color 160ms ease;
        }

        .mp-project-card:hover,
        .mp-project-card.selected {
          border-color: var(--accent);
        }

        [data-theme="dark"] .my-projects {
          --accent: #D4A017;
        }

        [data-theme="light"] .my-projects {
          --accent: #0D7377;
        }

        .mp-project-card-top {
          display: flex;
          justify-content: space-between;
          gap: 12px;
        }

        .mp-project-icon {
          display: grid;
          width: 40px;
          height: 40px;
          place-items: center;
          border-radius: 10px;
          background: var(--muted);
          color: var(--foreground);
        }

        .mp-status {
          align-self: flex-start;
          padding: 6px 10px;
          border-radius: 30px;
          background: var(--muted);
          color: var(--accent);
          font-size: 11px;
          font-weight: 650;
        }

        .mp-project-card h3 {
          margin: 17px 0 6px;
          color: var(--card-foreground);
          font-size: 16px;
        }

        .mp-project-card p {
          margin: 0;
          color: var(--muted-foreground);
          font-size: 12px;
          line-height: 1.6;
        }

        .mp-project-reference {
          display: block;
          margin-top: 12px;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .mp-progress {
          margin-top: 17px;
        }

        .mp-progress-top {
          display: flex;
          justify-content: space-between;
          margin-bottom: 8px;
          color: var(--muted-foreground);
          font-size: 12px;
        }

        .mp-progress-top strong {
          color: var(--foreground);
        }

        .mp-progress-track {
          height: 7px;
          overflow: hidden;
          border-radius: 20px;
          background: var(--muted);
        }

        .mp-progress-fill {
          height: 100%;
          border-radius: inherit;
          background: var(--accent);
        }

        .mp-detail-card {
          padding: 23px;
        }

        .mp-detail-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 15px;
          flex-wrap: wrap;
        }

        .mp-detail-heading h3 {
          margin: 0;
          color: var(--card-foreground);
          font-size: 19px;
        }

        .mp-detail-heading p {
          margin: 6px 0 0;
          color: var(--muted-foreground);
          font-size: 12px;
        }

        .mp-section-title {
          margin: 25px 0 15px;
          color: var(--foreground);
          font-size: 15px;
          font-weight: 650;
        }

        .mp-service-list {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
        }

        .mp-service-tag {
          padding: 8px 11px;
          border: 1px solid var(--border);
          border-radius: 7px;
          color: var(--muted-foreground);
          font-size: 12px;
        }

        .mp-timeline {
          display: flex;
          flex-direction: column;
        }

        .mp-milestone {
          position: relative;
          display: flex;
          gap: 15px;
          min-height: 76px;
        }

        .mp-milestone:not(:last-child)::before {
          position: absolute;
          top: 25px;
          bottom: -1px;
          left: 10px;
          width: 1px;
          background: var(--border);
          content: '';
        }

        .mp-milestone-marker {
          position: relative;
          z-index: 1;
          display: grid;
          flex-shrink: 0;
          width: 21px;
          height: 21px;
          place-items: center;
          border: 1px solid var(--border);
          border-radius: 50%;
          background: var(--card);
          color: var(--muted-foreground);
        }

        .mp-milestone.completed .mp-milestone-marker {
          border-color: var(--accent);
          background: var(--accent);
          color: white;
        }

        .mp-milestone.current .mp-milestone-marker {
          border: 2px solid var(--accent);
          color: var(--accent);
        }

        .mp-milestone-content {
          padding-bottom: 23px;
        }

        .mp-milestone-content h4 {
          margin: 1px 0 5px;
          color: var(--foreground);
          font-size: 13px;
          font-weight: 650;
        }

        .mp-milestone-content p {
          margin: 0;
          color: var(--muted-foreground);
          font-size: 12px;
          line-height: 1.5;
        }

        .mp-timeline-toggle {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 0;
          border: 0;
          background: transparent;
          color: var(--foreground);
          font-size: 15px;
          font-weight: 650;
          text-align: left;
          cursor: pointer;
        }

        .mp-project-meta {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
          margin-top: 20px;
          padding-top: 20px;
          border-top: 1px solid var(--border);
        }

        .mp-meta-label {
          display: block;
          margin-bottom: 6px;
          color: var(--muted-foreground);
          font-size: 12px;
        }

        .mp-meta-value {
          color: var(--card-foreground);
          font-size: 13px;
          font-weight: 600;
        }

        @media (max-width: 750px) {
          .mp-project-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 500px) {
          .mp-detail-card {
            padding: 17px;
          }
        }
      `}</style>

      <main className="my-projects">
        <header className="mp-heading">
          <h2>My Projects</h2>
          <p>View your projects, approved services and delivery progress.</p>
        </header>

        <section className="mp-project-grid">
          {projects.map((project) => (
            <article
              key={project.id}
              className={`mp-project-card ${
                selectedProject.id === project.id ? 'selected' : ''
              }`}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  setSelectedProject(project)
                }
              }}
              role="button"
              tabIndex={0}
              aria-pressed={selectedProject.id === project.id}
            >
              <div className="mp-project-card-top">
                <div className="mp-project-icon">
                  {project.type === 'Maintenance' ? (
                    <LuWrench size={20} />
                  ) : (
                    <LuGlobe size={20} />
                  )}
                </div>

                <span className="mp-status">{project.status}</span>
              </div>

              <h3>{project.name}</h3>
              <p>{project.description}</p>

              <span className="mp-project-reference">
                Reference: {project.id}
              </span>

              <div className="mp-progress">
                <div className="mp-progress-top">
                  <span>Progress</span>
                  <strong>{project.progress}%</strong>
                </div>

                <div className="mp-progress-track">
                  <div
                    className="mp-progress-fill"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="mp-detail-card">
          <div className="mp-detail-heading">
            <div>
              <h3>{selectedProject.name}</h3>
              <p>{selectedProject.id}</p>
            </div>

            <span className="mp-status">{selectedProject.status}</span>
          </div>

          <div className="mp-project-meta">
            <div>
              <span className="mp-meta-label">Project started</span>
              <span className="mp-meta-value">{selectedProject.start}</span>
            </div>

            <div>
              <span className="mp-meta-label">Expected completion</span>
              <span className="mp-meta-value">{selectedProject.delivery}</span>
            </div>
          </div>

          <h4 className="mp-section-title">Assigned Services</h4>

          <div className="mp-service-list">
            {selectedProject.services.map((service) => (
              <span className="mp-service-tag" key={service}>
                {service}
              </span>
            ))}
          </div>

          <div style={{ marginTop: 28 }}>
            <button
              type="button"
              className="mp-timeline-toggle"
              onClick={() => setShowTimeline(!showTimeline)}
              aria-expanded={showTimeline}
            >
              <span>Project Progress Timeline</span>
              <LuArrowUpRight size={19} />
            </button>

            {showTimeline && (
              <div className="mp-timeline" style={{ marginTop: 24 }}>
                {selectedProject.milestones.map(([name, status]) => (
                  <div className={`mp-milestone ${status}`} key={name}>
                    <div className="mp-milestone-marker">
                      {status === 'completed' ? (
                        <LuCheck size={13} />
                      ) : status === 'current' ? (
                        <LuCircleDot size={11} />
                      ) : (
                        <LuClock size={11} />
                      )}
                    </div>

                    <div className="mp-milestone-content">
                      <h4>{name}</h4>
                      <p>{milestoneDescriptions[name]}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  )
}
