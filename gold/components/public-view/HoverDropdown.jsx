import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { LuChevronDown } from 'react-icons/lu'

export default function HoverDropdown({
  label,
  items = [],
  className = '',
}) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)
  const triggerRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return

    function handleOutsideClick(event) {
      if (!dropdownRef.current?.contains(event.target)) {
        setIsOpen(false)
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setIsOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  function handleKeyDown(event) {
    if (event.key === 'ArrowDown' && !isOpen) {
      event.preventDefault()
      setIsOpen(true)
    }

    if (event.key === 'ArrowDown' && isOpen) {
      event.preventDefault()
      dropdownRef.current
        ?.querySelector('a')
        ?.focus()
    }
  }

  return (
    <div
      ref={dropdownRef}
      className={`goldroad-dropdown ${className}`}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        ref={triggerRef}
        type="button"
        className="goldroad-dropdown-trigger"
        aria-expanded={isOpen}
        aria-haspopup="true"
        onClick={() => setIsOpen((current) => !current)}
        onKeyDown={handleKeyDown}
      >
        {label}

        <LuChevronDown
          size={16}
          className="goldroad-dropdown-icon"
        />
      </button>

      {isOpen && (
        <div className="goldroad-dropdown-menu">
          <div className="goldroad-dropdown-content">
            {items.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="goldroad-dropdown-item"
                onClick={() => setIsOpen(false)}
              >
                <span className="goldroad-dropdown-item-title">
                  {item.label}
                </span>

                {item.description && (
                  <span className="goldroad-dropdown-item-description">
                    {item.description}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}