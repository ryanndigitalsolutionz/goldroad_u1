import { useWorkspace } from './WorkspaceContext'
import { project, liveSite, sitePages } from './workspaceData'

function Chip({ tone = '', children }) {
  return (
    <span className={`site-chip ${tone}`}>
      <i />
      {children}
    </span>
  )
}

export default function MyWebsite() {
  const { mode } = useWorkspace()
  const developing = mode === 'dev'

  const stats = [
    ['Website address', developing ? `Reserved: ${project.domain}` : liveSite.url],
    ['Availability', developing ? 'Not live yet' : 'Online'],
    ['SSL', developing ? 'Issued at launch' : 'Valid to 3 Mar 2027'],
  ]

  return (
    <>
      <style>{`
        .site-page {
          font-family: Quicksand, system-ui, sans-serif;
          font-weight: 500;
          line-height: 1.55;
          color: var(--foreground);
        }

        .site-title {
          margin: 0 0 8px;
          font-size: clamp(28px, 4vw, 44px);
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: -0.01em;
        }

        .site-subtitle {
          margin: 0 0 20px;
          color: var(--muted-foreground);
        }

        .site-grid {
          display: grid;
          gap: 18px;
        }

        .site-stats {
          grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
          margin-bottom: 18px;
        }

        .site-panels {
          grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr));
          align-items: start;
        }

        .site-card {
          padding: 22px;
          border: 1px solid var(--border);
          border-radius: 18px;
          background: var(--card);
          color: var(--card-foreground);
          transition: border-color 200ms ease;
        }

        .site-card:hover {
          border-color: color-mix(in srgb, var(--gold) 45%, var(--border));
        }

        .site-label {
          font-size: 13px;
          font-weight: 600;
          color: var(--muted-foreground);
        }

        .site-value {
          margin-top: 2px;
          font-size: 17px;
          font-weight: 700;
          overflow-wrap: anywhere;
        }

        .site-card h2 {
          margin: 0 0 14px;
          font-size: 19px;
          font-weight: 700;
        }

        .site-list {
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .site-list li {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          padding: 13px 0;
          border-top: 1px solid var(--border);
        }

        .site-list li:first-child {
          border-top: 0;
        }

        .site-list small {
          display: block;
          color: var(--muted-foreground);
          font-family: "JetBrains Mono", ui-monospace, monospace;
          font-size: 12px;
          font-weight: 400;
        }

        .site-chip {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          flex-shrink: 0;
          padding: 5px 12px;
          border-radius: 999px;
          background: var(--muted);
          color: var(--foreground);
          font-size: 13px;
          font-weight: 600;
          white-space: nowrap;
        }

        .site-chip i {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--muted-foreground);
        }

        .site-chip.ok i { background: #2FB37A; }
        .site-chip.warn i { background: #E0A31F; }
        .site-chip.gold i { background: var(--gold); }

        @media (max-width: 520px) {
          .site-card { padding: 18px; }
          .site-list li { flex-wrap: wrap; }
        }
      `}</style>

      <div className="site-page">
        <h1 className="site-title">My Website</h1>
        <p className="site-subtitle">
          {developing
            ? 'Your website is not live yet. Here is what is being set up.'
            : 'Your live website at a glance.'}
        </p>

        <div className="site-grid site-stats">
          {stats.map(([label, value]) => (
            <div key={label} className="site-card">
              <div className="site-label">{label}</div>
              <div className="site-value">{value}</div>
            </div>
          ))}
        </div>

        <div className="site-grid site-panels">
          <div className="site-card">
            <h2>Pages and features</h2>
            <ul className="site-list">
              {sitePages.map(([name, note], index) => (
                <li key={name}>
                  <span>
                    {name}
                    {note && <small>{note}</small>}
                  </span>

                  {developing ? (
                    index === 0 ? (
                      <Chip tone="gold">In design</Chip>
                    ) : (
                      <Chip>Planned</Chip>
                    )
                  ) : (
                    <Chip tone="ok">Live</Chip>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="site-card">
            <h2>Domain, hosting and maintenance</h2>
            <ul className="site-list">
              {developing ? (
                <>
                  <li><span>Domain</span><Chip tone="ok">Registered</Chip></li>
                  <li><span>Hosting</span><Chip>Set up at launch</Chip></li>
                  <li><span>Maintenance</span><Chip>Starts after launch</Chip></li>
                </>
              ) : (
                <>
                  <li>
                    <span>Domain<small>Renews {liveSite.renewal}</small></span>
                    <Chip tone="warn">Renewal due</Chip>
                  </li>
                  <li>
                    <span>Hosting<small>Standard plan · renews {liveSite.renewal}</small></span>
                    <Chip tone="ok">Active</Chip>
                  </li>
                  <li>
                    <span>Maintenance<small>Next: {liveSite.maintenance}</small></span>
                    <Chip tone="ok">Scheduled</Chip>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}