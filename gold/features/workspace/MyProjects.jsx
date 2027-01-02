import { useState, useEffect } from 'react'
import {
  LuGlobe,
  LuFolderKanban,
  LuCheck,
  LuCircleDot,
  LuClock,
  LuWrench,
  LuShieldCheck,
  LuExternalLink,
  LuChevronDown,
  LuChevronUp,
} from 'react-icons/lu'
import { useProjectContext } from './Workspace'

const developmentProjects = [
  {
    id: 'GRU-2026-0142',
    name: 'Kamau & Sons Hardware — Online Store',
    description: 'An online store with product catalogue, M-Pesa checkout and an admin area for stock updates.',
    status: 'In Development',
    progress: 55,
    start: 'November 3, 2026',
    delivery: 'January 29, 2027',
    services: [
      'Website Design & Hosting',
      'Domain Registration & Hosting',
      'SSL Certificates',
      'Payment Microservices',
    ],
    milestones: [
      ['Project description', 'completed'],
      ['Assessment', 'completed'],
      ['Agreement', 'completed'],
      ['Initial payment', 'completed'],
      ['Design', 'current'],
      ['Development', 'upcoming'],
      ['Testing & Quality Assurance', 'upcoming'],
      ['Customer review', 'upcoming'],
      ['Final delivery', 'upcoming'],
    ],
  },
  {
    id: 'GRU-2026-0161',
    name: 'Personal Brand Website',
    description: 'A professional website showcasing services, experience and portfolio work.',
    status: 'In Development',
    progress: 25,
    start: 'December 10, 2026',
    delivery: 'February 15, 2027',
    services: [
      'Website Design & Hosting',
      'Domain Registration & Hosting',
    ],
    milestones: [
      ['Project description', 'completed'],
      ['Assessment', 'completed'],
      ['Agreement', 'completed'],
      ['Initial payment', 'completed'],
      ['Design', 'current'],
      ['Development', 'upcoming'],
      ['Testing & Quality Assurance', 'upcoming'],
      ['Customer review', 'upcoming'],
      ['Final delivery', 'upcoming'],
    ],
  },
]

const existingProjects = [
  {
    id: 'GRU-2026-0108',
    name: 'Anika Initiative — Organisation Website',
    description: 'An operational organisation website with ongoing technical maintenance.',
    status: 'Active',
    progress: 100,
    start: 'November 15, 2026',
    delivery: 'Ongoing',
    services: [
      'Website Maintenance',
      'SSL Monitoring',
      'Technical Support',
    ],
    websiteUrl: 'https://anikainitiative.com',
    milestones: [
      ['Project description', 'completed'],
      ['Assessment', 'completed'],
      ['Agreement', 'completed'],
      ['Initial payment', 'completed'],
      ['Website handover', 'completed'],
      ['Maintenance activation', 'completed'],
      ['Ongoing maintenance', 'current'],
    ],
  },
  {
    id: 'GRU-2026-0117',
    name: 'Business Website — Maintenance',
    description: 'Ongoing website updates, security checks and technical assistance.',
    status: 'Active',
    progress: 100,
    start: 'December 1, 2026',
    delivery: 'Ongoing',
    services: [
      'Website Maintenance',
      'SSL Certificates',
      'Digital Automation',
    ],
    websiteUrl: 'https://example.com',
    milestones: [
      ['Project description', 'completed'],
      ['Assessment', 'completed'],
      ['Agreement', 'completed'],
      ['Initial payment', 'completed'],
      ['Maintenance setup', 'completed'],
      ['Ongoing maintenance', 'current'],
    ],
  },
]

const descriptions = {
  'Project description': 'Your project requirements were submitted.',
  Assessment: 'The team reviewed the submitted requirements.',
  Agreement: 'The project scope and terms were agreed upon.',
  'Initial payment': 'The initial payment was received and verified.',
  Design: 'The approved design is being prepared.',
  Development: 'The team is implementing the approved requirements.',
  'Testing & Quality Assurance': 'The project will undergo technical testing.',
  'Customer review': 'You will be invited to review the completed work.',
  'Final delivery': 'The agreed deliverables will be handed over.',
  'Website handover': 'Your website was handed over.',
  'Maintenance activation': 'Your maintenance arrangement was activated.',
  'Maintenance setup': 'Your maintenance service was configured.',
  'Ongoing maintenance': 'Your website is under ongoing maintenance.',
}

export default function MyProjects() {
  const { projectContext } = useProjectContext()
  const isExisting = projectContext === 'existing'
  const projects = isExisting ? existingProjects : developmentProjects

  const [selectedProjectId, setSelectedProjectId] = useState(projects[0].id)
  const [showTimeline, setShowTimeline] = useState(true)

  useEffect(() => {
    setSelectedProjectId(projects[0].id)
    setShowTimeline(true)
  }, [projectContext])

  const selectedProject =
    projects.find((project) => project.id === selectedProjectId) || projects[0]

  return (
    <>
      <style>{`
        .my-projects {
          display: flex;
          flex-direction: column;
          gap: 24px;
          max-width: 1440px;
          margin: 0 auto;
        }

        .mp-heading h2 {
          margin: 0;
          color: var(--foreground);
          font-size: 27px;
          font-weight: 700;
          letter-spacing: -.7px;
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
          border-radius: 15px;
          background: var(--card);
        }

        .mp-project-card {
          display: block;
          width: 100%;
          padding: 20px;
          color: inherit;
          text-align: left;
          cursor: pointer;
          transition: border-color 160ms ease, background 160ms ease;
        }

        .mp-project-card:hover {
          border-color: var(--teal);
        }

        .mp-project-card.selected {
          border-color: var(--gold);
          background: color-mix(in srgb, var(--card) 94%, var(--gold));
        }

        .mp-project-card:focus-visible,
        .mp-timeline-toggle:focus-visible {
          outline: 2px solid var(--gold);
          outline-offset: 3px;
        }

        .mp-project-card-top {
          display: flex;
          justify-content: space-between;
          gap: 12px;
        }

        .mp-project-icon {
          display: grid;
          width: 42px;
          height: 42px;
          place-items: center;
          border-radius: 11px;
          background: var(--muted);
          color: var(--foreground);
        }

        .mp-status {
          align-self: flex-start;
          padding: 7px 11px;
          border-radius: 30px;
          background: var(--muted);
          color: var(--gold);
          font-size: 11px;
          font-weight: 650;
        }

        .mp-project-card h3 {
          margin: 17px 0 7px;
          color: var(--card-foreground);
          font-size: 16px;
          line-height: 1.4;
        }

        .mp-project-card p {
          margin: 0;
          color: var(--muted-foreground);
          font-size: 12px;
          line-height: 1.6;
        }

        .mp-project-reference {
          display: block;
          margin-top: 13px;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .mp-progress {
          margin-top: 18px;
        }

        .mp-progress-top {
          display: flex;
          justify-content: space-between;
          margin-bottom: 9px;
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
          background: var(--teal);
        }

        .mp-detail-card {
          padding: 25px;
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
          font-size: 20px;
          line-height: 1.4;
        }

        .mp-detail-heading p {
          margin: 6px 0 0;
          color: var(--muted-foreground);
          font-size: 12px;
        }

        .mp-project-description {
          margin: 20px 0 0;
          color: var(--card-foreground);
          font-size: 13px;
          line-height: 1.7;
        }

        .mp-project-meta {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
          margin-top: 22px;
        }

        .mp-meta-label {
          display: block;
          margin-bottom: 7px;
          color: var(--muted-foreground);
          font-size: 12px;
        }

        .mp-meta-value {
          color: var(--card-foreground);
          font-size: 14px;
          font-weight: 650;
        }

        .mp-section-title {
          margin: 28px 0 14px;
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
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 9px 12px;
          border-radius: 30px;
          background: var(--muted);
          color: var(--card-foreground);
          font-size: 12px;
        }

        .mp-service-tag::before {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--teal);
          content: '';
        }

        .mp-website-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 20px;
          color: var(--teal);
          font-size: 13px;
          font-weight: 650;
          text-decoration: none;
        }

        [data-theme="dark"] .mp-website-link {
          color: var(--gold);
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

        .mp-timeline {
          display: flex;
          flex-direction: column;
          margin-top: 25px;
        }

        .mp-milestone {
          position: relative;
          display: flex;
          gap: 15px;
          min-height: 75px;
        }

        .mp-milestone:not(:last-child)::before {
          position: absolute;
          top: 25px;
          bottom: -1px;
          left: 10px;
          width: 2px;
          background: var(--border);
          content: '';
        }

        .mp-milestone.completed:not(:last-child)::before {
          background: var(--teal);
        }

        .mp-milestone-marker {
          position: relative;
          z-index: 1;
          display: grid;
          flex-shrink: 0;
          width: 22px;
          height: 22px;
          place-items: center;
          border: 1px solid var(--border);
          border-radius: 50%;
          background: var(--card);
          color: var(--muted-foreground);
        }

        .mp-milestone.completed .mp-milestone-marker {
          border-color: var(--teal);
          background: var(--teal);
          color: white;
        }

        .mp-milestone.current .mp-milestone-marker {
          border: 2px solid var(--gold);
          color: var(--gold);
          box-shadow: 0 0 0 4px rgba(212,160,23,.12);
        }

        .mp-milestone-content {
          padding-bottom: 22px;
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

        @media (max-width: 750px) {
          .mp-project-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 500px) {
          .mp-detail-card {
            padding: 18px;
          }

          .mp-project-meta {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <main className="my-projects">
        <header className="mp-heading">
          <h2>My Projects</h2>
          <p>
            {isExisting
              ? 'View your existing websites, services and ongoing maintenance.'
              : 'View your projects, approved services and development progress.'}
          </p>
        </header>

        <section className="mp-project-grid" aria-label="Your projects">
          {projects.map((project) => {
            const selected = selectedProject.id === project.id

            return (
              <button
                type="button"
                key={project.id}
                className={`mp-project-card ${selected ? 'selected' : ''}`}
                onClick={() => setSelectedProjectId(project.id)}
                aria-pressed={selected}
              >
                <div className="mp-project-card-top">
                  <div className="mp-project-icon">
                    {isExisting ? (
                      <LuGlobe size={20} />
                    ) : (
                      <LuFolderKanban size={20} />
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
                    <span>{isExisting ? 'Service status' : 'Development progress'}</span>
                    <strong>{isExisting ? 'Active' : `${project.progress}%`}</strong>
                  </div>
                  <div className="mp-progress-track">
                    <div
                      className="mp-progress-fill"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
              </button>
            )
          })}
        </section>

        <section className="mp-detail-card">
          <div className="mp-detail-heading">
            <div>
              <h3>{selectedProject.name}</h3>
              <p>{selectedProject.id}</p>
            </div>
            <span className="mp-status">{selectedProject.status}</span>
          </div>

          <p className="mp-project-description">
            {selectedProject.description}
          </p>

          <div className="mp-project-meta">
            <div>
              <span className="mp-meta-label">
                {isExisting ? 'Service started' : 'Project started'}
              </span>
              <span className="mp-meta-value">{selectedProject.start}</span>
            </div>

            <div>
              <span className="mp-meta-label">
                {isExisting ? 'Service period' : 'Expected completion'}
              </span>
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

          {isExisting && selectedProject.websiteUrl && (
            <a
              className="mp-website-link"
              href={selectedProject.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit website <LuExternalLink size={15} />
            </a>
          )}

          <div style={{ marginTop: 30 }}>
            <button
              type="button"
              className="mp-timeline-toggle"
              onClick={() => setShowTimeline((value) => !value)}
              aria-expanded={showTimeline}
            >
              <span>
                {isExisting ? 'Service History' : 'Project Progress Timeline'}
              </span>
              {showTimeline ? (
                <LuChevronUp size={19} />
              ) : (
                <LuChevronDown size={19} />
              )}
            </button>

            {showTimeline && (
              <div className="mp-timeline">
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
                      <p>{descriptions[name] || 'Project activity recorded.'}</p>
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
