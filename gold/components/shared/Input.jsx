
import { forwardRef, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

const Input = forwardRef(function Input({
  label,
  name,
  type = 'text',
  placeholder,
  value,
  defaultValue,
  onChange,
  error,
  hint,
  required = false,
  disabled = false,
  multiline = false,
  rows = 4,
  className = '',
  inputClassName = '',
  ...props
}, ref) {
  const [showPassword, setShowPassword] = useState(false)

  const isPassword = type === 'password'
  const inputType = isPassword && showPassword ? 'text' : type

  const baseClass = [
    'w-full rounded-lg border bg-[#111118] px-4 py-3',
    'text-sm text-[#F5F5F5] placeholder:text-[#8A8A9A]',
    'border-[#2A2A38] focus:border-[#0D7377]',
    'focus:outline-none focus:ring-1 focus:ring-[#0D7377]',
    'disabled:cursor-not-allowed disabled:opacity-50',
    error ? 'border-red-500 focus:border-red-500' : '',
    inputClassName,
  ].join(' ')

  return (
    <div className={['flex flex-col gap-2', className].join(' ')}>
      {label && (
        <label htmlFor={props.id || name} className="text-sm font-medium text-[#F0EDE6]">
          {label}
          {required && <span className="ml-1 text-red-400">*</span>}
        </label>
      )}

      <div className="relative">
        {multiline ? (
          <textarea
            ref={ref}
            id={props.id || name}
            name={name}
            placeholder={placeholder}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            required={required}
            disabled={disabled}
            rows={rows}
            aria-invalid={Boolean(error)}
            className={[baseClass, 'resize-y'].join(' ')}
            {...props}
          />
        ) : (
          <input
            ref={ref}
            id={props.id || name}
            name={name}
            type={inputType}
            placeholder={placeholder}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            required={required}
            disabled={disabled}
            aria-invalid={Boolean(error)}
            className={[
              baseClass,
              isPassword ? 'pr-12' : '',
            ].join(' ')}
            {...props}
          />
        )}

        {isPassword && !multiline && (
          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8A8A9A]"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      {error && (
        <p className="text-xs text-red-400" role="alert">
          {error}
        </p>
      )}

      {!error && hint && (
        <p className="text-xs text-[#8A8A9A]">{hint}</p>
      )}
    </div>
  )
})

export default Input
