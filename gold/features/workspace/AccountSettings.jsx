import { useState } from 'react'
import {
  LuUserRound,
  LuMail,
  LuShieldCheck,
  LuBell,
  LuLock,
  LuSave,
} from 'react-icons/lu'

export default function AccountSettings() {
  const [activeSection, setActiveSection] = useState('personal')

  const [preferences, setPreferences] = useState({
    projectUpdates: true,
    paymentNotifications: true,
    supportUpdates: true,
    promotionalEmails: false,
  })

  const sections = [
    { id: 'personal', label: 'Personal Information', icon: LuUserRound },
    { id: 'contact', label: 'Contact Information', icon: LuMail },
    { id: 'security', label: 'Account Security', icon: LuShieldCheck },
    { id: 'notifications', label: 'Notifications', icon: LuBell },
  ]

  const togglePreference = (key) => {
    setPreferences((current) => ({
      ...current,
      [key]: !current[key],
    }))
  }

  return (
    <>
      <style>{`
        .workspace-settings {
          display: flex;
          flex-direction: column;
          gap: 25px;
          max-width: 1440px;
          margin: 0 auto;
        }

        .settings-heading h2 {
          margin: 0;
          color: var(--foreground);
          font-size: 25px;
          font-weight: 700;
        }

        .settings-heading p {
          margin: 7px 0 0;
          color: var(--muted-foreground);
          font-size: 14px;
          line-height: 1.6;
        }

        [data-theme="dark"] .workspace-settings {
          --accent: #D4A017;
        }

        [data-theme="light"] .workspace-settings {
          --accent: #0D7377;
        }

        .settings-layout {
          display: grid;
          grid-template-columns: 235px minmax(0, 1fr);
          align-items: start;
          gap: 20px;
        }

        .settings-navigation,
        .settings-content {
          border: 1px solid var(--border);
          border-radius: 13px;
          background: var(--card);
        }

        .settings-navigation {
          display: flex;
          flex-direction: column;
          gap: 5px;
          padding: 9px;
        }

        .settings-nav-button {
          display: flex;
          align-items: center;
          gap: 11px;
          width: 100%;
          min-height: 44px;
          padding: 0 11px;
          border: 0;
          border-radius: 8px;
          background: transparent;
          color: var(--muted-foreground);
          font-size: 12px;
          text-align: left;
          cursor: pointer;
          transition: background 160ms ease, color 160ms ease;
        }

        .settings-nav-button:hover {
          background: var(--muted);
          color: var(--foreground);
        }

        .settings-nav-button.active {
          background: var(--muted);
          color: var(--accent);
          font-weight: 650;
        }

        .settings-content {
          padding: 25px;
        }

        .settings-content-heading {
          padding-bottom: 19px;
          border-bottom: 1px solid var(--border);
        }

        .settings-content-heading h3 {
          margin: 0;
          color: var(--card-foreground);
          font-size: 17px;
          font-weight: 650;
        }

        .settings-content-heading p {
          margin: 6px 0 0;
          color: var(--muted-foreground);
          font-size: 12px;
          line-height: 1.5;
        }

        .settings-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
          margin-top: 22px;
        }

        .settings-field-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 17px;
        }

        .settings-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .settings-field label {
          color: var(--foreground);
          font-size: 12px;
          font-weight: 600;
        }

        .settings-field input {
          width: 100%;
          min-height: 43px;
          padding: 0 12px;
          border: 1px solid var(--border);
          border-radius: 8px;
          outline: none;
          background: var(--background);
          color: var(--foreground);
          font: inherit;
          font-size: 13px;
        }

        .settings-field input:focus {
          border-color: var(--accent);
        }

        .settings-field input:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .settings-field-note {
          color: var(--muted-foreground);
          font-size: 11px;
          line-height: 1.5;
        }

        .settings-save-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          align-self: flex-start;
          gap: 8px;
          min-height: 42px;
          padding: 0 17px;
          border: 0;
          border-radius: 8px;
          background: var(--accent);
          color: white;
          font-size: 12px;
          font-weight: 650;
          cursor: pointer;
        }

        .settings-preference-list {
          display: flex;
          flex-direction: column;
          margin-top: 22px;
        }

        .settings-preference {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          padding: 17px 0;
          border-bottom: 1px solid var(--border);
        }

        .settings-preference:last-child {
          border-bottom: 0;
        }

        .settings-preference h4 {
          margin: 0;
          color: var(--card-foreground);
          font-size: 13px;
          font-weight: 650;
        }

        .settings-preference p {
          margin: 5px 0 0;
          color: var(--muted-foreground);
          font-size: 11px;
          line-height: 1.5;
        }

        .settings-toggle {
          position: relative;
          flex-shrink: 0;
          width: 43px;
          height: 24px;
          border: 0;
          border-radius: 30px;
          background: var(--border);
          cursor: pointer;
          transition: background 180ms ease;
        }

        .settings-toggle.active {
          background: var(--accent);
        }

        .settings-toggle::after {
          position: absolute;
          top: 3px;
          left: 3px;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: white;
          content: '';
          transition: transform 180ms ease;
        }

        .settings-toggle.active::after {
          transform: translateX(19px);
        }

        .settings-security-note {
          display: flex;
          align-items: flex-start;
          gap: 11px;
          margin-top: 22px;
          padding: 15px;
          border: 1px solid var(--border);
          border-radius: 9px;
          color: var(--muted-foreground);
          font-size: 12px;
          line-height: 1.6;
        }

        @media (max-width: 800px) {
          .settings-layout {
            grid-template-columns: 1fr;
          }

          .settings-navigation {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 520px) {
          .settings-content {
            padding: 17px;
          }

          .settings-field-grid {
            grid-template-columns: 1fr;
          }

          .settings-navigation {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <main className="workspace-settings">
        <header className="settings-heading">
          <h2>Account Settings</h2>
          <p>Manage your personal information, security and preferences.</p>
        </header>

        <div className="settings-layout">
          <nav className="settings-navigation" aria-label="Settings sections">
            {sections.map((section) => {
              const Icon = section.icon

              return (
                <button
                  type="button"
                  key={section.id}
                  className={`settings-nav-button ${
                    activeSection === section.id ? 'active' : ''
                  }`}
                  onClick={() => setActiveSection(section.id)}
                  aria-pressed={activeSection === section.id}
                >
                  <Icon size={18} />
                  {section.label}
                </button>
              )
            })}
          </nav>

          <section className="settings-content">
            {activeSection === 'personal' && (
              <>
                <div className="settings-content-heading">
                  <h3>Personal Information</h3>
                  <p>Review and update your personal details.</p>
                </div>

                <form
                  className="settings-form"
                  onSubmit={(event) => event.preventDefault()}
                >
                  <div className="settings-field-grid">
                    <div className="settings-field">
                      <label htmlFor="settings-first-name">First name</label>
                      <input
                        id="settings-first-name"
                        type="text"
                        placeholder="Enter your first name"
                      />
                    </div>

                    <div className="settings-field">
                      <label htmlFor="settings-last-name">Last name</label>
                      <input
                        id="settings-last-name"
                        type="text"
                        placeholder="Enter your last name"
                      />
                    </div>
                  </div>

                  <div className="settings-field">
                    <label htmlFor="settings-display-name">Display name</label>
                    <input
                      id="settings-display-name"
                      type="text"
                      placeholder="Your preferred display name"
                    />
                  </div>

                  <button type="submit" className="settings-save-button">
                    <LuSave size={16} />
                    Save Changes
                  </button>
                </form>
              </>
            )}

            {activeSection === 'contact' && (
              <>
                <div className="settings-content-heading">
                  <h3>Contact Information</h3>
                  <p>Manage the contact details associated with your account.</p>
                </div>

                <form
                  className="settings-form"
                  onSubmit={(event) => event.preventDefault()}
                >
                  <div className="settings-field">
                    <label htmlFor="settings-email">Email address</label>
                    <input
                      id="settings-email"
                      type="email"
                      placeholder="name@example.com"
                    />
                    <span className="settings-field-note">
                      Email changes may require verification.
                    </span>
                  </div>

                  <div className="settings-field">
                    <label htmlFor="settings-phone">Phone number</label>
                    <input
                      id="settings-phone"
                      type="tel"
                      placeholder="+254 ..."
                    />
                  </div>

                  <button type="submit" className="settings-save-button">
                    <LuSave size={16} />
                    Save Changes
                  </button>
                </form>
              </>
            )}

            {activeSection === 'security' && (
              <>
                <div className="settings-content-heading">
                  <h3>Account Security</h3>
                  <p>Manage your password and account protection.</p>
                </div>

                <form
                  className="settings-form"
                  onSubmit={(event) => event.preventDefault()}
                >
                  <div className="settings-field">
                    <label htmlFor="settings-current-password">
                      Current password
                    </label>
                    <input
                      id="settings-current-password"
                      type="password"
                      placeholder="Enter current password"
                    />
                  </div>

                  <div className="settings-field-grid">
                    <div className="settings-field">
                      <label htmlFor="settings-new-password">
                        New password
                      </label>
                      <input
                        id="settings-new-password"
                        type="password"
                        placeholder="New password"
                      />
                    </div>

                    <div className="settings-field">
                      <label htmlFor="settings-confirm-password">
                        Confirm password
                      </label>
                      <input
                        id="settings-confirm-password"
                        type="password"
                        placeholder="Confirm password"
                      />
                    </div>
                  </div>

                  <button type="submit" className="settings-save-button">
                    <LuLock size={16} />
                    Update Password
                  </button>
                </form>

                <div className="settings-security-note">
                  <LuShieldCheck size={19} />
                  <span>
                    Account security features and password changes will be
                    connected to the authentication system.
                  </span>
                </div>
              </>
            )}

            {activeSection === 'notifications' && (
              <>
                <div className="settings-content-heading">
                  <h3>Notification Preferences</h3>
                  <p>Choose which updates you would like to receive.</p>
                </div>

                <div className="settings-preference-list">
                  {[
                    {
                      key: 'projectUpdates',
                      title: 'Project updates',
                      description: 'Milestones, development progress and delivery.',
                    },
                    {
                      key: 'paymentNotifications',
                      title: 'Payment notifications',
                      description: 'Payments, receipts and upcoming due dates.',
                    },
                    {
                      key: 'supportUpdates',
                      title: 'Support requests',
                      description: 'Replies and changes to your submitted requests.',
                    },
                    {
                      key: 'promotionalEmails',
                      title: 'Product and service announcements',
                      description: 'News about GoldRoad U1 services and updates.',
                    },
                  ].map((preference) => (
                    <div className="settings-preference" key={preference.key}>
                      <div>
                        <h4>{preference.title}</h4>
                        <p>{preference.description}</p>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={preferences[preference.key]}
                        aria-label={preference.title}
                        className={`settings-toggle ${
                          preferences[preference.key] ? 'active' : ''
                        }`}
                        onClick={() => togglePreference(preference.key)}
                      />
                    </div>
                  ))}
                </div>
              </>
            )}
          </section>
        </div>
      </main>
    </>
  )
}
