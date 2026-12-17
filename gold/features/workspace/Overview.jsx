import {
  LuFolderKanban,
  LuCreditCard,
  LuCalendarDays,
  LuClock3,
  LuArrowUpRight,
  LuCheck,
  LuCircleDot,
  LuMessageSquare,
  LuClipboardCheck,
} from 'react-icons/lu'

export default function Overview() {
  const project = {
    name: 'Website Development',
    reference: 'GRU-2026-001',
    status: 'In Development',
    progress: 45,
    milestone: 'Frontend Development',
    delivery: 'December 28, 2026',
    paid: 'KES 15,000',
    outstanding: 'KES 20,000',
  }

  const updates = [
    {
      title: 'Frontend development started',
      description: 'The team has started implementing the approved designs.',
      date: 'Recent update',
    },
    {
      title: 'Design approved',
      description: 'Your website design has been approved.',
      date: 'Previous update',
    },
  ]

  const actions = [
    {
      title: 'Review project requirements',
      description: 'Confirm that the submitted requirements are accurate.',
      icon: LuClipboardCheck,
    },
    {
      title: 'Respond to the team',
      description: 'There is a pending discussion about your project.',
      icon: LuMessageSquare,
    },
  ]

  return (
    <>
      <style>{`
        .workspace-overview {
          display: flex;
          flex-direction: column;
          gap: 27px;
          max-width: 1440px;
          margin: 0 auto;
        }

        .overview-welcome h2 {
          margin: 0;
          color: var(--foreground);
          font-size: clamp(23px, 3vw, 30px);
          font-weight: 700;
          letter-spacing: -0.8px;
        }

        .overview-welcome p {
          margin: 8px 0 0;
          color: var(--muted-foreground);
          font-size: 14px;
          line-height: 1.6;
        }

        .overview-section-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 15px;
        }

        .overview-section-heading h3 {
          margin: 0;
          color: var(--foreground);
          font-size: 17px;
          font-weight: 650;
        }

        .overview-project-card,
        .overview-info-card {
          border: 1px solid var(--border);
          border-radius: 13px;
          background: var(--card);
        }

        .overview-project-card {
          padding: 23px;
        }

        .overview-project-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 20px;
        }

        .overview-project-name {
          margin: 0;
          color: var(--card-foreground);
          font-size: 19px;
          font-weight: 650;
        }

        .overview-project-reference {
          display: block;
          margin-top: 6px;
          color: var(--muted-foreground);
          font-size: 12px;
        }

        .overview-project-status {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 7px 11px;
          border-radius: 30px;
          background: rgba(13, 115, 119, 0.12);
          color: #0D7377;
          font-size: 12px;
          font-weight: 650;
          white-space: nowrap;
        }

        [data-theme="dark"] .overview-project-status {
          background: rgba(212, 160, 23, 0.12);
          color: #D4A017;
        }

        .overview-project-progress {
          margin-top: 28px;
        }

        .overview-progress-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 11px;
        }

        .overview-progress-heading span:first-child {
          color: var(--muted-foreground);
          font-size: 13px;
        }

        .overview-progress-value {
          color: var(--foreground);
          font-size: 14px;
          font-weight: 700;
        }

        .overview-progress-track {
          height: 9px;
          overflow: hidden;
          border-radius: 20px;
          background: var(--muted);
        }

        .overview-progress-fill {
          height: 100%;
          border-radius: inherit;
          background: linear-gradient(90deg, #0D7377, #D4A017);
          transition: width 300ms ease;
        }

        .overview-project-details {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
          margin-top: 25px;
          padding-top: 20px;
          border-top: 1px solid var(--border);
        }

        .overview-detail-label {
          display: block;
          margin-bottom: 7px;
          color: var(--muted-foreground);
          font-size: 12px;
        }

        .overview-detail-value {
          color: var(--card-foreground);
          font-size: 13px;
          font-weight: 650;
        }

        .overview-summary-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 17px;
        }

        .overview-info-card {
          padding: 20px;
        }

        .overview-info-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
        }

        .overview-info-icon {
          display: grid;
          width: 40px;
          height: 40px;
          place-items: center;
          border-radius: 10px;
          background: var(--muted);
          color: var(--foreground);
        }

        .overview-info-label {
          margin: 17px 0 7px;
          color: var(--muted-foreground);
          font-size: 13px;
        }

        .overview-info-value {
          margin: 0;
          color: var(--card-foreground);
          font-size: 23px;
          font-weight: 700;
        }

        .overview-info-description {
          margin: 7px 0 0;
          color: var(--muted-foreground);
          font-size: 12px;
        }

        .overview-bottom-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 20px;
        }

        .overview-list-card {
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 13px;
          background: var(--card);
        }

        .overview-list-header {
          padding: 19px 20px;
          border-bottom: 1px solid var(--border);
        }

        .overview-list-header h3 {
          margin: 0;
          color: var(--card-foreground);
          font-size: 15px;
          font-weight: 650;
        }

        .overview-list-item {
          display: flex;
          align-items: flex-start;
          gap: 13px;
          padding: 17px 20px;
          border-bottom: 1px solid var(--border);
        }

        .overview-list-item:last-child {
          border-bottom: 0;
        }

        .overview-list-icon {
          display: grid;
          flex-shrink: 0;
          width: 34px;
          height: 34px;
          place-items: center;
          border-radius: 9px;
          background: var(--muted);
          color: var(--foreground);
        }

        .overview-list-content {
          min-width: 0;
        }

        .overview-list-content h4 {
          margin: 0;
          color: var(--card-foreground);
          font-size: 13px;
          font-weight: 650;
        }

        .overview-list-content p {
          margin: 5px 0 0;
          color: var(--muted-foreground);
          font-size: 12px;
          line-height: 1.55;
        }

        .overview-list-date {
          display: block;
          margin-top: 7px;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .overview-empty {
          padding: 25px 20px;
          color: var(--muted-foreground);
          font-size: 13px;
          text-align: center;
        }

        @media (max-width: 900px) {
          .overview-bottom-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .overview-project-top {
            flex-direction: column;
          }

          .overview-project-details {
            grid-template-columns: 1fr;
            gap: 17px;
          }

          .overview-summary-grid {
            grid-template-columns: 1fr;
          }

          .overview-project-card {
            padding: 18px;
          }
        }
      `}</style>

      <div className="workspace-overview">
        <section className="overview-welcome">
          <h2>Welcome back!</h2>
          <p>
            Here's an overview of your projects and what's happening
            with GoldRoad U1.
          </p>
        </section>

        <section>
          <div className="overview-section-heading">
            <h3>Active Project</h3>
          </div>

          <div className="overview-project-card">
            <div className="overview-project-top">
              <div>
                <h3 className="overview-project-name">
                  {project.name}
                </h3>

                <span className="overview-project-reference">
                  Reference: {project.reference}
                </span>
              </div>

              <span className="overview-project-status">
                <LuCircleDot size={13} />
                {project.status}
              </span>
            </div>

            <div className="overview-project-progress">
              <div className="overview-progress-heading">
                <span>Development progress</span>

                <span className="overview-progress-value">
                  {project.progress}%
                </span>
              </div>

              <div
                className="overview-progress-track"
                role="progressbar"
                aria-label="Development progress"
                aria-valuenow={project.progress}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="overview-progress-fill"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>

            <div className="overview-project-details">
              <div>
                <span className="overview-detail-label">
                  Current milestone
                </span>

                <span className="overview-detail-value">
                  {project.milestone}
                </span>
              </div>

              <div>
                <span className="overview-detail-label">
                  Expected delivery
                </span>

                <span className="overview-detail-value">
                  {project.delivery}
                </span>
              </div>

              <div>
                <span className="overview-detail-label">
                  Project reference
                </span>

                <span className="overview-detail-value">
                  {project.reference}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="overview-section-heading">
            <h3>Payment Summary</h3>
          </div>

          <div className="overview-summary-grid">
            <article className="overview-info-card">
              <div className="overview-info-top">
                <div className="overview-info-icon">
                  <LuCreditCard size={20} />
                </div>
              </div>

              <p className="overview-info-label">Amount paid</p>

              <h3 className="overview-info-value">
                {project.paid}
              </h3>

              <p className="overview-info-description">
                Payments received for this project
              </p>
            </article>

            <article className="overview-info-card">
              <div className="overview-info-top">
                <div className="overview-info-icon">
                  <LuCalendarDays size={20} />
                </div>
              </div>

              <p className="overview-info-label">
                Outstanding balance
              </p>

              <h3 className="overview-info-value">
                {project.outstanding}
              </h3>

              <p className="overview-info-description">
                Remaining agreed project balance
              </p>
            </article>
          </div>
        </section>

        <section className="overview-bottom-grid">
          <div>
            <div className="overview-section-heading">
              <h3>Recent Team Updates</h3>
            </div>

            <div className="overview-list-card">
              {updates.length > 0 ? (
                updates.map((update, index) => (
                  <article className="overview-list-item" key={index}>
                    <div className="overview-list-icon">
                      <LuFolderKanban size={18} />
                    </div>

                    <div className="overview-list-content">
                      <h4>{update.title}</h4>
                      <p>{update.description}</p>
                      <span className="overview-list-date">
                        {update.date}
                      </span>
                    </div>
                  </article>
                ))
              ) : (
                <div className="overview-empty">
                  No team updates yet.
                </div>
              )}
            </div>
          </div>

          <div>
            <div className="overview-section-heading">
              <h3>Pending Actions</h3>
            </div>

            <div className="overview-list-card">
              {actions.length > 0 ? (
                actions.map((action, index) => {
                  const Icon = action.icon

                  return (
                    <article
                      className="overview-list-item"
                      key={index}
                    >
                      <div className="overview-list-icon">
                        <Icon size={18} />
                      </div>

                      <div className="overview-list-content">
                        <h4>{action.title}</h4>
                        <p>{action.description}</p>
                      </div>
                    </article>
                  )
                })
              ) : (
                <div className="overview-empty">
                  You're all caught up!
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
