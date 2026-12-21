import { useId, useState, type ReactNode } from 'react'
import type { FormField } from './validation'

interface FieldShellProps {
  id: string
  label: string
  hint?: ReactNode
  error?: string
  optional?: boolean
}

const describedBy = (id: string, hint?: ReactNode, error?: string) =>
  [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined

function FieldNotes({ id, hint, error }: Pick<FieldShellProps, 'id' | 'hint' | 'error'>) {
  return (
    <>
      {hint && (
        <p className="hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </>
  )
}

interface TextFieldProps extends Omit<FieldShellProps, 'id'> {
  name: FormField
  value: string
  onChange: (name: FormField, value: string) => void
  type?: 'text' | 'email' | 'tel' | 'password'
  autoComplete?: string
  /** Emails, phones and English names stay left-to-right inside the RTL page. */
  ltr?: boolean
}

export function TextField({
  name,
  label,
  value,
  onChange,
  hint,
  error,
  optional,
  type = 'text',
  autoComplete = 'off',
  ltr,
}: TextFieldProps) {
  const id = useId()
  const [revealed, setRevealed] = useState(false)
  const isPassword = type === 'password'

  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {optional && <span className="optional"> (اختياري)</span>}
      </label>
      <div className="control">
        <input
          id={id}
          name={name}
          type={isPassword && revealed ? 'text' : type}
          value={value}
          onChange={(event) => onChange(name, event.target.value)}
          autoComplete={autoComplete}
          dir={ltr ? 'ltr' : undefined}
          aria-required={!optional}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy(id, hint, error)}
        />
        {isPassword && (
          <button
            type="button"
            className="reveal"
            onClick={() => setRevealed((shown) => !shown)}
            aria-label={`${revealed ? 'إخفاء' : 'إظهار'} ${label}`}
          >
            {revealed ? 'إخفاء' : 'إظهار'}
          </button>
        )}
      </div>
      <FieldNotes id={id} hint={hint} error={error} />
    </div>
  )
}

const MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
]

const pad = (value: number) => String(value).padStart(2, '0')

interface BirthDateFieldProps extends Omit<FieldShellProps, 'id' | 'optional'> {
  value: string
  onChange: (name: FormField, value: string) => void
}

export function BirthDateField({ label, value, onChange, hint, error }: BirthDateFieldProps) {
  const id = useId()
  const [year = '', month = '', day = ''] = value.split('-')
  const thisYear = new Date().getFullYear()

  const update = (part: Partial<Record<'year' | 'month' | 'day', string>>) => {
    const next = { year, month, day, ...part }
    onChange('dateOfBirth', `${next.year}-${next.month}-${next.day}`)
  }

  const shared = {
    'aria-required': true,
    'aria-invalid': Boolean(error),
    'aria-describedby': describedBy(id, hint, error),
  }

  return (
    <fieldset className="field">
      <legend>{label}</legend>
      <div className="date-parts">
        <select
          {...shared}
          name="dateOfBirth"
          aria-label="اليوم"
          value={day}
          onChange={(event) => update({ day: event.target.value })}
        >
          <option value="">اليوم</option>
          {Array.from({ length: 31 }, (_, i) => (
            <option key={i} value={pad(i + 1)}>
              {i + 1}
            </option>
          ))}
        </select>
        <select
          {...shared}
          aria-label="الشهر"
          value={month}
          onChange={(event) => update({ month: event.target.value })}
        >
          <option value="">الشهر</option>
          {MONTHS.map((monthName, i) => (
            <option key={monthName} value={pad(i + 1)}>
              {monthName}
            </option>
          ))}
        </select>
        <select
          {...shared}
          aria-label="السنة"
          value={year}
          onChange={(event) => update({ year: event.target.value })}
        >
          <option value="">السنة</option>
          {Array.from({ length: 80 }, (_, i) => (
            <option key={i} value={thisYear - i}>
              {thisYear - i}
            </option>
          ))}
        </select>
      </div>
      <FieldNotes id={id} hint={hint} error={error} />
    </fieldset>
  )
}
