import { useState } from 'react'
import type { InputHTMLAttributes } from 'react'

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'onBlur'> & {
  value: string
  isValid: (text: string) => boolean
  onCommit: (text: string) => void
}

// Holds half-typed text (a year of "0002", a lone "-") locally so only valid values reach the project.
export function DraftInput({ value, isValid, onCommit, ...props }: Props) {
  const [draft, setDraft] = useState<string | null>(null)
  return (
    <input
      {...props}
      value={draft ?? value}
      aria-invalid={draft !== null && !isValid(draft)}
      onChange={(e) => {
        const text = e.target.value
        setDraft(text)
        if (isValid(text)) onCommit(text)
      }}
      onBlur={() => setDraft(null)}
    />
  )
}
