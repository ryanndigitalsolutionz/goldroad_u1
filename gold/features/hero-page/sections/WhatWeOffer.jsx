import {
  LuGlobe,
  LuPalette,
  LuShieldCheck,
  LuCreditCard,
  LuFolderCog,
  LuWorkflow,
  LuServer,
  LuArrowUpRight,
} from 'react-icons/lu'
import { Link } from '@tanstack/react-router'

const services = [
  {
    title: 'Domain Registration & Hosting',
    description:
      'Secure your domain and establish reliable hosting for your digital presence.',
    icon: LuGlobe,
  },
  {
    title: 'Website Design & Hosting',
    description:
      'Get a professionally designed website built around your business and its goals.',
    icon: LuServer,
  },
  {
    title: 'Graphic Design',
    description:
      'Strengthen your brand identity with thoughtful and professional visual design.',
    icon: LuPalette,
  },
  {
    title: 'SSL Certificates',
    description:
      'Protect your website with SSL certificates and secure visitor connections.',
    icon: LuShieldCheck,
  },
  {
    title: 'Payment Microservices',
    description:
      'Integrate practical payment solutions into your digital business operations.',
    icon: LuCreditCard,
  },
  {
    title: 'Document Sorting',
    description:
      'Organise scattered digital documents into structured, manageable collections.',
    icon: LuFolderCog,
  },
  {
    title: 'Digital Automation',
    description:
      'Automate repetitive digital tasks and simplify everyday business workflows.',
    icon: LuWorkflow,
  },
]

export default function WhatWeOffer() {
  return (
    <>
      <section className="goldroad-offers">
        <div className="goldroad-offers-container">
          <header className="goldroad-offers-header">
            <span className="goldroad-offers-eyebrow">
              WHAT WE OFFER
            </span>

            <h2>
              Everything your digital presence needs.
            </h2>

            <p>
              From establishing your online identity to managing
              the systems behind it, we provide practical digital
              services to help your business move forward.
            </p>
          </header>

          <div className="goldroad-offers-grid">
            {services.map((service, index) => {
              const Icon = service.icon

              return (
                <article
                  className="goldroad-offer-card"
                  key={service.title}
                >
                  <div className="goldroad-offer-icon">
                    <Icon size={24} />
                  </div>

                  <span className="goldroad-offer-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <Link
                    to="/services"
                    className="goldroad-offer-link"
                    aria-label={`Explore ${service.title}`}
                  >
                    Explore service
                    <LuArrowUpRight size={17} />
                  </Link>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <style>{`
        .goldroad-offers {
          position: relative;
          z-index: 1;
          width: 100%;
          padding: 100px clamp(20px, 6vw, 100px);
          background: transparent;
        }

        .goldroad-offers-container {
          width: min(100%, 1250px);
          margin: 0 auto;
        }

        .goldroad-offers-header {
          max-width: 720px;
          margin-bottom: 52px;
        }

        .goldroad-offers-eyebrow {
          color: var(--teal);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 3px;
        }

        .goldroad-offers-header h2 {
          margin: 18px 0;
          color: var(--foreground);
          font-size: clamp(32px, 4.5vw, 54px);
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -1.5px;
        }

        .goldroad-offers-header p {
          max-width: 620px;
          margin: 0;
          color: var(--muted-foreground);
          font-size: 16px;
          line-height: 1.8;
        }

        .goldroad-offers-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .goldroad-offer-card {
          position: relative;
          display: flex;
          min-height: 280px;
          flex-direction: column;
          align-items: flex-start;
          padding: 28px;
          border: 1px solid var(--border);
          border-radius: 18px;
          background: color-mix(
            in srgb,
            var(--card) 82%,
            transparent
          );
          transition:
            border-color 200ms ease,
            background-color 200ms ease;
        }

        .goldroad-offer-card:hover {
          border-color: var(--gold);
          background: var(--card);
        }

        .goldroad-offer-icon {
          display: flex;
          width: 48px;
          height: 48px;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border);
          border-radius: 14px;
          background: var(--muted);
          color: var(--gold);
        }

        .goldroad-offer-number {
          position: absolute;
          top: 34px;
          right: 28px;
          color: var(--muted-foreground);
          font-size: 12px;
          font-weight: 700;
        }

        .goldroad-offer-card h3 {
          margin: 24px 0 10px;
          color: var(--foreground);
          font-size: 18px;
          font-weight: 700;
        }

        .goldroad-offer-card p {
          margin: 0 0 24px;
          color: var(--muted-foreground);
          font-size: 14px;
          line-height: 1.7;
        }

        .goldroad-offer-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: auto;
          color: var(--gold);
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
        }

        @media (max-width: 950px) {
          .goldroad-offers-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .goldroad-offers {
            padding: 72px 20px;
          }

          .goldroad-offers-grid {
            grid-template-columns: 1fr;
          }

          .goldroad-offer-card {
            min-height: 250px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .goldroad-offer-card {
            transition: none;
          }
        }
      `}</style>
    </>
  )
}
