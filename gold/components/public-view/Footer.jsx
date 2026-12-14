import { Link } from '@tanstack/react-router'
import {
  LuSun,
  LuMoon,
} from 'react-icons/lu'
import { useTheme } from '../../context/ThemeContext'

const footerGroups = [
  {
    title: 'Explore',
    links: [
      { label: 'Services', to: '/services' },
      { label: 'Solutions', to: '/solutions' },
      { label: 'Projects', to: '/projects' },
      { label: 'Founder Story', to: '/founder-story' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'FAQs', to: '/#faq' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Customer Workspace', to: '/workspace' },
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Terms & Conditions', to: '/terms' },
    ],
  },
]

export default function Footer() {
  const { theme, setTheme } = useTheme()

  return (
    <>
      <footer className="goldroad-footer">
        <div className="goldroad-footer-container">
          <div className="goldroad-footer-main">
            <div className="goldroad-footer-brand">
              <Link
                to="/"
                className="goldroad-footer-logo"
                aria-label="GoldRoad U1 home"
              >
                <img
                  src="/favicon/favicon.png"
                  alt="GoldRoad U1"
                />
              </Link>

              <h2>Your Digital Presence, Built Right!</h2>

              <p>
                Building, improving and managing digital
                experiences for businesses ready to move forward.
              </p>
            </div>

            {footerGroups.map((group) => (
              <div className="goldroad-footer-column" key={group.title}>
                <h3>{group.title}</h3>

                {group.links.map((link) => (
                  <Link
                    key={link.label}
                    to={link.to}
                    className="goldroad-footer-link"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>

          <div className="goldroad-footer-bottom">
            <p>
              © {new Date().getFullYear()} GoldRoad U1.
              All rights reserved.
            </p>

            <div className="goldroad-footer-appearance">
              <span>Appearance</span>

              <div className="goldroad-theme-switch">
                <button
                  type="button"
                  className={theme === 'light' ? 'active' : ''}
                  aria-label="Light theme"
                  aria-pressed={theme === 'light'}
                  onClick={() => setTheme('light')}
                >
                  <LuSun size={17} />
                  <span>Light</span>
                </button>

                <button
                  type="button"
                  className={theme === 'dark' ? 'active' : ''}
                  aria-label="Dark theme"
                  aria-pressed={theme === 'dark'}
                  onClick={() => setTheme('dark')}
                >
                  <LuMoon size={17} />
                  <span>Dark</span>
                </button>
              </div>
            </div>

            <div className="goldroad-footer-legal">
              <Link to="/privacy-policy">Privacy</Link>
              <Link to="/terms">Terms</Link>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        .goldroad-footer {
          position: relative;
          z-index: 1;
          width: 100%;
          margin-top: 60px;
          padding: 76px clamp(24px, 6vw, 100px) 26px;
          border-top: 1px solid var(--border);
          background: color-mix(
            in srgb,
            var(--background) 94%,
            transparent
          );
        }

        .goldroad-footer-container {
          width: min(100%, 1400px);
          margin: 0 auto;
        }

        .goldroad-footer-main {
          display: grid;
          grid-template-columns: minmax(240px, 1.7fr) repeat(3, minmax(130px, 1fr));
          gap: 50px;
          padding-bottom: 64px;
        }

        .goldroad-footer-brand {
          max-width: 340px;
        }

        .goldroad-footer-logo {
          display: inline-flex;
          width: 48px;
          height: 48px;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          border-radius: 12px;
          background: #0A0A0F;
        }

        .goldroad-footer-logo img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .goldroad-footer-brand h2 {
          margin: 22px 0 12px;
          color: var(--foreground);
          font-size: 21px;
          font-weight: 800;
          line-height: 1.35;
        }

        .goldroad-footer-brand p {
          margin: 0;
          color: var(--muted-foreground);
          font-size: 14px;
          line-height: 1.8;
        }

        .goldroad-footer-column {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 16px;
        }

        .goldroad-footer-column h3 {
          margin: 0 0 8px;
          color: var(--foreground);
          font-size: 14px;
          font-weight: 800;
        }

        .goldroad-footer-link {
          color: var(--muted-foreground);
          font-size: 14px;
          text-decoration: none;
          transition: color 200ms ease;
        }

        .goldroad-footer-link:hover,
        .goldroad-footer-legal a:hover {
          color: var(--gold);
        }

        .goldroad-footer-bottom {
          display: flex;
          min-height: 76px;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          border-top: 1px solid var(--border);
        }

        .goldroad-footer-bottom > p {
          margin: 0;
          color: var(--muted-foreground);
          font-size: 12px;
        }

        .goldroad-footer-appearance {
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--muted-foreground);
          font-size: 12px;
        }

        .goldroad-theme-switch {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 4px;
          border: 1px solid var(--border);
          border-radius: 999px;
          background: var(--card);
        }

        .goldroad-theme-switch button {
          display: inline-flex;
          min-height: 34px;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 0 11px;
          border: 0;
          border-radius: 999px;
          background: transparent;
          color: var(--muted-foreground);
          font-size: 12px;
          font-weight: 600;
          transition:
            background-color 200ms ease,
            color 200ms ease;
        }

        .goldroad-theme-switch button.active {
          background: var(--muted);
          color: var(--foreground);
        }

        .goldroad-footer-legal {
          display: flex;
          gap: 20px;
        }

        .goldroad-footer-legal a {
          color: var(--muted-foreground);
          font-size: 12px;
          text-decoration: none;
          transition: color 200ms ease;
        }

        @media (max-width: 950px) {
          .goldroad-footer-main {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 40px;
          }

          .goldroad-footer-brand {
            grid-column: 1 / -1;
          }

          .goldroad-footer-bottom {
            flex-wrap: wrap;
            padding: 20px 0;
          }
        }

        @media (max-width: 560px) {
          .goldroad-footer {
            padding: 60px 22px 20px;
          }

          .goldroad-footer-main {
            gap: 36px 24px;
          }

          .goldroad-footer-bottom {
            align-items: flex-start;
            flex-direction: column;
          }

          .goldroad-footer-appearance {
            flex-wrap: wrap;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .goldroad-footer-link,
          .goldroad-footer-legal a,
          .goldroad-theme-switch button {
            transition: none;
          }
        }
      `}</style>
    </>
  )
}
