import type { InputHTMLAttributes, ReactNode } from 'react'

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  icon?: ReactNode
}

export function InputField({ label, icon, id, className = '', ...props }: InputFieldProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-')

  return (
    <label htmlFor={inputId} className="block space-y-2 text-sm text-slate-700">
      <span className="font-medium">{label}</span>
      <div className="flex items-center rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-[0_10px_30px_-20px_rgba(15,23,42,0.35)] transition focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/15">
        {icon ? <span className="mr-3 text-slate-500" aria-hidden="true">{icon}</span> : null}
        <input
          id={inputId}
          className={`w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 ${className}`.trim()}
          {...props}
        />
      </div>
    </label>
  )
}
