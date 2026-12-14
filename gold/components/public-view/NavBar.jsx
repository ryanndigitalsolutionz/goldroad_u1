import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import {
  LuArrowUpRight,
  LuMenu,
  LuX,
  LuSearch,
} from 'react-icons/lu'
import HoverDropdown from './HoverDropdown'

const navigation = [
  {
    label: 'Services',
    items: [
      {
        label: 'Website Development',
        description: 'Build your digital presence.',
        href: '/services/website-development',
      },
      {
        label: 'Website Management',
        description: 'Maintain and improve your website.',
        href: '/services/website-management',
      },
      {
        label: 'Graphic Design',
        description: 'Build a stronger brand identity.',
        href: '/services/graphic-design',
      },
      {
        label: 'Digital Infrastructure',
        description: 'Domains, hosting and SSL certificates.',
        href: '/services/digital-infrastructure',
      },
      {
        label: 'Business Systems',
        description: 'Payments, document sorting and automation.',
        href: '/services/business-systems',
      },
    ],
  },
  {
    label: 'Solutions',
    items: [
      {
        label: 'For New Websites',
        href: '/solutions/new-websites',
      },
      {
        label: 'For Existing Websites',
        href: '/solutions/existing-websites',
      },
      {
        label: 'For Growing Businesses',
        href: '/solutions/businesses',
      },
    ],
  },
]

export default function NavBar({
  logoSrc = '/logo/favicon.png',
  brandName = 'GoldRoad U1',
  ctaLabel = 'Describe your Site',
  ctaHref = '/describe-your-site',
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')

  function closeMobileMenu() {
    setMobileOpen(false)
  }

  return (
    <>
      <header className="goldroad-public-header">
        <nav
          className="goldroad-navbar"
          aria-label="Main navigation"
        >
          <Link
            to="/"
            className="goldroad-navbar-brand"
            aria-label={`${brandName} home`}
          >
            <img src={logoSrc} alt={brandName} />
          </Link>

          <div className="goldroad-navbar-links">
            {navigation.map((item) => (
              <HoverDropdown
                key={item.label}
                label={item.label}
                items={item.items}
              />
            ))}

            <Link to="/projects" className="goldroad-navbar-link">
              Projects
            </Link>

            <Link to="/about" className="goldroad-navbar-link">
              About
            </Link>
          </div>

          <form
            className="goldroad-navbar-search"
            onSubmit={(event) => event.preventDefault()}
            role="search"
          >
            <LuSearch size={19} />

            <input
              type="search"
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="Search services..."
              aria-label="Search GoldRoad services"
            />
          </form>

          <Link to={ctaHref} className="goldroad-navbar-cta">
            {ctaLabel}
            <LuArrowUpRight size={19} />
          </Link>

          <button
            type="button"
            className="goldroad-mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileOpen}
            aria-controls="goldroad-mobile-navigation"
            onClick={() => setMobileOpen((current) => !current)}
          >
            {mobileOpen ? <LuX size={23} /> : <LuMenu size={23} />}
          </button>
        </nav>

        {mobileOpen && (
          <div
            id="goldroad-mobile-navigation"
            className="goldroad-mobile-menu"
          >
            {navigation.map((item) => (
              <section key={item.label}>
                <h3>{item.label}</h3>

                {item.items.map((link) => (
                  <Link
                    key={link.label}
                    to={link.href}
                    onClick={closeMobileMenu}
                  >
                    {link.label}
                  </Link>
                ))}
              </section>
            ))}

            <Link to="/projects" onClick={closeMobileMenu}>
              Projects
            </Link>

            <Link to="/about" onClick={closeMobileMenu}>
              About
            </Link>

            <form
              className="goldroad-mobile-search"
              onSubmit={(event) => event.preventDefault()}
            >
              <LuSearch size={19} />
              <input
                type="search"
                placeholder="Search services..."
                aria-label="Search GoldRoad services"
              />
            </form>

            <Link
              to={ctaHref}
              className="goldroad-mobile-cta"
              onClick={closeMobileMenu}
            >
              {ctaLabel}
              <LuArrowUpRight size={18} />
            </Link>
          </div>
        )}
      </header>

      <style>{`
        .goldroad-public-header {
          position: relative;
          z-index: 40;
          width: 100%;
          padding: 16px clamp(20px, 5vw, 80px);
        }

        .goldroad-navbar {
          display: flex;
          width: 100%;
          min-height: 76px;
          align-items: center;
          justify-content: space-between;
          gap: clamp(20px, 3vw, 48px);
          padding: 0;
          border: 0;
          border-radius: 0;
          background: transparent;
          color: var(--foreground);
        }

        .goldroad-navbar-brand {
          display: flex;
          flex: 0 0 190px;
          height: 66px;
          align-items: center;
          justify-content: flex-start;
          overflow: hidden;
          background: #0A0A0F;
        }

        .goldroad-navbar-brand img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          transform: scale(1.2);
        }

        .goldroad-navbar-links {
          display: flex;
          flex: 1;
          align-items: center;
          justify-content: center;
          gap: clamp(20px, 3vw, 48px);
          white-space: nowrap;
        }

        .goldroad-navbar-link {
          color: inherit;
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          transition: color 200ms ease;
        }

        .goldroad-navbar-link:hover {
          color: var(--gold);
        }

        .goldroad-navbar-search,
        .goldroad-mobile-search {
          display: flex;
          min-width: 180px;
          align-items: center;
          gap: 10px;
          color: var(--muted-foreground);
        }

        .goldroad-navbar-search input,
        .goldroad-mobile-search input {
          width: 100%;
          min-width: 0;
          border: 0;
          outline: none;
          background: transparent;
          color: var(--foreground);
          font-size: 14px;
        }

        .goldroad-navbar-search input::placeholder,
        .goldroad-mobile-search input::placeholder {
          color: var(--muted-foreground);
        }

        .goldroad-navbar-search input:focus-visible,
        .goldroad-mobile-search input:focus-visible {
          outline: none;
        }

        .goldroad-navbar-cta {
          display: inline-flex;
          flex-shrink: 0;
          min-height: 54px;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 0 22px;
          border-radius: 999px;
          background: var(--gold);
          color: #0A0A0F;
          font-size: 14px;
          font-weight: 800;
          text-decoration: none;
          white-space: nowrap;
        }

        .goldroad-mobile-toggle,
        .goldroad-mobile-menu {
          display: none;
        }

        @media (max-width: 1050px) {
          .goldroad-navbar {
            gap: 20px;
          }

          .goldroad-navbar-brand {
            flex-basis: 160px;
          }

          .goldroad-navbar-links {
            gap: 18px;
          }

          .goldroad-navbar-search {
            min-width: 140px;
          }
        }

        @media (max-width: 760px) {
          .goldroad-public-header {
            padding: 12px 18px;
          }

          .goldroad-navbar {
            min-height: 66px;
          }

          .goldroad-navbar-brand {
            flex-basis: 190px;
            height: 58px;
          }

          .goldroad-navbar-links,
          .goldroad-navbar-search,
          .goldroad-navbar-cta {
            display: none;
          }

          .goldroad-mobile-toggle {
            display: flex;
            width: 46px;
            height: 46px;
            align-items: center;
            justify-content: center;
            border: 1px solid var(--border);
            border-radius: 50%;
            background: var(--card);
            color: var(--foreground);
          }

          .goldroad-mobile-menu {
            display: grid;
            gap: 22px;
            margin-top: 12px;
            padding: 24px;
            border: 1px solid var(--border);
            border-radius: 20px;
            background: var(--card);
            color: var(--foreground);
          }

          .goldroad-mobile-menu section {
            display: grid;
            gap: 12px;
          }

          .goldroad-mobile-menu h3 {
            margin: 0;
            color: var(--gold);
            font-size: 14px;
          }

          .goldroad-mobile-menu a {
            color: var(--foreground);
            text-decoration: none;
          }

          .goldroad-mobile-search {
            min-height: 44px;
            padding: 0 12px;
            border: 1px solid var(--border);
            border-radius: 10px;
            background: var(--background);
          }
        }
      `}</style>
    </>
  )
}
