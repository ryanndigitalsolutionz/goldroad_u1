import { useEffect } from 'react'
import { LuX } from 'react-icons/lu'

export default function Toast({
  title = 'Notification',
  message,
  duration = 4000,
  onClose,
  visible = true,
}) {
  useEffect(() => {
    if (!visible || duration <= 0) return

    const timeout = setTimeout(() => {
      onClose?.()
    }, duration)

    return () => clearTimeout(timeout)
  }, [visible, duration, onClose])

  return (
    <>
      <style>{`
        .goldroad-toast {
          position: fixed;
          top: 24px;
          right: 24px;
          z-index: 9999;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 20px;
          width: min(390px, calc(100vw - 32px));
          padding: 17px 16px;
          border: 1px solid var(--border);
          border-radius: 14px;
          background: var(--card);
          color: var(--toast-accent);
          box-shadow: 0 8px 28px rgba(0, 0, 0, 0.12);
          opacity: 0;
          transform: translateY(-12px);
          pointer-events: none;
          transition: opacity 220ms ease, transform 220ms ease;
        }

        [data-theme="dark"] .goldroad-toast {
          --toast-accent: #D4A017;
        }

        [data-theme="light"] .goldroad-toast {
          --toast-accent: #0D7377;
        }

        .goldroad-toast.visible {
          opacity: 1;
          transform: translateY(0);
          pointer-events: auto;
        }

        .goldroad-toast-content {
          min-width: 0;
        }

        .goldroad-toast-title {
          margin: 0;
          color: var(--toast-accent);
          font-size: 15px;
          font-weight: 650;
          line-height: 1.4;
        }

        .goldroad-toast-message {
          margin: 5px 0 0;
          color: var(--muted-foreground);
          font-size: 14px;
          line-height: 1.5;
        }

        .goldroad-toast-close {
          display: grid;
          flex-shrink: 0;
          width: 30px;
          height: 30px;
          place-items: center;
          border: 0;
          border-radius: 7px;
          background: transparent;
          color: var(--muted-foreground);
          cursor: pointer;
          transition: background 180ms ease, color 180ms ease;
        }

        .goldroad-toast-close:hover {
          background: var(--muted);
          color: var(--toast-accent);
        }

        @media (max-width: 480px) {
          .goldroad-toast {
            top: 16px;
            right: 16px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .goldroad-toast {
            transition: none;
          }
        }
      `}</style>

      <div
        className={`goldroad-toast ${visible ? 'visible' : ''}`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="goldroad-toast-content">
          {title && <h3 className="goldroad-toast-title">{title}</h3>}
          {message && (
            <p className="goldroad-toast-message">{message}</p>
          )}
        </div>

        {onClose && (
          <button
            type="button"
            className="goldroad-toast-close"
            onClick={onClose}
            aria-label="Dismiss notification"
          >
            <LuX size={18} />
          </button>
        )}
      </div>
    </>
  )
}
