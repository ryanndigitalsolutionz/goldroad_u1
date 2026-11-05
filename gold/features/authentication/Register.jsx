import { useEffect, useState } from 'react'
import {
  FiArrowLeft,
  FiBriefcase,
  FiChevronDown,
  FiCode,
  FiEye,
  FiEyeOff,
  FiLock,
  FiMoon,
  FiSun,
  FiUser,
} from 'react-icons/fi'
import { useNavigate } from '@tanstack/react-router'
import { useTheme } from '../../context/ThemeContext'

const ROLE_CONTEXT = {
  client: {
    label: 'Client',
    sideTitle: 'A demand-side role in GoldRoad U1.',
    bullets: [
      'Clients are free to explore the marketplace: an interface connecting WorkStores, Top Talents, and Jobs. Such features and more are described on the available Support page.',
      'Clients are free to promote whatever project they had on any third-party platform or whatever project they commissioned a Freelancer or Business to do, provided the Freelancer or Business fully agreed and handed over the fully finished work, through the Ads Section.',
      'Clients, as the demand party, influence a huge part of stocked services, Freelancer income, and advertisement ratings in the platform.',
    ],
  },
  freelancer: {
    label: 'Freelancer',
    sideTitle: 'A supply-side role in GoldRoad U1.',
    bullets: [
      'Freelancers are allowed to explore Contracts: an interface showing Jobs (Client Jobs). This interface uses a powered filter named Category. More of this is explained at the Support section.',
      'Freelancers are allowed to promote whatever finished project they make at the Ads Section. No Freelancer is permitted to promote a project or task made for a Client and claim full custody; no Client-made work is publishable.',
      'Freelancers, as the supply party, influence a huge portion of valuable projects, part-time and full-time workforce, and Client/Business trust ratings in the platform.',
    ],
  },
  business: {
    label: 'Business',
    sideTitle: 'A hybrid role across the U1 ecosystem.',
    bullets: [
      'Businesses, whether listed as registered sole proprietors or registered organizations, are basically a hybrid upgrade of Client and Freelancer. They are allowed to commission work and also offer to complete other Clients’ or Businesses’ work. Their flexibility supports a more professional business-to-customer and business-to-business connection. More information is clarified on the Support page.',
      'Businesses are allowed to promote themselves or whatever service they offer at the Ads Section. They can also comment on ads, helping the person who posted one see what actual Businesses recommend about the service or site promoted.',
      'Businesses influence work demand, Freelancer hiring, and service providing inside the platform.',
    ],
  },
}

const VALID_ROLES = new Set(Object.keys(ROLE_CONTEXT))

function normalizeRole(value) {
  return typeof value === 'string' && VALID_ROLES.has(value) ? value : null
}

const ROLE_ICONS = {
  client: FiUser,
  freelancer: FiCode,
  business: FiBriefcase,
}

export default function Register({ role: routeRole = null }) {
  const navigate = useNavigate()
  const { isDark, toggleTheme } = useTheme()
  const role = normalizeRole(routeRole)
  const roleInfo = role ? ROLE_CONTEXT[role] : null
  const RoleIcon = role ? ROLE_ICONS[role] : null

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [businessType, setBusinessType] = useState('sole-proprietor')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    document.title = roleInfo
      ? `Create your ${roleInfo.label} account · GoldRoad U1`
      : 'Create your U1 account · GoldRoad U1'
  }, [roleInfo])

  const canSubmit =
    Boolean(role) &&
    username.trim() &&
    email.trim() &&
    phone.trim() &&
    password.length >= 12 &&
    password === confirmPassword &&
    acceptedTerms &&
    (role !== 'business' || Boolean(businessType))

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage('Registration is not connected yet. This is a registration mockup.')
  }

  const handleBack = () => {
    window.history.back()
  }

  const handleLogin = () => {
    navigate({
      to: '/login',
      search: role ? { role } : {},
    })
  }

  return (
    <main className={`u1-auth-page ${isDark ? 'u1-auth-dark' : ''}`}>
      <style>{`
        * { box-sizing: border-box; }
        html, body, #root { height: 100%; margin: 0; }
        button, input, select { font: inherit; }

        .u1-auth-page {
          --u1-purple: #4821eb;
          --u1-teal: #159a9c;
          --u1-gold-1: #e7aa51;
          --u1-gold-2: #ffe499;
          --u1-gold-3: #8d5a1b;
          --u1-gold-4: #e7aa51;
          --u1-gold-5: #ac7031;
          --u1-light-bg: #faf8f2;
          --u1-light-ink: #171914;
          --u1-light-muted: #6a706a;
          --u1-light-border: rgba(23,25,20,.13);
          --u1-dark-bg: #121612;
          --u1-dark-surface: #1b201b;
          --u1-dark-ink: #f2f1eb;
          --u1-dark-muted: #afb7ae;
          --u1-dark-border: rgba(255,255,255,.12);
          width: 100%;
          height: 100vh;
          display: grid;
          grid-template-columns: minmax(0,1fr) minmax(0,1fr);
          overflow: hidden;
          background: var(--u1-light-bg);
          color: var(--u1-light-ink);
        }

        .u1-auth-left,.u1-auth-right {
          min-width: 0;
          min-height: 0;
          height: 100vh;
          overflow-y: auto;
          overscroll-behavior: contain;
          scrollbar-gutter: stable;
        }

        .u1-auth-left {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: clamp(42px,5vw,78px);
          color: #25180a;
          background: linear-gradient(180deg,var(--u1-gold-1),var(--u1-gold-2),var(--u1-gold-3),var(--u1-gold-4),var(--u1-gold-5));
          isolation: isolate;
        }

        .u1-auth-left::after {
          content: '';
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          background: linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);
          background-size: 44px 44px;
          mask-image: linear-gradient(to bottom,black,transparent 92%);
        }

        .u1-auth-left-inner,.u1-auth-footer,.u1-auth-right-inner { width: min(660px,100%); margin: 0 auto; }

        .u1-auth-motto {
          margin: 0 0 24px;
          color: var(--u1-purple);
          font-family: 'Borel',cursive;
          font-size: 1.05rem;
          font-weight: 400;
          line-height: 1.15;
        }

        .u1-auth-left h1 {
          margin: 0;
          max-width: 700px;
          font-family: Georgia,'Times New Roman',serif;
          font-size: clamp(3.1rem,5vw,5.8rem);
          font-weight: 500;
          line-height: .96;
          letter-spacing: -.055em;
        }
        .u1-auth-left h1 em { font-style: italic; }

        .u1-auth-role-line { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 26px; }
        .u1-auth-role-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          min-height: 36px;
          border: 1px solid rgba(72,33,235,.28);
          border-radius: 999px;
          padding: 7px 13px;
          background: rgba(72,33,235,.07);
          color: var(--u1-purple);
          font-family: 'Quicksand',sans-serif;
          font-size: .84rem;
          font-weight: 800;
        }
        .u1-auth-role-description { margin: 0; color: rgba(37,24,10,.78); font-family: 'Quicksand',sans-serif; font-size: 1rem; line-height: 1.6; }

        .u1-auth-context { margin-top: 40px; border-top: 1px solid rgba(37,24,10,.2); border-bottom: 1px solid rgba(37,24,10,.2); }
        .u1-auth-context summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          cursor: pointer;
          list-style: none;
          padding: 18px 0;
          color: var(--u1-purple);
          font-family: 'Borel',cursive;
          font-size: 1rem;
          font-weight: 400;
        }
        .u1-auth-context summary::-webkit-details-marker { display: none; }
        .u1-auth-context summary svg { transition: transform 180ms ease; }
        .u1-auth-context[open] summary svg { transform: rotate(180deg); }
        .u1-auth-context-content { padding: 0 0 22px; }
        .u1-auth-context-content ul { margin: 0; padding-left: 20px; }
        .u1-auth-context-content li { margin: 0 0 14px; padding-left: 4px; color: rgba(37,24,10,.86); font-family: 'Quicksand',sans-serif; font-size: .92rem; line-height: 1.68; }
        .u1-auth-context-content li:last-child { margin-bottom: 0; }

        .u1-auth-footer { display: flex; align-items: center; justify-content: space-between; gap: 22px; margin-top: 24px; padding-top: 4px; }
        .u1-auth-back { display: inline-flex; align-items: center; gap: 8px; border: 0; padding: 8px 0; background: transparent; color: rgba(37,24,10,.9); cursor: pointer; font-family: 'Quicksand',sans-serif; font-size: .88rem; font-weight: 800; }
        .u1-auth-back:hover { color: var(--u1-purple); }
        .u1-auth-footer-copy { color: rgba(37,24,10,.64); font-family: 'Quicksand',sans-serif; font-size: .76rem; line-height: 1.5; text-align: right; }

        .u1-auth-right { padding: clamp(34px,4vw,64px); background: var(--u1-light-bg); color: var(--u1-light-ink); }
        .u1-auth-dark .u1-auth-right { background: var(--u1-dark-bg); color: var(--u1-dark-ink); }
        .u1-auth-right-inner { min-height: 100%; display: flex; flex-direction: column; }
        .u1-auth-toolbar { display: flex; justify-content: flex-end; }
        .u1-auth-theme { width: 44px; height: 44px; display: inline-grid; place-items: center; border: 1px solid var(--u1-light-border); border-radius: 50%; background: transparent; color: inherit; cursor: pointer; transition: transform 180ms ease,border-color 180ms ease,background-color 180ms ease; }
        .u1-auth-dark .u1-auth-theme { border-color: var(--u1-dark-border); }
        .u1-auth-theme:hover { transform: rotate(10deg) scale(1.04); background: rgba(128,128,128,.08); }

        .u1-auth-main { width: 100%; max-width: 540px; margin: auto; padding: 56px 0 48px; }
        .u1-auth-kicker { margin: 0 0 12px; color: var(--u1-purple); font-family: 'Quicksand',sans-serif; font-size: .72rem; font-weight: 900; letter-spacing: .18em; text-transform: uppercase; }
        .u1-auth-dark .u1-auth-kicker { color: #38de96; }
        .u1-auth-main h2 { margin: 0; font-family: Georgia,'Times New Roman',serif; font-size: clamp(2.35rem,4vw,4rem); font-weight: 500; line-height: 1.02; letter-spacing: -.045em; }
        .u1-auth-main h2 em { color: var(--u1-teal); font-style: italic; }
        .u1-auth-subtitle { max-width: 490px; margin: 16px 0 0; color: var(--u1-light-muted); font-family: 'Quicksand',sans-serif; font-size: .98rem; line-height: 1.7; }
        .u1-auth-dark .u1-auth-subtitle { color: var(--u1-dark-muted); }

        .u1-auth-role-badge { display: inline-flex; align-items: center; gap: 8px; margin-top: 24px; border: 1px solid rgba(72,33,235,.28); border-radius: 999px; padding: 9px 13px; background: rgba(72,33,235,.05); color: var(--u1-purple); font-family: 'Quicksand',sans-serif; font-size: .84rem; font-weight: 800; }
        .u1-auth-dark .u1-auth-role-badge { border-color: rgba(56,222,150,.25); background: rgba(56,222,150,.05); color: #38de96; }

        .u1-auth-divider { display: flex; align-items: center; gap: 14px; margin: 28px 0 18px; color: var(--u1-light-muted); font-family: 'Quicksand',sans-serif; font-size: .78rem; }
        .u1-auth-dark .u1-auth-divider { color: var(--u1-dark-muted); }
        .u1-auth-divider::before,.u1-auth-divider::after { content: ''; flex: 1; height: 1px; background: var(--u1-light-border); }
        .u1-auth-dark .u1-auth-divider::before,.u1-auth-dark .u1-auth-divider::after { background: var(--u1-dark-border); }

        .u1-auth-socials { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 12px; }
        .u1-auth-social { min-height: 50px; display: inline-flex; align-items: center; justify-content: center; gap: 9px; border: 1px solid var(--u1-light-border); border-radius: 13px; background: transparent; color: var(--u1-light-muted); cursor: not-allowed; opacity: .46; font-family: 'Quicksand',sans-serif; font-size: .83rem; font-weight: 800; }
        .u1-auth-dark .u1-auth-social { border-color: var(--u1-dark-border); color: var(--u1-dark-muted); }
        .u1-auth-social-mark { display: inline-grid; width: 24px; height: 24px; place-items: center; border-radius: 8px; background: rgba(128,128,128,.08); font-size: .72rem; font-weight: 900; }

        .u1-auth-form { margin-top: 28px; }
        .u1-auth-field { display: grid; gap: 8px; margin-top: 18px; }
        .u1-auth-field:first-child { margin-top: 0; }
        .u1-auth-label { font-family: 'Quicksand',sans-serif; font-size: .82rem; font-weight: 800; }
        .u1-auth-input,.u1-auth-select { width: 100%; min-height: 54px; border: 1px solid var(--u1-light-border); border-radius: 14px; padding: 0 16px; outline: none; background: rgba(255,255,255,.82); color: var(--u1-light-ink); font-family: 'Quicksand',sans-serif; font-size: .95rem; transition: border-color 180ms ease,box-shadow 180ms ease; }
        .u1-auth-dark .u1-auth-input,.u1-auth-dark .u1-auth-select { border-color: var(--u1-dark-border); background: var(--u1-dark-surface); color: var(--u1-dark-ink); }
        .u1-auth-input::placeholder { color: #969d96; }
        .u1-auth-input:focus,.u1-auth-select:focus { border-color: var(--u1-purple); box-shadow: 0 0 0 3px rgba(72,33,235,.1); }
        .u1-auth-dark .u1-auth-input:focus,.u1-auth-dark .u1-auth-select:focus { border-color: #38de96; box-shadow: 0 0 0 3px rgba(56,222,150,.1); }
        .u1-auth-field-note { margin: -1px 0 0; color: var(--u1-light-muted); font-family: 'Quicksand',sans-serif; font-size: .75rem; line-height: 1.5; }
        .u1-auth-dark .u1-auth-field-note { color: var(--u1-dark-muted); }

        .u1-auth-password-wrap { position: relative; }
        .u1-auth-password-wrap .u1-auth-input { padding-right: 52px; }
        .u1-auth-password-toggle { position: absolute; top: 50%; right: 10px; width: 36px; height: 36px; transform: translateY(-50%); display: grid; place-items: center; border: 0; border-radius: 10px; background: transparent; color: var(--u1-light-muted); cursor: pointer; }
        .u1-auth-dark .u1-auth-password-toggle { color: var(--u1-dark-muted); }
        .u1-auth-password-toggle:hover { background: rgba(128,128,128,.08); }

        .u1-auth-check { display: inline-flex; align-items: center; gap: 8px; margin-top: 18px; color: var(--u1-light-muted); font-family: 'Quicksand',sans-serif; font-size: .84rem; }
        .u1-auth-dark .u1-auth-check { color: var(--u1-dark-muted); }
        .u1-auth-check input { width: 16px; height: 16px; accent-color: var(--u1-purple); }
        .u1-auth-primary { width: 100%; min-height: 56px; margin-top: 22px; border: 0; border-radius: 14px; background: var(--u1-purple); color: #fff; cursor: pointer; font-family: 'Quicksand',sans-serif; font-size: .93rem; font-weight: 900; box-shadow: 0 16px 32px rgba(72,33,235,.18); transition: transform 180ms ease,box-shadow 180ms ease,opacity 180ms ease; }
        .u1-auth-primary:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 20px 38px rgba(72,33,235,.25); }
        .u1-auth-primary:disabled { cursor: not-allowed; opacity: .46; box-shadow: none; }
        .u1-auth-message { margin: 14px 0 0; color: var(--u1-light-muted); font-family: 'Quicksand',sans-serif; font-size: .82rem; line-height: 1.6; }
        .u1-auth-dark .u1-auth-message { color: var(--u1-dark-muted); }

        .u1-auth-bottom { margin-top: 26px; padding-top: 20px; border-top: 1px solid var(--u1-light-border); color: var(--u1-light-muted); font-family: 'Quicksand',sans-serif; font-size: .86rem; text-align: center; }
        .u1-auth-dark .u1-auth-bottom { border-color: var(--u1-dark-border); color: var(--u1-dark-muted); }
        .u1-auth-link { border: 0; padding: 0; background: transparent; color: var(--u1-purple); cursor: pointer; font-family: 'Quicksand',sans-serif; font-size: .84rem; font-weight: 800; }
        .u1-auth-dark .u1-auth-link { color: #38de96; }
        .u1-auth-link:hover { text-decoration: underline; text-underline-offset: 3px; }

        @media (max-width:980px) {
          .u1-auth-page { grid-template-columns: 1fr; height: auto; min-height: 100vh; overflow: visible; }
          .u1-auth-left,.u1-auth-right { height: auto; min-height: 100vh; overflow-y: visible; }
          .u1-auth-left { min-height: auto; }
        }
        @media (max-width:620px) {
          .u1-auth-left,.u1-auth-right { padding: 30px 20px; }
          .u1-auth-left h1 { font-size: clamp(2.7rem,14vw,4.3rem); }
          .u1-auth-footer { align-items: flex-start; flex-direction: column; }
          .u1-auth-footer-copy { text-align: left; }
          .u1-auth-socials { grid-template-columns: 1fr; }
        }
      `}</style>

      <section className="u1-auth-left" aria-label="Role context">
        <div className="u1-auth-left-inner">
          <p className="u1-auth-motto">Your Role, Your Road!</p>

          <h1>
            We gladly welcome{' '}
            <em>{username.trim() || 'you'}, as a {roleInfo ? roleInfo.label : 'U1 member'}.</em>
          </h1>

          <div className="u1-auth-role-line">
            {roleInfo ? (
              <>
                <span className="u1-auth-role-pill">
                  {RoleIcon ? <RoleIcon aria-hidden="true" /> : null}
                  {roleInfo.label}
                </span>
                <p className="u1-auth-role-description">{roleInfo.sideTitle}</p>
              </>
            ) : (
              <p className="u1-auth-role-description">Choose your U1 role before creating an account.</p>
            )}
          </div>

          {roleInfo ? (
            <details className="u1-auth-context">
              <summary>
                Quick Context...
                <FiChevronDown aria-hidden="true" />
              </summary>
              <div className="u1-auth-context-content">
                <ul>
                  {roleInfo.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              </div>
            </details>
          ) : null}
        </div>

        <footer className="u1-auth-footer">
          <button type="button" className="u1-auth-back" onClick={handleBack}>
            <FiArrowLeft aria-hidden="true" />
            Back
          </button>
          <span className="u1-auth-footer-copy">
            © 2026 GoldRoad U1. One U1 ID · One role · One professional identity.
          </span>
        </footer>
      </section>

      <section className="u1-auth-right" aria-label="Register">
        <div className="u1-auth-right-inner">
          <div className="u1-auth-toolbar">
            <button
              type="button"
              className="u1-auth-theme"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
              title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
            >
              {isDark ? <FiSun /> : <FiMoon />}
            </button>
          </div>

          <div className="u1-auth-main">
            <p className="u1-auth-kicker">Create your account</p>
            <h2>
              Start your <em>road.</em>
            </h2>
            <p className="u1-auth-subtitle">
              Set your display name, contact details, and password. Your U1 ID will be issued after account creation.
            </p>

            {roleInfo ? (
              <div className="u1-auth-role-badge">
                <FiLock aria-hidden="true" />
                Role locked: {roleInfo.label}
              </div>
            ) : null}

            <div className="u1-auth-divider">Other registration options</div>

            <div className="u1-auth-socials">
              <button type="button" className="u1-auth-social" disabled>
                <span className="u1-auth-social-mark">G</span>
                Continue with Google
              </button>
              <button type="button" className="u1-auth-social" disabled>
                <span className="u1-auth-social-mark">M</span>
                Continue with Microsoft
              </button>
            </div>

            <form className="u1-auth-form" onSubmit={handleSubmit}>
              <div className="u1-auth-field">
                <label className="u1-auth-label" htmlFor="register-username">Display name</label>
                <input
                  id="register-username"
                  className="u1-auth-input"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="The name people will see"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="u1-auth-field">
                <label className="u1-auth-label" htmlFor="register-email">Email</label>
                <input
                  id="register-email"
                  className="u1-auth-input"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="name@email.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="u1-auth-field">
                <label className="u1-auth-label" htmlFor="register-phone">Phone number</label>
                <input
                  id="register-phone"
                  className="u1-auth-input"
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="+country code and number"
                  autoComplete="tel"
                  required
                />
                <p className="u1-auth-field-note">
                  Used for password recovery and contacting Support. It is not a sign-in credential.
                </p>
              </div>

              {role === 'business' ? (
                <div className="u1-auth-field">
                  <label className="u1-auth-label" htmlFor="business-type">Business type</label>
                  <select
                    id="business-type"
                    className="u1-auth-select"
                    value={businessType}
                    onChange={(event) => setBusinessType(event.target.value)}
                  >
                    <option value="sole-proprietor">Registered sole proprietor</option>
                    <option value="registered-organization">Registered organization</option>
                  </select>
                </div>
              ) : null}

              <div className="u1-auth-field">
                <label className="u1-auth-label" htmlFor="register-password">Password</label>
                <div className="u1-auth-password-wrap">
                  <input
                    id="register-password"
                    className="u1-auth-input"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="At least 12 characters"
                    autoComplete="new-password"
                    minLength={12}
                    required
                  />
                  <button
                    type="button"
                    className="u1-auth-password-toggle"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>

              <div className="u1-auth-field">
                <label className="u1-auth-label" htmlFor="register-confirm-password">Confirm password</label>
                <div className="u1-auth-password-wrap">
                  <input
                    id="register-confirm-password"
                    className="u1-auth-input"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    placeholder="Enter the password again"
                    autoComplete="new-password"
                    minLength={12}
                    required
                  />
                  <button
                    type="button"
                    className="u1-auth-password-toggle"
                    onClick={() => setShowConfirmPassword((value) => !value)}
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  >
                    {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>

              <label className="u1-auth-check">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(event) => setAcceptedTerms(event.target.checked)}
                  required
                />
                I agree to the applicable GoldRoad U1 terms and policies.
              </label>

              <button type="submit" className="u1-auth-primary" disabled={!canSubmit}>
                Create U1 account
              </button>

              {message ? <p className="u1-auth-message">{message}</p> : null}
            </form>

            <div className="u1-auth-bottom">
              Already have an account?{' '}
              <button type="button" className="u1-auth-link" onClick={handleLogin}>
                Log in
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
