
export default function ProjectSwitch({
  value = 'development',
  onChange,
}) {
  const options = [
    {
      label: 'Project under development',
      value: 'development',
    },
    {
      label: 'Existing project',
      value: 'existing',
    },
  ]

  return (
    <>
      <style>{`
        .project-switch {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          max-width: 100%;
          padding: 5px;
          border: 1px solid var(--border);
          border-radius: 999px;
          background: var(--muted);
        }

        .project-switch-option {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 43px;
          padding: 0 19px;
          border: 0;
          border-radius: 999px;
          background: transparent;
          color: var(--muted-foreground);
          font-family: inherit;
          font-size: 14px;
          font-weight: 550;
          white-space: nowrap;
          cursor: pointer;
          transition:
            background 180ms ease,
            color 180ms ease,
            box-shadow 180ms ease;
        }

        .project-switch-option:hover {
          color: var(--foreground);
        }

        .project-switch-option.active {
          background: var(--card);
          color: var(--foreground);
          font-weight: 650;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
        }

        .project-switch-option:focus-visible {
          outline: 2px solid var(--gold);
          outline-offset: 2px;
        }

        @media (max-width: 480px) {
          .project-switch {
            display: flex;
            width: 100%;
          }

          .project-switch-option {
            flex: 1;
            min-width: 0;
            min-height: 42px;
            padding: 0 10px;
            font-size: 12px;
            white-space: normal;
            text-align: center;
          }
        }
      `}</style>

      <div
        className="project-switch"
        role="group"
        aria-label="Select project context"
      >
        {options.map((option) => {
          const active = value === option.value

          return (
            <button
              key={option.value}
              type="button"
              className={`project-switch-option ${active ? 'active' : ''}`}
              aria-pressed={active}
              onClick={() => onChange?.(option.value)}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </>
  )
}
