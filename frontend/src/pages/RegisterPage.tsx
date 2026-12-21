import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { registerStudent } from '../api/client'
import { ApiError } from '../api/contracts'
import { usePageTitle } from '../components/usePageTitle'
import { Wordmark } from '../components/Wordmark'
import { alternativeFor, findOffer, fitsAge } from '../data/offers'
import { offerPhoto } from '../data/photos'
import { getSource } from '../data/source'
import { BirthDateField, TextField } from '../features/registration/Fields'
import { toFormErrors, toSummary } from '../features/registration/serverErrors'
import {
  EMPTY_FORM,
  MIN_PASSWORD_LENGTH,
  STEP_FIELDS,
  ageOn,
  needsOwnPhone,
  toRequest,
  validate,
  type FormErrors,
  type FormField,
} from '../features/registration/validation'

const STEP_TITLES = ['بيانات الطالب', 'بيانات ولي الأمر', 'بيانات الدخول']
const LAST_STEP = STEP_TITLES.length - 1

const hasErrorIn = (step: number, errors: FormErrors) =>
  STEP_FIELDS[step].some((field) => errors[field])

const newKey = () =>
  // randomUUID is missing when the dev server is opened over plain HTTP.
  crypto.randomUUID?.() ??
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('')

export function RegisterPage() {
  usePageTitle('اعمل حسابك | صانع')

  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const [form, setForm] = useState(EMPTY_FORM)
  const [serverErrors, setServerErrors] = useState<FormErrors>({})
  const [summary, setSummary] = useState('')
  /** Steps the person tried to leave; only those show validation errors. */
  const [attempted, setAttempted] = useState<ReadonlySet<number>>(new Set())
  const [submitting, setSubmitting] = useState(false)
  const submittingRef = useRef(false)
  const lastAttempt = useRef({ body: '', key: '' })
  const headingRef = useRef<HTMLHeadingElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const [focusRequests, setFocusRequests] = useState(0)

  const clientErrors = validate(form)
  const errors: FormErrors = { ...serverErrors, ...clientErrors }

  // The step lives in the URL so the browser's back button moves one step
  // back. A step cannot be opened before the ones preceding it are valid.
  const requested = Number(searchParams.get('step') ?? 1) - 1
  let step = Number.isInteger(requested) ? Math.min(Math.max(requested, 0), LAST_STEP) : 0
  for (let previous = 0; previous < step; previous++) {
    if (hasErrorIn(previous, clientErrors)) step = previous
  }

  const updateParam = (name: string, value: string | null, options?: { replace: boolean }) => {
    const params = new URLSearchParams(searchParams)
    if (value === null) params.delete(name)
    else params.set(name, value)
    setSearchParams(params, options)
  }
  const goTo = (next: number) => updateParam('step', next === 0 ? null : String(next + 1))

  const offer = findOffer(searchParams.get('offer'))
  const age = ageOn(form.dateOfBirth, new Date())
  const outsideAge = offer && !Number.isNaN(age) && !fitsAge(offer, age)
  const alternative = outsideAge ? alternativeFor(offer, age) : undefined

  // Changing the URL re-renders later than local state, so the error to focus
  // waits here until its step is on screen.
  const shownStep = useRef(step)
  const focusErrorOn = useRef<number | null>(null)
  useEffect(() => {
    const stepChanged = shownStep.current !== step
    shownStep.current = step
    if (stepChanged) window.scrollTo(0, 0)
    if (focusErrorOn.current === step) {
      focusErrorOn.current = null
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    } else if (stepChanged) {
      headingRef.current?.focus()
    }
  }, [step, focusRequests])

  const change = (name: FormField, value: string) => {
    setForm((current) => ({ ...current, [name]: value }))
    setServerErrors(({ [name]: _cleared, ...rest }) => rest)
    setSummary('')
  }

  const showErrorsOn = (target: number) => {
    setAttempted((current) => new Set(current).add(target))
    if (target !== step) goTo(target)
    focusErrorOn.current = target
    setFocusRequests((count) => count + 1)
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (submittingRef.current) return

    if (hasErrorIn(step, errors)) return showErrorsOn(step)
    if (step < LAST_STEP) return goTo(step + 1)

    const firstInvalid = STEP_FIELDS.findIndex((_, index) => hasErrorIn(index, errors))
    if (firstInvalid !== -1) return showErrorsOn(firstInvalid)

    const request = toRequest(form, { offerId: offer?.id ?? null, source: getSource() })
    const body = JSON.stringify(request)
    if (lastAttempt.current.body !== body) lastAttempt.current = { body, key: newKey() }

    submittingRef.current = true
    setSubmitting(true)
    setSummary('')
    try {
      const { email } = await registerStudent(request, lastAttempt.current.key)
      navigate('/register/done', { replace: true, state: { email, offerId: offer?.id } })
    } catch (error) {
      const fieldErrors = error instanceof ApiError ? toFormErrors(error) : {}
      const target = STEP_FIELDS.findIndex((_, index) => hasErrorIn(index, fieldErrors))
      if (target === -1) {
        setSummary(toSummary(error))
      } else {
        setServerErrors(fieldErrors)
        showErrorsOn(target)
      }
    } finally {
      submittingRef.current = false
      setSubmitting(false)
    }
  }

  const field = (name: FormField) => ({
    name,
    value: form[name],
    onChange: change,
    error: attempted.has(step) ? errors[name] : undefined,
  })

  const ownPhone = needsOwnPhone(form.dateOfBirth)

  return (
    <>
      <header className="bar">
        <div className="wrap bar-inner">
          <Wordmark />
        </div>
      </header>

      <main className="wrap narrow register">
        <h1>{offer ? 'يلا نسجّلك' : 'اعمل حسابك'}</h1>

        <section className="chosen" aria-label="اختيارك">
          {offer ? (
            <>
              <img className="chosen-photo" src={offerPhoto(offer.id)} alt="" width="960" height="720" />
              <p>
                <strong>{offer.name}</strong>
                <span>
                  {offer.when} · {offer.where}
                </span>
              </p>
              <Link className="text-link" to="/#picker">
                غيّر
              </Link>
            </>
          ) : (
            <>
              <p>لسه مخترتش كامب أو برنامج. تقدر تكمّل وتختار بعدين.</p>
              <Link className="text-link" to="/#picker">
                اختار دلوقتي
              </Link>
            </>
          )}
        </section>

        <ol className="progress" aria-label="خطوات التسجيل">
          {STEP_TITLES.map((title, index) => (
            <li
              key={title}
              className={index < step ? 'done' : index === step ? 'current' : ''}
              aria-current={index === step ? 'step' : undefined}
            >
              <span className="progress-mark" aria-hidden="true">
                {index < step ? '✓' : index + 1}
              </span>
              <span>{title}</span>
              {index < step && <span className="visually-hidden">، مكتملة</span>}
            </li>
          ))}
        </ol>

        <form ref={formRef} onSubmit={submit} noValidate>
          <h2 ref={headingRef} tabIndex={-1}>
            {STEP_TITLES[step]}
          </h2>

          {step === 0 && (
            <>
              <TextField {...field('studentNameAr')} label="اسم الطالب بالعربي" hint="الاسم كامل زي ما تحبه يتكتب على الشهادة." />
              <TextField {...field('studentNameEn')} label="اسم الطالب بالإنجليزي" ltr />
              <BirthDateField
                label="تاريخ ميلاد الطالب"
                value={form.dateOfBirth}
                onChange={change}
                error={field('dateOfBirth').error}
              />
              <div aria-live="polite">
                {outsideAge && (
                  <div className="age-note">
                    <p>
                      {offer.name} من {offer.minAge} لـ {offer.maxAge} سنة.
                      {alternative
                        ? ` الأنسب لسنك: ${alternative.name}.`
                        : ' برامجنا من 10 لـ 19 سنة.'}
                    </p>
                    {alternative && (
                      <button
                        type="button"
                        className="button-plain"
                        onClick={() => updateParam('offer', alternative.id, { replace: true })}
                      >
                        غيّر لـ {alternative.name}
                      </button>
                    )}
                  </div>
                )}
              </div>
              <TextField
                {...field('studentPhone')}
                label="رقم واتساب الطالب"
                type="tel"
                ltr
                optional={!ownPhone}
                hint={
                  ownPhone
                    ? 'أكبر من 15 سنة، فمحتاجين رقمك إنت غير رقم ولي الأمر.'
                    : 'لحد سن 15 ممكن تسيبه فاضي أو تكتب رقم ولي الأمر.'
                }
              />
            </>
          )}

          {step === 1 && (
            <>
              <TextField {...field('parentNameAr')} label="اسم ولي الأمر بالعربي" />
              <TextField {...field('parentNameEn')} label="اسم ولي الأمر بالإنجليزي" ltr />
              <TextField
                {...field('parentPhone')}
                label="رقم واتساب ولي الأمر"
                type="tel"
                ltr
                hint="نفس الرقم ينفع لأكتر من أخ."
              />
              <TextField {...field('parentEmail')} label="إيميل ولي الأمر" type="email" ltr />
            </>
          )}

          {step === 2 && (
            <>
              <TextField
                {...field('email')}
                label="إيميل الطالب"
                type="email"
                autoComplete="username"
                ltr
                hint="هتدخل بيه على حسابك. كل طالب ليه إيميل لوحده."
              />
              <TextField
                {...field('password')}
                label="كلمة السر"
                type="password"
                autoComplete="new-password"
                ltr
                hint={`${MIN_PASSWORD_LENGTH} حروف على الأقل.`}
              />
              <TextField
                {...field('passwordConfirm')}
                label="أكّد كلمة السر"
                type="password"
                autoComplete="new-password"
                ltr
              />
              <p className="privacy">
                البيانات دي بيشوفها الطالب، وفريق صانع المسؤول عن دراسته وتسجيله بس.
              </p>
            </>
          )}

          <div role="alert">{summary && <p className="form-error">{summary}</p>}</div>

          <div className="form-actions">
            <button className="button" type="submit" aria-disabled={submitting}>
              {step < LAST_STEP ? 'كمّل' : submitting ? 'بنعمل الحساب…' : 'اعمل الحساب'}
            </button>
            {step > 0 && !submitting && (
              <button className="button-plain" type="button" onClick={() => goTo(step - 1)}>
                ارجع
              </button>
            )}
          </div>
        </form>
      </main>
    </>
  )
}
