import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { LuArrowUpRight, LuMenu, LuX } from 'react-icons/lu'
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

  function closeMobileMenu() {
    setMobileOpen(false)
  }

  return (
    <header className="goldroad-public-header">
      <nav
        className="goldroad-navbar"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          className="goldroad-navbar-brand"
          aria-label={`${brandName} home`}
          onClick={closeMobileMenu}
        >
          <img
            src={logoSrc}
            alt={brandName}
          />
        </Link>

        <div className="goldroad-navbar-links">
          {navigation.map((item) => (
            <HoverDropdown
              key={item.label}
              label={item.label}
              items={item.items}
            />
          ))}

          <Link
            to="/projects"
            className="goldroad-navbar-link"
          >
            Projects
          </Link>

          <Link
            to="/about"
            className="goldroad-navbar-link"
          >
            About
          </Link>
        </div>

        <Link
          to={ctaHref}
          className="goldroad-navbar-cta"
        >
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
          {mobileOpen ? (
            <LuX size={23} />
          ) : (
            <LuMenu size={23} />
          )}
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

          <Link
            to="/projects"
            onClick={closeMobileMenu}
          >
            Projects
          </Link>

          <Link
            to="/about"
            onClick={closeMobileMenu}
          >
            About
          </Link>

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
  )
}