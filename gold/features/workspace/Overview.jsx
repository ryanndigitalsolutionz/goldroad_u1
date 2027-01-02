import {
  LuFolderKanban,
  LuCreditCard,
  LuCalendarDays,
  LuClock3,
  LuGlobe,
  LuCheck,
  LuCircleDot,
  LuMessageSquare,
  LuClipboardCheck,
  LuArrowUpRight,
  LuExternalLink,
  LuWrench,
  LuShieldCheck,
} from 'react-icons/lu'
import { useProjectContext } from './Workspace'

const developmentProject = {
  name: 'Kamau & Sons Hardware',
  type: 'Online Store',
  reference: 'GRU-2026-0142',
  status: 'In Development',
  paymentStatus: 'On schedule',
  websiteStatus: 'Not live yet',
  progress: 55,
  milestone: 'Design',
  stage: 5,
  delivery: 'January 29, 2027',
  paid: 'KES 72,000',
  outstanding: 'KES 108,000',
  nextPayment: 'KES 54,000',
  nextPaymentDescription: 'After design approval · Due January 8, 2027',
  milestones: [
    'Project description',
    'Assessment',
    'Agreement',
    'Initial payment',
    'Design',
    'Development',
    'Testing & Quality Assurance',
    'Customer review',
    'Final delivery',
  ],
  updates: [
    {
      title: 'Homepage and shop designs are ready for review.',
      person: 'Wanjiru',
      department: 'Design',
      date: '15 Dec · 09:42',
    },
    {
      title: 'Product catalogue structure approved internally.',
      person: 'Brian',
      department: 'Development',
      date: '09 Dec · 16:10',
    },
    {
      title: 'Initial payment received and verified.',
      person: 'Billing',
      department: 'Payments',
      date: '10 Nov · 11:03',
    },
  ],
  actions: [
    {
      title: 'Approve homepage design',
      description: 'Requested 15 Dec',
      icon: LuClipboardCheck,
    },
    {
      title: 'Approve customer order history',
      description: 'Added to requirements',
      icon: LuMessageSquare,
    },
  ],
}

const existingProject = {
  name: 'Anika Initiative',
  type: 'Organisation Website',
  reference: 'GRU-2026-0108',
  status: 'Active',
  paymentStatus: 'Up to date',
  websiteStatus: 'Live',
  progress: 100,
  milestone: 'Ongoing maintenance',
  stage: 9,
  delivery: 'Service ongoing',
  paid: 'KES 24,000',
  outstanding: 'KES 0',
  nextPayment: 'KES 24,000',
  nextPaymentDescription: 'Annual maintenance renewal · Due November 15, 2027',
  updates: [
    {
      title: 'Website security and SSL checks completed.',
      person: 'Daniel',
      department: 'Technical Support',
      date: '18 Dec · 10:15',
    },
    {
      title: 'Website performance review completed.',
      person: 'Ray',
      department: 'Maintenance',
      date: '12 Dec · 14:30',
    },
    {
      title: 'Annual maintenance service activated.',
      person: 'Billing',
      department: 'Payments',
      date: '15 Nov · 09:00',
    },
  ],
  actions: [
    {
      title: 'Review maintenance report',
      description: 'Latest technical review is available',
      icon: LuClipboardCheck,
    },
  ],
}

export default function Overview() {
  const { projectContext } = useProjectContext()

  const isExisting = projectContext === 'existing'
  const project = isExisting ? existingProject : developmentProject

  return (
    <>
      <style>{`
        .workspace-overview {
          display: flex;
          flex-direction: column;
          gap: 25px;
          max-width: 1440px;
          margin: 0 auto;
        }

        .overview-welcome {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .overview-welcome h2 {
          margin: 0;
          color: var(--foreground);
          font-size: clamp(25px, 3vw, 34px);
          font-weight: 700;
          letter-spacing: -1px;
        }

        .overview-welcome p {
          margin: 0;
          color: var(--muted-foreground);
          font-size: 14px;
          line-height: 1.6;
        }

        .overview-hero {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          min-height: 260px;
          overflow: hidden;
          padding: 38px;
          border: 1px solid rgba(212,160,23,.4);
          border-radius: 22px;
          background:
            radial-gradient(circle at 85% 50%, rgba(13,115,119,.2), transparent 35%),
            var(--card);
        }

        .overview-hero-content {
          position: relative;
          z-index: 1;
          max-width: 680px;
        }

        .overview-greeting {
          margin: 0 0 10px;
          color: var(--muted-foreground);
          font-size: 14px;
        }

        .overview-hero h2 {
          margin: 0;
          color: var(--card-foreground);
          font-size: clamp(27px, 4vw, 45px);
          line-height: 1.12;
          letter-spacing: -1.5px;
        }

        .overview-hero-subtitle {
          margin: 12px 0 20px;
          color: var(--muted-foreground);
          font-size: 14px;
          line-height: 1.6;
        }

        .overview-status-list {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
        }

        .overview-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 12px;
          border-radius: 30px;
          background: var(--muted);
          color: var(--foreground);
          font-size: 12px;
          font-weight: 600;
        }

        .overview-status-dot {
          width: 8px;
          height: 8px;
          flex-shrink: 0;
          border-radius: 50%;
          background: var(--gold);
        }

        .overview-status-dot.green {
          background: #299B70;
        }

        .overview-status-dot.neutral {
          background: var(--muted-foreground);
        }

        .overview-hero-art {
          position: relative;
          display: grid;
          flex-shrink: 0;
          width: 210px;
          height: 210px;
          place-items: center;
          color: var(--gold);
          opacity: .9;
        }

        .overview-hero-art::before,
        .overview-hero-art::after {
          position: absolute;
          inset: 10px;
          border: 1px dashed rgba(212,160,23,.45);
          border-radius: 50%;
          content: '';
          animation: overview-orbit 24s linear infinite;
        }

        .overview-hero-art::after {
          inset: 28px;
          border-color: rgba(13,115,119,.65);
          animation-direction: reverse;
          animation-duration: 17s;
        }

        .overview-hero-art svg {
          position: relative;
          z-index: 1;
        }

        @keyframes overview-orbit {
          to { transform: rotate(360deg); }
        }

        .overview-stage-card,
        .overview-info-card,
        .overview-list-card {
          border: 1px solid var(--border);
          border-radius: 17px;
          background: var(--card);
        }

        .overview-stage-card {
          padding: 25px;
        }

        .overview-stage-summary {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
          margin-bottom: 27px;
        }

        .overview-detail-label {
          display: block;
          margin-bottom: 7px;
          color: var(--muted-foreground);
          font-size: 12px;
        }

        .overview-detail-value {
          color: var(--card-foreground);
          font-size: 18px;
          font-weight: 700;
        }

        .overview-timeline {
          display: grid;
          grid-template-columns: repeat(9, minmax(0, 1fr));
          gap: 0;
        }

        .overview-timeline-step {
          position: relative;
          display: flex;
          align-items: center;
          flex-direction: column;
          gap: 9px;
          min-width: 0;
          text-align: center;
        }

        .overview-timeline-step:not(:last-child)::after {
          position: absolute;
          top: 16px;
          left: calc(50% + 17px);
          width: calc(100% - 34px);
          height: 3px;
          background: var(--border);
          content: '';
        }

        .overview-timeline-step.completed:not(:last-child)::after {
          background: var(--teal);
        }

        .overview-timeline-marker {
          position: relative;
          z-index: 1;
          display: grid;
          width: 34px;
          height: 34px;
          flex-shrink: 0;
          place-items: center;
          border: 2px solid var(--border);
          border-radius: 50%;
          background: var(--card);
          color: var(--muted-foreground);
          font-size: 11px;
          font-weight: 700;
        }

        .overview-timeline-step.completed .overview-timeline-marker {
          border-color: var(--teal);
          background: var(--teal);
          color: white;
        }

        .overview-timeline-step.current .overview-timeline-marker {
          border-color: var(--gold);
          background: var(--gold);
          color: #17150F;
          box-shadow: 0 0 0 6px rgba(212,160,23,.16);
        }

        .overview-timeline-step.current .overview-timeline-label {
          color: var(--foreground);
          font-weight: 700;
        }

        .overview-timeline-label {
          max-width: 110px;
          color: var(--muted-foreground);
          font-size: 11px;
          line-height: 1.4;
        }

        .overview-section-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 14px;
        }

        .overview-section-heading h3 {
          margin: 0;
          color: var(--foreground);
          font-size: 17px;
          font-weight: 650;
        }

        .overview-payment-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 17px;
        }

        .overview-info-card {
          padding: 21px;
        }

        .overview-info-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .overview-info-icon,
        .overview-list-icon {
          display: grid;
          width: 39px;
          height: 39px;
          flex-shrink: 0;
          place-items: center;
          border-radius: 11px;
          background: var(--muted);
          color: var(--gold);
        }

        .overview-info-label {
          margin: 17px 0 6px;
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
          line-height: 1.5;
        }

        .overview-bottom-grid {
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          gap: 18px;
        }

        .overview-list-card {
          overflow: hidden;
        }

        .overview-list-header {
          padding: 19px 21px;
          border-bottom: 1px solid var(--border);
        }

        .overview-list-header h3 {
          margin: 0;
          color: var(--card-foreground);
          font-size: 16px;
        }

        .overview-list-header p {
          margin: 6px 0 0;
          color: var(--muted-foreground);
          font-size: 12px;
        }

        .overview-update {
          display: grid;
          grid-template-columns: 165px 1fr;
          gap: 17px;
          padding: 17px 21px;
          border-bottom: 1px solid var(--border);
        }

        .overview-update:last-child {
          border-bottom: 0;
        }

        .overview-update-meta {
          padding-left: 12px;
          border-left: 3px solid var(--teal);
        }

        .overview-update-meta strong,
        .overview-update-meta span {
          display: block;
          color: var(--muted-foreground);
          font-size: 11px;
          line-height: 1.6;
        }

        .overview-update-description {
          margin: 0;
          color: var(--card-foreground);
          font-size: 13px;
          line-height: 1.6;
        }

        .overview-action {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 17px 20px;
          border-bottom: 1px solid var(--border);
        }

        .overview-action:last-child {
          border-bottom: 0;
        }

        .overview-action-content {
          min-width: 0;
          flex: 1;
        }

        .overview-action-content h4 {
          margin: 0;
          color: var(--card-foreground);
          font-size: 13px;
        }

        .overview-action-content p {
          margin: 5px 0 0;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .overview-review-label {
          color: var(--gold);
          font-size: 11px;
          font-weight: 650;
        }

        @media (max-width: 1000px) {
          .overview-hero-art {
            width: 150px;
            height: 150px;
          }

          .overview-bottom-grid {
            grid-template-columns: 1fr;
          }

          .overview-timeline {
            overflow-x: auto;
            padding: 8px 0 12px;
          }

          .overview-timeline-step {
            min-width: 90px;
          }
        }

        @media (max-width: 650px) {
          .overview-hero {
            min-height: auto;
            padding: 24px 20px;
          }

          .overview-hero-art {
            display: none;
          }

          .overview-stage-summary {
            grid-template-columns: 1fr;
            gap: 15px;
          }

          .overview-stage-card {
            padding: 19px;
          }

          .overview-payment-grid {
            grid-template-columns: 1fr;
          }

          .overview-update {
            grid-template-columns: 1fr;
            gap: 9px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .overview-hero-art::before,
          .overview-hero-art::after {
            animation: none;
          }
        }
      `}</style>

      <main className="workspace-overview">
        <section className="overview-welcome">
          <h2>Overview</h2>
          <p>Here's what's happening with your projects and GoldRoad U1.</p>
        </section>

        <section className="overview-hero">
          <div className="overview-hero-content">
            <p className="overview-greeting">Welcome back!</p>
            <h2>
              {isExisting
                ? 'Your website is in good hands.'
                : 'Your project is taking shape.'}
            </h2>
            <p className="overview-hero-subtitle">
              {project.name} — {project.type} · {project.reference}
            </p>

            <div className="overview-status-list">
              <span className="overview-status-pill">
                <span className="overview-status-dot" />
                Project: {project.status}
              </span>
              <span className="overview-status-pill">
                <span className="overview-status-dot green" />
                Payments: {project.paymentStatus}
              </span>
              <span className="overview-status-pill">
                <span className="overview-status-dot neutral" />
                Website: {project.websiteStatus}
              </span>
            </div>
          </div>

          <div className="overview-hero-art" aria-hidden="true">
            {isExisting ? (
              <LuGlobe size={75} strokeWidth={1} />
            ) : (
              <LuFolderKanban size={75} strokeWidth={1} />
            )}
          </div>
        </section>

        <section className="overview-stage-card">
          <div className="overview-stage-summary">
            <div>
              <span className="overview-detail-label">Current milestone</span>
              <span className="overview-detail-value">{project.milestone}</span>
            </div>

            <div>
              <span className="overview-detail-label">Stage</span>
              <span className="overview-detail-value">
                {isExisting ? 'Active service' : `${project.stage} of 9`}
              </span>
            </div>

            <div>
              <span className="overview-detail-label">
                {isExisting ? 'Service status' : 'Expected delivery'}
              </span>
              <span className="overview-detail-value">{project.delivery}</span>
            </div>
          </div>

          {isExisting ? (
            <div className="overview-status-list">
              <span className="overview-status-pill">
                <LuShieldCheck size={15} />
                Maintenance active
              </span>
              <span className="overview-status-pill">
                <LuCheck size={15} />
                Website operational
              </span>
            </div>
          ) : (
            <div className="overview-timeline">
              {project.milestones.map((milestone, index) => {
                const completed = index < project.stage - 1
                const current = index === project.stage - 1

                return (
                  <div
                    className={`overview-timeline-step ${
                      completed ? 'completed' : ''
                    } ${current ? 'current' : ''}`}
                    key={milestone}
                  >
                    <div className="overview-timeline-marker">
                      {completed ? <LuCheck size={15} /> : index + 1}
                    </div>
                    <span className="overview-timeline-label">
                      {milestone}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </section>

        <section>
          <div className="overview-section-heading">
            <h3>{isExisting ? 'Service & Payment Summary' : 'Payment Summary'}</h3>
          </div>

          <div className="overview-payment-grid">
            <article className="overview-info-card">
              <div className="overview-info-top">
                <div className="overview-info-icon">
                  <LuCreditCard size={19} />
                </div>
              </div>
              <p className="overview-info-label">Amount paid</p>
              <h3 className="overview-info-value">{project.paid}</h3>
              <p className="overview-info-description">
                {isExisting
                  ? 'Payments recorded for this service'
                  : 'Payments received for this project'}
              </p>
            </article>

            <article className="overview-info-card">
              <div className="overview-info-top">
                <div className="overview-info-icon">
                  {isExisting ? <LuCalendarDays size={19} /> : <LuClock3 size={19} />}
                </div>
              </div>
              <p className="overview-info-label">
                {isExisting ? 'Next renewal' : 'Outstanding balance'}
              </p>
              <h3 className="overview-info-value">
                {isExisting ? project.nextPayment : project.outstanding}
              </h3>
              <p className="overview-info-description">
                {project.nextPaymentDescription}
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
              <div className="overview-list-header">
                <h3>Latest activity</h3>
                <p>Updates shared by the GoldRoad U1 team.</p>
              </div>

              {project.updates.map((update, index) => (
                <article className="overview-update" key={index}>
                  <div className="overview-update-meta">
                    <strong>{update.date}</strong>
                    <span>{update.person} · {update.department}</span>
                  </div>
                  <p className="overview-update-description">
                    {update.title}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <div className="overview-section-heading">
              <h3>Needs Your Action</h3>
            </div>

            <div className="overview-list-card">
              <div className="overview-list-header">
                <h3>Pending customer actions</h3>
                <p>Items waiting for your attention.</p>
              </div>

              {project.actions.map((action, index) => {
                const Icon = action.icon

                return (
                  <article className="overview-action" key={index}>
                    <div className="overview-list-icon">
                      <Icon size={18} />
                    </div>
                    <div className="overview-action-content">
                      <h4>{action.title}</h4>
                      <p>{action.description}</p>
                    </div>
                    <span className="overview-review-label">Review</span>
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
