import {
  LuLayers3,
  LuRefreshCw,
  LuPuzzle,
  LuClipboardCheck,
  LuUsers,
  LuArrowUpRight,
} from 'react-icons/lu'
import { Link } from '@tanstack/react-router'

const advantages = [
  {
    icon: LuLayers3,
    title: 'One Digital Partner',
    description:
      'Access multiple digital services through one coordinated service platform instead of managing disconnected providers.',
  },
  {
    icon: LuRefreshCw,
    title: 'Beyond Development',
    description:
      'Our work does not have to end when your website launches. We also provide ongoing website management and maintenance.',
  },
  {
    icon: LuPuzzle,
    title: 'Solutions That Fit',
    description:
      'Choose the services and capabilities relevant to your business instead of committing to an unnecessarily complicated package.',
  },
  {
    icon: LuClipboardCheck,
    title: 'Structured Delivery',
    description:
      'Keep track of your project, its progress, agreed deliverables and ongoing service requirements.',
  },
  {
    icon: LuUsers,
    title: 'A Service Relationship',
    description:
      'Work with a digital service partner that can support your business as its online needs evolve.',
  },
]

export default function WhyChooseUs() {
  return (
    <>
      <section className="goldroad-why">
        <div className="goldroad-why-container">
          <div className="goldroad-why-intro">
            <span className="goldroad-why-eyebrow">
              WHY GOLDROAD U1
            </span>

            <h2>
              Your digital presence deserves
              <span> more than a quick fix.</span>
            </h2>

            <p>
              Building a website is only one part of establishing
              your digital presence. You also need the right
              infrastructure, tools and continued support.
            </p>

            <Link
              to="/describe-your-site"
              className="goldroad-why-cta"
            >
              Let's get started
              <LuArrowUpRight size={19} />
            </Link>
          </div>

          <div className="goldroad-why-list">
            {advantages.map((advantage, index) => {
              const Icon = advantage.icon

              return (
                <article
                  className="goldroad-why-item"
                  key={advantage.title}
                >
                  <span className="goldroad-why-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="goldroad-why-item-icon">
                    <Icon size={21} />
                  </div>

                  <div className="goldroad-why-item-content">
                    <h3>{advantage.title}</h3>
                    <p>{advantage.description}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <style>{`
        .goldroad-why {
          position: relative;
          z-index: 1;
          width: 100%;
          padding: 110px clamp(24px, 6vw, 100px);
          background: transparent;
        }

        .goldroad-why-container {
          display: grid;
          grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
          gap: clamp(55px, 9vw, 130px);
          width: min(100%, 1350px);
          margin: 0 auto;
        }

        .goldroad-why-intro {
          position: sticky;
          top: 100px;
          align-self: start;
        }

        .goldroad-why-eyebrow {
          color: var(--teal);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 3px;
        }

        .goldroad-why-intro h2 {
          margin: 20px 0;
          color: var(--foreground);
          font-size: clamp(34px, 4vw, 54px);
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -1.8px;
        }

        .goldroad-why-intro h2 span {
          color: var(--gold);
        }

        .goldroad-why-intro > p {
          max-width: 470px;
          margin: 0;
          color: var(--muted-foreground);
          font-size: 16px;
          line-height: 1.85;
        }

        .goldroad-why-cta {
          display: inline-flex;
          min-height: 50px;
          align-items: center;
          gap: 10px;
          margin-top: 30px;
          padding: 0 21px;
          border-radius: 999px;
          background: var(--gold);
          color: #0A0A0F;
          font-size: 14px;
          font-weight: 800;
          text-decoration: none;
          transition: background-color 200ms ease;
        }

        .goldroad-why-cta:hover {
          background: var(--gold-light);
        }

        .goldroad-why-list {
          border-top: 1px solid var(--border);
        }

        .goldroad-why-item {
          display: grid;
          grid-template-columns: 34px 44px minmax(0, 1fr);
          align-items: start;
          gap: 20px;
          padding: 28px 0;
          border-bottom: 1px solid var(--border);
        }

        .goldroad-why-number {
          padding-top: 5px;
          color: var(--muted-foreground);
          font-size: 12px;
          font-weight: 700;
        }

        .goldroad-why-item-icon {
          display: flex;
          width: 42px;
          height: 42px;
          align-items: center;
          justify-content: center;
          color: var(--gold);
        }

        .goldroad-why-item-content h3 {
          margin: 0 0 8px;
          color: var(--foreground);
          font-size: 18px;
          font-weight: 700;
        }

        .goldroad-why-item-content p {
          max-width: 530px;
          margin: 0;
          color: var(--muted-foreground);
          font-size: 14px;
          line-height: 1.8;
        }

        @media (max-width: 850px) {
          .goldroad-why-container {
            grid-template-columns: 1fr;
            gap: 50px;
          }

          .goldroad-why-intro {
            position: static;
          }
        }

        @media (max-width: 560px) {
          .goldroad-why {
            padding: 76px 20px;
          }

          .goldroad-why-item {
            grid-template-columns: 26px 34px minmax(0, 1fr);
            gap: 12px;
            padding: 24px 0;
          }

          .goldroad-why-item-icon {
            width: 34px;
            height: 34px;
          }

          .goldroad-why-item-content h3 {
            font-size: 16px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .goldroad-why-cta {
            transition: none;
          }
        }
      `}</style>
    </>
  )
}
