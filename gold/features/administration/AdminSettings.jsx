
import { useState } from 'react'
import {
  LuSettings2,
  LuGlobe,
  LuBell,
  LuShieldCheck,
  LuBriefcaseBusiness,
  LuSave,
  LuRefreshCw,
  LuCheck,
  LuChevronRight,
  LuLockKeyhole,
  LuMail,
  LuDatabase,
  LuClock,
  LuToggleLeft,
  LuToggleRight,
  LuInfo,
} from 'react-icons/lu'

const initialServices = [
  {
    id: 'domain',
    name: 'Domain Registration & Hosting',
    description: 'Domain registration, renewals and hosting services.',
    enabled: true,
  },
  {
    id: 'website',
    name: 'Website Design & Hosting',
    description: 'Website development, deployment and hosting.',
    enabled: true,
  },
  {
    id: 'graphic',
    name: 'Graphic Design',
    description: 'Brand identity and visual design services.',
    enabled: true,
  },
  {
    id: 'ssl',
    name: 'SSL Certificates',
    description: 'SSL setup, configuration and renewals.',
    enabled: true,
  },
  {
    id: 'payments',
    name: 'Payment Microservices',
    description: 'Payment integrations and related services.',
    enabled: true,
  },
  {
    id: 'documents',
    name: 'Document Sorting',
    description: 'Organisation of scattered digital documents.',
    enabled: true,
  },
  {
    id: 'automation',
    name: 'Digital Automation',
    description: 'Workflow automation and digital processes.',
    enabled: true,
  },
]

const initialSettings = {
  platformName: 'GoldRoad U1',
  supportEmail: 'info.tech@goldroadu1.co.ke',
  websiteUrl: 'https://goldroadu1.co.ke',
  currency: 'KES',
  timezone: 'Africa/Nairobi',
  maintenanceMode: false,
  newProjectAlerts: true,
  paymentAlerts: true,
  supportAlerts: true,
  teamAlerts: true,
  emailNotifications: true,
  workspaceNotifications: true,
  requireSecureLogin: true,
  notifyOnAccountChanges: true,
}

const sections = [
  { id: 'general', label: 'General', icon: LuGlobe },
  { id: 'services', label: 'Services', icon: LuBriefcaseBusiness },
  { id: 'notifications', label: 'Notifications', icon: LuBell },
  { id: 'security', label: 'Security', icon: LuShieldCheck },
]

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`admin-settings-toggle ${checked ? 'is-on' : ''}`}
      onClick={onChange}
    >
      <span />
    </button>
  )
}

export default function AdminSettings() {
  const [activeSection, setActiveSection] = useState('general')
  const [settings, setSettings] = useState(initialSettings)
  const [services, setServices] = useState(initialServices)
  const [saved, setSaved] = useState(false)

  const updateSetting = (key, value) => {
    setSettings((current) => ({ ...current, [key]: value }))
    setSaved(false)
  }

  const toggleService = (id) => {
    setServices((current) =>
      current.map((service) =>
        service.id === id
          ? { ...service, enabled: !service.enabled }
          : service
      )
    )
    setSaved(false)
  }

  const handleSave = (event) => {
    event.preventDefault()
    setSaved(true)
  }

  const handleReset = () => {
    setSettings(initialSettings)
    setServices(initialServices)
    setSaved(false)
  }

  const renderToggleRow = (title, description, settingKey) => (
    <div className="admin-settings-toggle-row" key={settingKey}>
      <div className="admin-settings-toggle-copy">
        <h4>{title}</h4>
        <p>{description}</p>
      </div>
      <Toggle
        checked={settings[settingKey]}
        label={title}
        onChange={() => updateSetting(settingKey, !settings[settingKey])}
      />
    </div>
  )

  return (
    <>
      <style>{`
        .admin-settings {
          width: 100%;
          max-width: 1500px;
          margin: 0 auto;
          color: var(--foreground);
        }

        .admin-settings-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          margin-bottom: 28px;
        }

        .admin-settings-heading h1 {
          margin: 0 0 8px;
          font-size: clamp(24px, 3vw, 30px);
          font-weight: 750;
          letter-spacing: -0.8px;
        }

        .admin-settings-heading p {
          margin: 0;
          color: var(--muted-foreground);
          font-size: 13px;
          line-height: 1.6;
        }

        .admin-settings-save {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 42px;
          padding: 0 17px;
          border: 1px solid var(--gold);
          border-radius: 9px;
          background: var(--gold);
          color: #111;
          font-size: 12px;
          font-weight: 750;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
        }

        .admin-settings-save:hover {
          background: transparent;
          color: var(--gold);
        }

        .admin-settings-layout {
          display: grid;
          grid-template-columns: 235px minmax(0, 1fr);
          align-items: start;
          gap: 22px;
        }

        .admin-settings-nav,
        .admin-settings-panel {
          border: 1px solid var(--border);
          border-radius: 13px;
          background: var(--card);
        }

        .admin-settings-nav {
          padding: 10px;
          position: sticky;
          top: 20px;
        }

        .admin-settings-nav-label {
          padding: 12px 10px;
          color: var(--muted-foreground);
          font-size: 10px;
          font-weight: 750;
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }

        .admin-settings-nav button {
          display: flex;
          align-items: center;
          gap: 11px;
          width: 100%;
          padding: 12px 11px;
          margin-bottom: 4px;
          border: 0;
          border-radius: 8px;
          background: transparent;
          color: var(--muted-foreground);
          text-align: left;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
        }

        .admin-settings-nav button:hover {
          background: var(--muted);
          color: var(--foreground);
        }

        .admin-settings-nav button.active {
          background: color-mix(in srgb, var(--gold) 13%, transparent);
          color: var(--gold);
        }

        .admin-settings-panel {
          min-width: 0;
          overflow: hidden;
        }

        .admin-settings-panel-header {
          padding: 22px 24px;
          border-bottom: 1px solid var(--border);
        }

        .admin-settings-panel-header h2 {
          margin: 0 0 6px;
          font-size: 16px;
          font-weight: 750;
        }

        .admin-settings-panel-header p {
          margin: 0;
          color: var(--muted-foreground);
          font-size: 12px;
          line-height: 1.6;
        }

        .admin-settings-panel-body {
          padding: 24px;
        }

        .admin-settings-group {
          margin-bottom: 30px;
        }

        .admin-settings-group:last-child {
          margin-bottom: 0;
        }

        .admin-settings-group-title {
          margin: 0 0 5px;
          font-size: 13px;
          font-weight: 750;
        }

        .admin-settings-group-description {
          margin: 0 0 18px;
          color: var(--muted-foreground);
          font-size: 11px;
          line-height: 1.6;
        }

        .admin-settings-fields {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 17px;
        }

        .admin-settings-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
          min-width: 0;
        }

        .admin-settings-field.full {
          grid-column: 1 / -1;
        }

        .admin-settings-field label {
          color: var(--foreground);
          font-size: 11px;
          font-weight: 650;
        }

        .admin-settings-field input,
        .admin-settings-field select {
          width: 100%;
          min-height: 43px;
          padding: 0 12px;
          border: 1px solid var(--border);
          border-radius: 8px;
          outline: none;
          background: var(--background);
          color: var(--foreground);
          font: inherit;
          font-size: 12px;
        }

        .admin-settings-field input:focus,
        .admin-settings-field select:focus {
          border-color: var(--gold);
        }

        .admin-settings-field small {
          color: var(--muted-foreground);
          font-size: 10px;
          line-height: 1.5;
        }

        .admin-settings-divider {
          height: 1px;
          margin: 25px 0;
          background: var(--border);
        }

        .admin-settings-toggle-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 16px 0;
          border-bottom: 1px solid var(--border);
        }

        .admin-settings-toggle-row:last-child {
          border-bottom: 0;
        }

        .admin-settings-toggle-copy h4 {
          margin: 0 0 5px;
          font-size: 12px;
          font-weight: 700;
        }

        .admin-settings-toggle-copy p {
          margin: 0;
          color: var(--muted-foreground);
          font-size: 11px;
          line-height: 1.6;
        }

        .admin-settings-toggle {
          display: flex;
          align-items: center;
          flex-shrink: 0;
          width: 40px;
          height: 23px;
          padding: 3px;
          border: 1px solid var(--border);
          border-radius: 20px;
          background: var(--muted);
          cursor: pointer;
          transition: background 0.2s;
        }

        .admin-settings-toggle span {
          width: 15px;
          height: 15px;
          border-radius: 50%;
          background: var(--muted-foreground);
          transition: transform 0.2s, background 0.2s;
        }

        .admin-settings-toggle.is-on {
          justify-content: flex-end;
          border-color: var(--teal);
          background: var(--teal);
        }

        .admin-settings-toggle.is-on span {
          background: #fff;
        }

        .admin-settings-service {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 17px 0;
          border-bottom: 1px solid var(--border);
        }

        .admin-settings-service:last-child {
          border-bottom: 0;
        }

        .admin-settings-service h4 {
          margin: 0 0 5px;
          font-size: 12px;
          font-weight: 700;
        }

        .admin-settings-service p {
          margin: 0;
          color: var(--muted-foreground);
          font-size: 11px;
          line-height: 1.5;
        }

        .admin-settings-service-status {
          display: flex;
          align-items: center;
          gap: 7px;
          color: var(--muted-foreground);
          font-size: 10px;
          white-space: nowrap;
        }

        .admin-settings-service-status::before {
          content: '';
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--muted-foreground);
        }

        .admin-settings-service-status.enabled {
          color: var(--teal);
        }

        .admin-settings-service-status.enabled::before {
          background: var(--teal);
        }

        .admin-settings-notice {
          display: flex;
          align-items: flex-start;
          gap: 11px;
          padding: 14px;
          border: 1px solid var(--border);
          border-radius: 9px;
          background: var(--background);
          color: var(--muted-foreground);
          font-size: 11px;
          line-height: 1.6;
        }

        .admin-settings-notice svg {
          flex-shrink: 0;
          margin-top: 1px;
          color: var(--gold);
        }

        .admin-settings-danger {
          padding: 17px;
          border: 1px solid rgba(220, 80, 80, 0.3);
          border-radius: 9px;
          background: rgba(220, 80, 80, 0.04);
        }

        .admin-settings-danger h4 {
          margin: 0 0 6px;
          font-size: 12px;
        }

        .admin-settings-danger p {
          margin: 0 0 14px;
          color: var(--muted-foreground);
          font-size: 11px;
          line-height: 1.6;
        }

        .admin-settings-danger button {
          min-height: 36px;
          padding: 0 12px;
          border: 1px solid rgba(220, 80, 80, 0.5);
          border-radius: 7px;
          background: transparent;
          color: #dc6464;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
        }

        .admin-settings-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          padding: 16px 24px;
          border-top: 1px solid var(--border);
          background: var(--background);
        }

        .admin-settings-footer p {
          margin: 0;
          color: var(--muted-foreground);
          font-size: 10px;
        }

        .admin-settings-reset {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 8px 10px;
          border: 0;
          background: transparent;
          color: var(--muted-foreground);
          font-size: 11px;
          cursor: pointer;
        }

        .admin-settings-reset:hover {
          color: var(--foreground);
        }

        .admin-settings-saved {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: var(--teal);
          font-size: 11px;
          font-weight: 650;
        }

        @media (max-width: 850px) {
          .admin-settings-layout {
            grid-template-columns: 1fr;
          }

          .admin-settings-nav {
            position: static;
            display: flex;
            gap: 5px;
            overflow-x: auto;
          }

          .admin-settings-nav-label {
            display: none;
          }

          .admin-settings-nav button {
            width: auto;
            flex: 1;
            justify-content: center;
            white-space: nowrap;
          }
        }

        @media (max-width: 600px) {
          .admin-settings-header {
            flex-direction: column;
            align-items: stretch;
          }

          .admin-settings-save {
            width: 100%;
          }

          .admin-settings-nav button {
            flex: 0 0 auto;
            padding: 11px;
          }

          .admin-settings-nav button span {
            display: none;
          }

          .admin-settings-panel-header,
          .admin-settings-panel-body {
            padding: 18px;
          }

          .admin-settings-fields {
            grid-template-columns: 1fr;
          }

          .admin-settings-field.full {
            grid-column: auto;
          }

          .admin-settings-footer {
            padding: 14px 18px;
          }
        }
      `}</style>

      <div className="admin-settings">
        <div className="admin-settings-header">
          <div className="admin-settings-heading">
            <h1>Administration</h1>
            <p>Configure and manage your GoldRoad U1 platform.</p>
          </div>

          <button
            type="button"
            className="admin-settings-save"
            onClick={handleSave}
          >
            <LuSave size={15} />
            Save Changes
          </button>
        </div>

        <div className="admin-settings-layout">
          <aside className="admin-settings-nav">
            <div className="admin-settings-nav-label">Settings</div>

            {sections.map((section) => {
              const Icon = section.icon

              return (
                <button
                  type="button"
                  key={section.id}
                  className={activeSection === section.id ? 'active' : ''}
                  onClick={() => setActiveSection(section.id)}
                >
                  <Icon size={16} />
                  <span>{section.label}</span>
                  {activeSection === section.id && (
                    <LuChevronRight size={14} style={{ marginLeft: 'auto' }} />
                  )}
                </button>
              )
            })}
          </aside>

          <form className="admin-settings-panel" onSubmit={handleSave}>
            {activeSection === 'general' && (
              <>
                <div className="admin-settings-panel-header">
                  <h2>General Settings</h2>
                  <p>Manage your platform identity and general configuration.</p>
                </div>

                <div className="admin-settings-panel-body">
                  <div className="admin-settings-group">
                    <h3 className="admin-settings-group-title">Platform Identity</h3>
                    <p className="admin-settings-group-description">
                      Basic information associated with your platform.
                    </p>

                    <div className="admin-settings-fields">
                      <div className="admin-settings-field">
                        <label>Platform Name</label>
                        <input
                          value={settings.platformName}
                          onChange={(e) => updateSetting('platformName', e.target.value)}
                        />
                      </div>

                      <div className="admin-settings-field">
                        <label>Support Email</label>
                        <input
                          type="email"
                          value={settings.supportEmail}
                          onChange={(e) => updateSetting('supportEmail', e.target.value)}
                        />
                      </div>

                      <div className="admin-settings-field full">
                        <label>Website URL</label>
                        <input
                          value={settings.websiteUrl}
                          onChange={(e) => updateSetting('websiteUrl', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="admin-settings-divider" />

                  <div className="admin-settings-group">
                    <h3 className="admin-settings-group-title">Regional Preferences</h3>
                    <p className="admin-settings-group-description">
                      Configure the default currency and time zone used by the platform.
                    </p>

                    <div className="admin-settings-fields">
                      <div className="admin-settings-field">
                        <label>Default Currency</label>
                        <select
                          value={settings.currency}
                          onChange={(e) => updateSetting('currency', e.target.value)}
                        >
                          <option value="KES">KES — Kenyan Shilling</option>
                          <option value="USD">USD — US Dollar</option>
                          <option value="EUR">EUR — Euro</option>
                          <option value="GBP">GBP — British Pound</option>
                        </select>
                      </div>

                      <div className="admin-settings-field">
                        <label>Time Zone</label>
                        <select
                          value={settings.timezone}
                          onChange={(e) => updateSetting('timezone', e.target.value)}
                        >
                          <option value="Africa/Nairobi">Africa/Nairobi</option>
                          <option value="Europe/London">Europe/London</option>
                          <option value="Europe/Paris">Europe/Paris</option>
                          <option value="UTC">UTC</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="admin-settings-divider" />

                  <div className="admin-settings-group">
                    <h3 className="admin-settings-group-title">Platform Availability</h3>
                    <p className="admin-settings-group-description">
                      Control whether customers can access the platform normally.
                    </p>

                    {renderToggleRow(
                      'Maintenance Mode',
                      'Restrict normal customer access while maintenance is underway.',
                      'maintenanceMode'
                    )}
                  </div>
                </div>
              </>
            )}

            {activeSection === 'services' && (
              <>
                <div className="admin-settings-panel-header">
                  <h2>Service Management</h2>
                  <p>Control which services are available for new customer requests.</p>
                </div>

                <div className="admin-settings-panel-body">
                  <div className="admin-settings-notice">
                    <LuInfo size={16} />
                    <span>
                      Disabling a service should affect new project submissions only.
                      Existing customer agreements should remain intact.
                    </span>
                  </div>

                  <div className="admin-settings-group" style={{ marginTop: 20 }}>
                    {services.map((service) => (
                      <div className="admin-settings-service" key={service.id}>
                        <div>
                          <h4>{service.name}</h4>
                          <p>{service.description}</p>
                          <div
                            className={`admin-settings-service-status ${
                              service.enabled ? 'enabled' : ''
                            }`}
                            style={{ marginTop: 9 }}
                          >
                            {service.enabled ? 'Available' : 'Unavailable'}
                          </div>
                        </div>

                        <Toggle
                          checked={service.enabled}
                          label={`Enable ${service.name}`}
                          onChange={() => toggleService(service.id)}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeSection === 'notifications' && (
              <>
                <div className="admin-settings-panel-header">
                  <h2>Notification Preferences</h2>
                  <p>Choose which operational events should generate notifications.</p>
                </div>

                <div className="admin-settings-panel-body">
                  <div className="admin-settings-group">
                    <h3 className="admin-settings-group-title">Notification Channels</h3>
                    <p className="admin-settings-group-description">
                      Select where platform notifications should be delivered.
                    </p>

                    {renderToggleRow(
                      'Email Notifications',
                      'Receive notifications through the configured email service.',
                      'emailNotifications'
                    )}

                    {renderToggleRow(
                      'Workspace Notifications',
                      'Display notifications inside the administration workspace.',
                      'workspaceNotifications'
                    )}
                  </div>

                  <div className="admin-settings-divider" />

                  <div className="admin-settings-group">
                    <h3 className="admin-settings-group-title">Operational Alerts</h3>
                    <p className="admin-settings-group-description">
                      Select the events that should trigger administrative alerts.
                    </p>

                    {renderToggleRow(
                      'New Project Submissions',
                      'Get notified when a customer submits a new project.',
                      'newProjectAlerts'
                    )}

                    {renderToggleRow(
                      'Payment Activity',
                      'Get notified about payment events and payment issues.',
                      'paymentAlerts'
                    )}

                    {renderToggleRow(
                      'Customer Support Requests',
                      'Get notified when customers submit requests or enquiries.',
                      'supportAlerts'
                    )}

                    {renderToggleRow(
                      'Team Activity',
                      'Receive updates about relevant team activity.',
                      'teamAlerts'
                    )}
                  </div>
                </div>
              </>
            )}

            {activeSection === 'security' && (
              <>
                <div className="admin-settings-panel-header">
                  <h2>Security & Access</h2>
                  <p>Manage general security preferences for administrative operations.</p>
                </div>

                <div className="admin-settings-panel-body">
                  <div className="admin-settings-notice">
                    <LuLockKeyhole size={16} />
                    <span>
                      These are preference controls for the interface. Actual
                      authentication, permissions and security enforcement must
                      be handled by the backend.
                    </span>
                  </div>

                  <div className="admin-settings-group" style={{ marginTop: 20 }}>
                    <h3 className="admin-settings-group-title">Account Protection</h3>
                    <p className="admin-settings-group-description">
                      Configure security-related preferences.
                    </p>

                    {renderToggleRow(
                      'Secure Login Requirement',
                      'Indicate that secure authentication should be required for admin access.',
                      'requireSecureLogin'
                    )}

                    {renderToggleRow(
                      'Account Change Alerts',
                      'Notify administrators about relevant account changes.',
                      'notifyOnAccountChanges'
                    )}
                  </div>

                  <div className="admin-settings-divider" />

                  <div className="admin-settings-group">
                    <h3 className="admin-settings-group-title">Platform Data</h3>
                    <p className="admin-settings-group-description">
                      Data management and operational information.
                    </p>

                    <div className="admin-settings-toggle-row">
                      <div className="admin-settings-toggle-copy">
                        <h4>Database Management</h4>
                        <p>Database backups, retention and recovery are managed through the backend infrastructure.</p>
                      </div>
                      <LuDatabase size={19} color="var(--muted-foreground)" />
                    </div>

                    <div className="admin-settings-toggle-row">
                      <div className="admin-settings-toggle-copy">
                        <h4>Administrative Activity Logs</h4>
                        <p>Record important administrative actions for accountability.</p>
                      </div>
                      <LuClock size={19} color="var(--muted-foreground)" />
                    </div>
                  </div>

                  <div className="admin-settings-divider" />

                  <div className="admin-settings-danger">
                    <h4>Maintenance Mode</h4>
                    <p>
                      Maintenance mode can temporarily restrict customer access.
                      Configure it from General Settings.
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveSection('general')}
                    >
                      Open General Settings
                    </button>
                  </div>
                </div>
              </>
            )}

            <div className="admin-settings-footer">
              <button
                type="button"
                className="admin-settings-reset"
                onClick={handleReset}
              >
                <LuRefreshCw size={13} />
                Reset demo settings
              </button>

              {saved ? (
                <span className="admin-settings-saved">
                  <LuCheck size={14} />
                  Changes saved locally
                </span>
              ) : (
                <p>Remember to save your changes.</p>
              )}
            </div>
          </form>
        </div>
      </div>
    </>
  )
}
