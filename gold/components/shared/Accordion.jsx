import { useState } from 'react'
import { LuPlus } from 'react-icons/lu'

export default function Accordion({
  items = [],
  allowMultiple = false,
  className = '',
}) {
  const [openItems, setOpenItems] = useState([])

  function toggleItem(index) {
    setOpenItems((current) => {
      if (current.includes(index)) {
        return current.filter((item) => item !== index)
      }

      return allowMultiple ? [...current, index] : [index]
    })
  }

  return (
    <div className={className}>
      {items.map((item, index) => {
        const isOpen = openItems.includes(index)
        const panelId = `accordion-panel-${index}`
        const triggerId = `accordion-trigger-${index}`

        return (
          <div className="goldroad-accordion-item" key={item.question}>
            <h3 className="goldroad-accordion-heading">
              <button
                id={triggerId}
                type="button"
                className="goldroad-accordion-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(index)}
              >
                <span>{item.question}</span>

                <LuPlus
                  className={[
                    'goldroad-accordion-icon',
                    isOpen ? 'is-open' : '',
                  ].join(' ')}
                  size={21}
                  aria-hidden="true"
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className={[
                'goldroad-accordion-panel',
                isOpen ? 'is-open' : '',
              ].join(' ')}
              aria-hidden={!isOpen}
              inert={!isOpen}
            >
              <div className="goldroad-accordion-answer">
                {item.answer}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
