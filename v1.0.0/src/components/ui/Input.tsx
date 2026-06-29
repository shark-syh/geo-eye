import { InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-ink mb-2">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`
            w-full px-5 py-3 text-sm
            bg-white/70 backdrop-blur-xl border border-ink/8 rounded-2xl
            text-ink placeholder:text-ink-faint
            focus:outline-none focus:ring-2 focus:ring-ink/15 focus:border-ink/20
            transition-all duration-300 ease-[cubic-bezier(0.25,1,0.2,1)]
            ${error ? 'border-red-400/60 focus:ring-red-200 focus:border-red-400/60' : ''}
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="mt-1.5 text-xs text-red-500">{error}</p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input
