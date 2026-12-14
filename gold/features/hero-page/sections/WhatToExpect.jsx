import {
  LuMessageSquareText,
  LuClipboardList,
  LuFilePenLine,
  LuRocket,
} from 'react-icons/lu'
import { Link } from '@tanstack/react-router'

const stages = [
  {
    number: '01',
    title: 'Tell us what you need',
    description:
      'Describe your website, business goals and the services you are interested in. Let us understand what you want to achieve.',
    icon: LuMessageSquareText,
  },
  {
    number: '02',
    title: 'Review your project',
    description:
      'Our team reviews your requirements, discusses the project scope and identifies the features and infrastructure your project needs.',
    icon: LuClipboardList,
  },
  {
    number: '03',
    title: 'Agree on the terms',
    description:
        'We present the proposed cost, deliverables, milestones and payment arrangement. Development begins once the terms are agreed upon.',
    icon: LuFilePenLine,
  },
  {
    number: '04',
    title: 'Watch your project take shape',
    description:
      'Follow development progress through your customer workspace, review updates and collaborate with our team throughout delivery.',
    icon: LuRocket,
  },
]

export default function WhatToExpect() {
  return (
    <>
      <section className="goldroad-expect">
        <div className="goldroad-expect-container">
          <header className="goldroad-expect-header">
            <span className="goldroad-expect-eyebrow">
              THE PROCESS
            </span>

            <h2>
              From your idea
              <span> to your digital presence.</span>
            </h2>

            <p>
              Getting started shouldn't be complicated.
              Here's what working with GoldRoad U1 looks like.
            </p>
          </header>

          <div className="goldroad-expect-stages">
            {stages.map((stage) => {
              const Icon = stage.icon

              return (
                <article
                  className="goldroad-expect-stage"
                  key={stage.number}
                >
                  <div className="goldroad-expect-stage-top">
                    <span className="goldroad-expect-number">
                      {stage.number}
                    </span>

                    <div className="goldroad-expect-icon">
                      <Icon size={23} />
                    </div>
                  </div>

                  <h3>{stage.title}</h3>

                  <p>{stage.description}</p>
                </article>
              )
            })}
          </div>

          <div className="goldroad-expect-footer">
            <p>
              Have a project in mind?
              <span> Let's talk about it.</span>
            </p>

            <Link
              to="/describe-your-site"
              className="goldroad-expect-cta"
            >
              Describe your Site
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .goldroad-expect {
          position: relative;
          z-index: 1;
          width: 100%;
          padding: 110px clamp(24px, 6vw, 100px);
          background: transparent;
        }

        .goldroad-expect-container {
          width: min(100%, 1250px);
          margin: 0 auto;
        }

        .goldroad-expect-header {
          max-width: 720px;
          margin-bottom: 58px;
        }

        .goldroad-expect-eyebrow {
          color: var(--teal);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 3px;
        }

        .goldroad-expect-header h2 {
          margin: 18px 0;
          color: var(--foreground);
          font-size: clamp(34px, 4.5vw, 56px);
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -1.8px;
        }

        .goldroad-expect-header h2 span {
          color: var(--gold);
        }

        .goldroad-expect-header p {
          max-width: 620px;
          margin: 0;
          color: var(--muted-foreground);
          font-size: 16px;
          line-height: 1.8;
        }

        .goldroad-expect-stages {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
        }

        .goldroad-expect-stage {
          min-width: 0;
          padding: 30px 24px 34px;
          border-right: 1px solid var(--border);
        }

        .goldroad-expect-stage:first-child {
          padding-left: 0;
        }

        .goldroad-expect-stage:last-child {
          padding-right: 0;
          border-right: 0;
        }

        .goldroad-expect-stage-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 36px;
        }

        .goldroad-expect-number {
          color: var(--muted-foreground);
          font-size: 13px;
          font-weight: 700;
        }

        .goldroad-expect-icon {
          display: flex;
          width: 48px;
          height: 48px;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border);
          border-radius: 14px;
          background: var(--card);
          color: var(--gold);
        }

        .goldroad-expect-stage h3 {
          margin: 0 0 12px;
          color: var(--foreground);
          font-size: 18px;
          font-weight: 700;
          line-height: 1.4;
        }

        .goldroad-expect-stage p {
          margin: 0;
          color: var(--muted-foreground);
          font-size: 14px;
          line-height: 1.8;
        }

        .goldroad-expect-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          margin-top: 38px;
        }

        .goldroad-expect-footer p {
          margin: 0;
          color: var(--foreground);
          font-size: 18px;
          font-weight: 700;
        }

        .goldroad-expect-footer p span {
          color: var(--muted-foreground);
          font-weight: 500;
        }

        .goldroad-expect-cta {
          display: inline-flex;
          min-height: 52px;
          align-items: center;
          justify-content: center;
          padding: 0 24px;
          border-radius: 999px;
          background: var(--gold);
          color: #0A0A0F;
          font-size: 14px;
          font-weight: 800;
          text-decoration: none;
          transition: background-color 200ms ease;
        }

        .goldroad-expect-cta:hover {
          background: var(--gold-light);
        }

        @media (max-width: 950px) {
          .goldroad-expect-stages {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .goldroad-expect-stage:nth-child(2) {
            border-right: 0;
          }

          .goldroad-expect-stage:nth-child(3),
          .goldroad-expect-stage:nth-child(4) {
            border-top: 1px solid var(--border);
          }

          .goldroad-expect-stage:nth-child(3) {
            padding-left: 0;
          }

          .goldroad-expect-stage:nth-child(4) {
            padding-right: 0;
          }
        }

        @media (max-width: 600px) {
          .goldroad-expect {
            padding: 76px 20px;
          }

          .goldroad-expect-stages {
            grid-template-columns: 1fr;
          }

          .goldroad-expect-stage,
          .goldroad-expect-stage:first-child,
          .goldroad-expect-stage:last-child {
            padding: 26px 0;
            border-right: 0;
            border-bottom: 1px solid var(--border);
          }

          .goldroad-expect-stage:last-child {
            border-bottom: 0;
          }

          .goldroad-expect-stage-top {
            margin-bottom: 22px;
          }

          .goldroad-expect-footer {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .goldroad-expect-cta {
            transition: none;
          }
        }
      `}</style>
    </>
  )
}