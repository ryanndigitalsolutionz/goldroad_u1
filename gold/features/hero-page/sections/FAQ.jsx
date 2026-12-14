import Accordion from '../../../components/shared/Accordion'
import { faqData } from '../data/faqData'

export default function FAQ() {
  return (
    <>
      <section className="goldroad-faq">
        <div className="goldroad-faq-container">
          <header className="goldroad-faq-heading">
            <span>GOT QUESTIONS?</span>
            <h2>Questions<br />Before You<br />Join Us.</h2>
          </header>

          <div className="goldroad-faq-content">
            <Accordion
              items={faqData}
              allowMultiple={false}
              className="goldroad-faq-accordion"
            />
          </div>
        </div>
      </section>

      <style>{`
        .goldroad-faq {
          position: relative;
          z-index: 1;
          width: 100%;
          padding: 110px clamp(24px, 7vw, 120px);
          background: transparent;
        }

        .goldroad-faq-container {
          display: grid;
          width: min(100%, 1500px);
          grid-template-columns: minmax(240px, 0.75fr) minmax(0, 1.5fr);
          align-items: start;
          gap: clamp(50px, 9vw, 150px);
          margin: 0 auto;
        }

        .goldroad-faq-heading {
          position: sticky;
          top: 100px;
        }

        .goldroad-faq-heading > span {
          color: var(--teal);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 3px;
        }

        .goldroad-faq-heading h2 {
          margin: 18px 0 0;
          color: var(--foreground);
          font-size: clamp(34px, 4vw, 58px);
          font-weight: 800;
          line-height: 1.12;
          letter-spacing: -2px;
        }

        .goldroad-faq-content {
          min-width: 0;
        }

        .goldroad-faq-accordion {
          border-top: 1px solid var(--border);
        }

        .goldroad-accordion-item {
          border-bottom: 1px solid var(--border);
        }

        .goldroad-accordion-heading {
          margin: 0;
        }

        .goldroad-accordion-trigger {
          display: flex;
          width: 100%;
          min-height: 82px;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          padding: 20px 8px;
          border: 0;
          background: transparent;
          color: var(--foreground);
          text-align: left;
          font-size: clamp(15px, 1.3vw, 19px);
          font-weight: 600;
        }

        .goldroad-accordion-icon {
          flex-shrink: 0;
          color: var(--muted-foreground);
          transition: transform 300ms ease, color 300ms ease;
        }

        .goldroad-accordion-icon.is-open {
          transform: rotate(45deg);
          color: var(--gold);
        }

        .goldroad-accordion-panel {
          display: grid;
          grid-template-rows: 0fr;
          opacity: 0;
          transition:
            grid-template-rows 350ms ease,
            opacity 250ms ease;
        }

        .goldroad-accordion-panel.is-open {
          grid-template-rows: 1fr;
          opacity: 1;
        }

        .goldroad-accordion-answer {
          overflow: hidden;
          padding: 0 44px 0 8px;
          color: var(--muted-foreground);
          font-size: 14px;
          line-height: 1.8;
          transition: padding 350ms ease;
        }

        .goldroad-accordion-panel.is-open .goldroad-accordion-answer {
          padding-bottom: 25px;
        }

        .goldroad-accordion-trigger:focus-visible {
          outline: 2px solid var(--gold);
          outline-offset: -2px;
        }

        @media (max-width: 760px) {
          .goldroad-faq {
            padding: 76px 22px;
          }

          .goldroad-faq-container {
            grid-template-columns: 1fr;
            gap: 36px;
          }

          .goldroad-faq-heading {
            position: static;
          }

          .goldroad-faq-heading h2 br {
            display: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .goldroad-accordion-icon,
          .goldroad-accordion-panel,
          .goldroad-accordion-answer {
            transition: none;
          }
        }
      `}</style>
    </>
  )
}
