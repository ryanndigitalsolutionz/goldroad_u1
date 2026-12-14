import { useEffect } from 'react'
import { FiX } from 'react-icons/fi'

export default function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
  closeOnBackdrop = true,
  showCloseButton = true,
}) {
  useEffect(() => {
    if (!isOpen) return

    const handleEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-6xl',
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onMouseDown={(event) => {
        if (
          closeOnBackdrop &&
          event.target === event.currentTarget
        ) {
          onClose()
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
        className={[
          'relative w-full overflow-y-auto rounded-2xl',
          'border border-[#2A2A38] bg-[#111118] text-[#F5F5F5]',
          'max-h-[90vh]',
          sizes[size] || sizes.md,
        ].join(' ')}
      >
        {(title || showCloseButton) && (
          <header className="flex items-start justify-between gap-4 border-b border-[#2A2A38] p-5">
            <div>
              {title && (
                <h2 id="modal-title" className="text-xl font-semibold">
                  {title}
                </h2>
              )}

              {description && (
                <p className="mt-1 text-sm text-[#8A8A9A]">
                  {description}
                </p>
              )}
            </div>

            {showCloseButton && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-lg p-2 text-[#8A8A9A] transition-colors hover:bg-[#1A1A24] hover:text-white"
              >
                <FiX size={20} />
              </button>
            )}
          </header>
        )}

        <div className="p-5">
          {children}
        </div>

        {footer && (
          <footer className="border-t border-[#2A2A38] p-5">
            {footer}
          </footer>
        )}
      </section>
    </div>
  )
}
