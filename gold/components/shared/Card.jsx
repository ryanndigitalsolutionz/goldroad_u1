export default function Card({
  children,
  title,
  description,
  header,
  footer,
  className = '',
  padding = 'p-5',
  variant = 'default',
  onClick,
}) {
  const variants = {
    default: 'bg-[#111118] border-[#2A2A38]',
    muted: 'bg-[#1A1A24] border-[#2A2A38]',
    outlined: 'bg-transparent border-[#2A2A38]',
    elevated: 'bg-[#111118] border-[#2A2A38] shadow-lg',
  }

  return (
    <section
      className={[
        'rounded-xl border text-[#F5F5F5]',
        variants[variant] || variants.default,
        padding,
        onClick ? 'cursor-pointer' : '',
        className,
      ].join(' ')}
      onClick={onClick}
    >
      {header || (title || description) ? (
        <header className="mb-4">
          {header}

          {title && (
            <h3 className="text-lg font-semibold">
              {title}
            </h3>
          )}

          {description && (
            <p className="mt-1 text-sm text-[#8A8A9A]">
              {description}
            </p>
          )}
        </header>
      ) : null}

      <div>{children}</div>

      {footer ? (
        <footer className="mt-4 border-t border-[#2A2A38] pt-4">
          {footer}
        </footer>
      ) : null}
    </section>
  )
}
