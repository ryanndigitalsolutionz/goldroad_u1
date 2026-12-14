import { Link } from '@tanstack/react-router'
import { LuArrowUpRight } from 'react-icons/lu'

export default function HeroSection() {
  return (
    <>
      <section className="goldroad-hero">
        <div className="goldroad-hero-content">
          <span className="goldroad-hero-eyebrow">
            DIGITAL SERVICES & WEB MANAGEMENT
          </span>

          <h1 className="goldroad-hero-title">
            Your Digital Presence,
            <span>Built Right!</span>
          </h1>

          <p className="goldroad-hero-description">
            From website development and management to digital
            infrastructure and business automation, GoldRoad U1
            helps you build, manage and improve your digital presence.
          </p>

          <div className="goldroad-hero-actions">
            <Link
              to="/describe-your-site"
              className="goldroad-hero-cta"
            >
              Describe your Site
              <LuArrowUpRight size={20} />
            </Link>
          </div>

          <p className="goldroad-hero-note">
            Already have a website? We can help you manage it.
          </p>
        </div>
      </section>

      <style>{`
        .goldroad-hero {
          position: relative;
          z-index: 1;
          display: flex;
          width: 100%;
          min-height: 680px;
          align-items: center;
          justify-content: center;
          padding: 100px 24px 120px;
          background: transparent;
          text-align: center;
        }

        .goldroad-hero-content {
          width: min(100%, 1000px);
          margin: 0 auto;
        }

        .goldroad-hero-eyebrow {
          display: inline-block;
          margin-bottom: 28px;
          color: var(--teal);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 3px;
        }

        .goldroad-hero-title {
          margin: 0;
          color: var(--foreground);
          font-size: clamp(44px, 7vw, 88px);
          font-weight: 800;
          line-height: 1.08;
          letter-spacing: -3px;
        }

        .goldroad-hero-title span {
          display: block;
          margin-top: 8px;
          color: var(--gold);
        }

        .goldroad-hero-description {
          max-width: 680px;
          margin: 28px auto 0;
          color: var(--muted-foreground);
          font-size: clamp(15px, 1.5vw, 18px);
          line-height: 1.8;
        }

        .goldroad-hero-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 36px;
        }

        .goldroad-hero-cta {
          display: inline-flex;
          min-height: 58px;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 0 28px;
          border-radius: 999px;
          background: var(--gold);
          color: #0A0A0F;
          font-size: 15px;
          font-weight: 800;
          text-decoration: none;
          transition: background-color 200ms ease;
        }

        .goldroad-hero-cta:hover {
          background: var(--gold-light);
        }

        .goldroad-hero-note {
          margin-top: 22px;
          color: var(--muted-foreground);
          font-size: 13px;
        }

        @media (max-width: 600px) {
          .goldroad-hero {
            min-height: 580px;
            padding: 80px 22px;
          }

          .goldroad-hero-title {
            letter-spacing: -1.5px;
          }

          .goldroad-hero-description {
            line-height: 1.7;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .goldroad-hero-cta {
            transition: none;
          }
        }
      `}</style>
    </>
  )
}
