import { Link } from '@tanstack/react-router'
import { LuMonitor, LuSun, LuMoon } from 'react-icons/lu'
import { useTheme } from '../../context/ThemeContext'

const footerLinks = [
  {
    title: 'Explore',
    links: [
      { label: 'Services', to: '/services' },
      { label: 'Solutions', to: '/solutions' },
      { label: 'Projects', to: '/projects' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
  },
]

const themeOptions = [
  { value: 'system', label: 'System', icon: LuMonitor },
  { value: 'light', label: 'Light', icon: LuSun },
  { value: 'dark', label: 'Dark', icon: LuMoon },
]

export default function Footer() {
  const { preference, setTheme } = useTheme()

  return (
    <footer className="goldroad-footer">
      <div className="goldroad-footer-main">
        <div className="goldroad-footer-brand">
          <Link to="/" aria-label="GoldRoad U1 home">
            <img
              src="/logo/favicon.png"
              alt="GoldRoad U1"
            />
          </Link>

          <p>Your Digital Presence, Built Right!</p>
        </div>

        <div className="goldroad-footer-navigation">
          {footerLinks.map((group) => (
            <div
              key={group.title}
              className="goldroad-footer-group"
            >
              <h3>{group.title}</h3>

              {group.links.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="goldroad-footer-appearance">
          <h3>Appearance</h3>

          <div
            className="goldroad-theme-switch"
            role="group"
            aria-label="Choose appearance"
          >
            {themeOptions.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                type="button"
                aria-label={`${label} theme`}
                aria-pressed={preference === value}
                title={label}
                className={
                  preference === value
                    ? 'goldroad-theme-option active'
                    : 'goldroad-theme-option'
                }
                onClick={() => setTheme(value)}
              >
                <Icon size={19} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="goldroad-footer-bottom">
        <p>
          © {new Date().getFullYear()} GoldRoad U1. All rights reserved.
        </p>

        <div className="goldroad-footer-legal">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  )
}
