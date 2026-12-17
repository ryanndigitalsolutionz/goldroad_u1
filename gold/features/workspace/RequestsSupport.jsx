import { useState } from 'react'
import {
  LuPlus,
  LuMessageSquare,
  LuWrench,
  LuCircuitBoard,
  LuLayers,
  LuCircleHelp,
  LuX,
} from 'react-icons/lu'

const requests = [
  {
    id: 'REQ-2026-001',
    title: 'Website layout adjustment',
    type: 'Website Revision',
    project: 'Business Website Development',
    status: 'In Progress',
    date: 'December 12, 2026',
  },
  {
    id: 'REQ-2026-002',
    title: 'Domain configuration enquiry',
    type: 'General Enquiry',
    project: 'Business Website Development',
    status: 'Resolved',
    date: 'December 9, 2026',
  },
]

const requestTypes = [
  { label: 'Website Revisions', icon: LuWrench },
  { label: 'Emergency Assistance', icon: LuCircuitBoard },
  { label: 'Additional Services', icon: LuLayers },
  { label: 'Maintenance Requests', icon: LuWrench },
  { label: 'General Enquiries', icon: LuCircleHelp },
]

export default function RequestsSupport() {
  const [showForm, setShowForm] = useState(false)
  const [selectedType, setSelectedType] = useState('Website Revisions')

  return (
    <>
      <style>{`
        .workspace-requests {
          display: flex;
          flex-direction: column;
          gap: 25px;
          max-width: 1440px;
          margin: 0 auto;
        }

        .requests-heading {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 15px;
        }

        .requests-heading h2 {
          margin: 0;
          color: var(--foreground);
          font-size: 25px;
          font-weight: 700;
        }

        .requests-heading p {
          margin: 7px 0 0;
          color: var(--muted-foreground);
          font-size: 14px;
          line-height: 1.6;
        }

        [data-theme="dark"] .workspace-requests {
          --accent: #D4A017;
        }

        [data-theme="light"] .workspace-requests {
          --accent: #0D7377;
        }

        .requests-primary-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 42px;
          padding: 0 15px;
          border: 0;
          border-radius: 8px;
          background: var(--accent);
          color: white;
          font-size: 13px;
          font-weight: 650;
          cursor: pointer;
          white-space: nowrap;
        }

        .requests-list {
          display: flex;
          flex-direction: column;
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 13px;
          background: var(--card);
        }

        .requests-list-header {
          padding: 19px 20px;
          border-bottom: 1px solid var(--border);
        }

        .requests-list-header h3 {
          margin: 0;
          color: var(--card-foreground);
          font-size: 16px;
        }

        .requests-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          padding: 20px;
          border-bottom: 1px solid var(--border);
        }

        .requests-item:last-child {
          border-bottom: 0;
        }

        .requests-item-main {
          display: flex;
          align-items: flex-start;
          gap: 13px;
          min-width: 0;
        }

        .requests-item-icon {
          display: grid;
          flex-shrink: 0;
          width: 40px;
          height: 40px;
          place-items: center;
          border-radius: 10px;
          background: var(--muted);
          color: var(--foreground);
        }

        .requests-item-content {
          min-width: 0;
        }

        .requests-item-content h4 {
          margin: 0;
          color: var(--card-foreground);
          font-size: 14px;
          font-weight: 650;
        }

        .requests-item-content p {
          margin: 6px 0 0;
          color: var(--muted-foreground);
          font-size: 12px;
          line-height: 1.5;
        }

        .requests-item-reference {
          display: block;
          margin-top: 7px;
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .requests-status {
          flex-shrink: 0;
          padding: 7px 10px;
          border-radius: 30px;
          background: var(--muted);
          color: var(--accent);
          font-size: 11px;
          font-weight: 650;
        }

        .requests-empty {
          padding: 40px 20px;
          color: var(--muted-foreground);
          font-size: 13px;
          text-align: center;
        }

        .requests-form-overlay {
          position: fixed;
          inset: 0;
          z-index: 200;
          display: grid;
          place-items: center;
          padding: 20px;
          background: rgba(0, 0, 0, 0.5);
        }

        .requests-form-modal {
          width: min(520px, 100%);
          max-height: 90vh;
          overflow-y: auto;
          padding: 25px;
          border: 1px solid var(--border);
          border-radius: 15px;
          background: var(--card);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
        }

        .requests-form-header {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 23px;
        }

        .requests-form-header h3 {
          margin: 0;
          color: var(--card-foreground);
          font-size: 19px;
        }

        .requests-form-header p {
          margin: 6px 0 0;
          color: var(--muted-foreground);
          font-size: 12px;
          line-height: 1.5;
        }

        .requests-form-close {
          display: grid;
          flex-shrink: 0;
          width: 34px;
          height: 34px;
          place-items: center;
          border: 0;
          border-radius: 8px;
          background: var(--muted);
          color: var(--foreground);
          cursor: pointer;
        }

        .requests-form-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 17px;
        }

        .requests-form-field label {
          color: var(--foreground);
          font-size: 13px;
          font-weight: 600;
        }

        .requests-form-field input,
        .requests-form-field select,
        .requests-form-field textarea {
          width: 100%;
          padding: 12px;
          border: 1px solid var(--border);
          border-radius: 8px;
          outline: none;
          background: var(--background);
          color: var(--foreground);
          font: inherit;
          font-size: 13px;
        }

        .requests-form-field textarea {
          min-height: 120px;
          resize: vertical;
        }

        .requests-form-field input:focus,
        .requests-form-field select:focus,
        .requests-form-field textarea:focus {
          border-color: var(--accent);
        }

        .requests-form-submit {
          width: 100%;
          min-height: 45px;
          margin-top: 5px;
          border: 0;
          border-radius: 8px;
          background: var(--accent);
          color: white;
          font-size: 13px;
          font-weight: 650;
          cursor: pointer;
        }

        @media (max-width: 600px) {
          .requests-heading {
            flex-direction: column;
          }

          .requests-item {
            align-items: flex-start;
            flex-direction: column;
          }
        }
      `}</style>

      <main className="workspace-requests">
        <header className="requests-heading">
          <div>
            <h2>Requests & Support</h2>
            <p>
              Contact our team, request changes and follow your support requests.
            </p>
          </div>

          <button
            type="button"
            className="requests-primary-button"
            onClick={() => setShowForm(true)}
          >
            <LuPlus size={17} />
            New Request
          </button>
        </header>

        <section className="requests-list">
          <div className="requests-list-header">
            <h3>Your Requests</h3>
          </div>

          {requests.length > 0 ? (
            requests.map((request) => (
              <article className="requests-item" key={request.id}>
                <div className="requests-item-main">
                  <div className="requests-item-icon">
                    <LuMessageSquare size={19} />
                  </div>

                  <div className="requests-item-content">
                    <h4>{request.title}</h4>

                    <p>
                      {request.type} · {request.project}
                    </p>

                    <span className="requests-item-reference">
                      {request.id} · {request.date}
                    </span>
                  </div>
                </div>

                <span className="requests-status">
                  {request.status}
                </span>
              </article>
            ))
          ) : (
            <div className="requests-empty">
              You haven't submitted any requests yet.
            </div>
          )}
        </section>

        {showForm && (
          <div
            className="requests-form-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setShowForm(false)
              }
            }}
          >
            <section
              className="requests-form-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="requests-form-title"
            >
              <div className="requests-form-header">
                <div>
                  <h3 id="requests-form-title">Submit a Request</h3>
                  <p>
                    Tell us what you need. Our team will review your request.
                  </p>
                </div>

                <button
                  type="button"
                  className="requests-form-close"
                  onClick={() => setShowForm(false)}
                  aria-label="Close request form"
                >
                  <LuX size={19} />
                </button>
              </div>

              <form onSubmit={(event) => event.preventDefault()}>
                <div className="requests-form-field">
                  <label htmlFor="request-type">Request type</label>

                  <select
                    id="request-type"
                    value={selectedType}
                    onChange={(event) => setSelectedType(event.target.value)}
                  >
                    {requestTypes.map((type) => (
                      <option key={type.label} value={type.label}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="requests-form-field">
                  <label htmlFor="request-title">Request title</label>
                  <input
                    id="request-title"
                    type="text"
                    placeholder="Briefly describe your request"
                  />
                </div>

                <div className="requests-form-field">
                  <label htmlFor="request-project">Related project</label>
                  <select id="request-project">
                    <option value="">Select a project</option>
                    <option>Business Website Development</option>
                    <option>Website Maintenance</option>
                  </select>
                </div>

                <div className="requests-form-field">
                  <label htmlFor="request-description">
                    Description
                  </label>

                  <textarea
                    id="request-description"
                    placeholder="Provide the details our team needs..."
                  />
                </div>

                <button type="submit" className="requests-form-submit">
                  Submit Request
                </button>
              </form>
            </section>
          </div>
        )}
      </main>
    </>
  )
}
