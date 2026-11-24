import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'

type Props = {
  label: string
  error?: string
  id: string
  multiline?: boolean
} & InputHTMLAttributes<HTMLInputElement> &
  TextareaHTMLAttributes<HTMLTextAreaElement>

export function TextField({ label, error, id, className = '', multiline = false, ...props }: Props) {
  const fieldClass = `w-full rounded-md border bg-white px-3 py-2.5 text-sm outline-none transition focus:border-primary ${error ? 'border-danger' : 'border-line'} ${className}`

  return (
    <label className="block space-y-1.5" htmlFor={id}>
      <span className="text-sm font-medium text-ink">{label}</span>
      {multiline ? (
        <textarea id={id} className={`${fieldClass} min-h-32`} {...props} />
      ) : (
        <input id={id} className={fieldClass} {...props} />
      )}
      {error ? <span className="text-sm text-danger">{error}</span> : null}
    </label>
  )
}
