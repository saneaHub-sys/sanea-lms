import type { RegisterStudentRequest } from '../../api/contracts'

export interface RegistrationForm {
  studentNameAr: string
  studentNameEn: string
  /** ISO date, or a partial one such as "2012--" while it is being chosen. */
  dateOfBirth: string
  studentPhone: string
  parentNameAr: string
  parentNameEn: string
  parentPhone: string
  parentEmail: string
  email: string
  password: string
  passwordConfirm: string
}

export type FormField = keyof RegistrationForm
export type FormErrors = Partial<Record<FormField, string>>

export const EMPTY_FORM: RegistrationForm = {
  studentNameAr: '',
  studentNameEn: '',
  dateOfBirth: '',
  studentPhone: '',
  parentNameAr: '',
  parentNameEn: '',
  parentPhone: '',
  parentEmail: '',
  email: '',
  password: '',
  passwordConfirm: '',
}

/** Order matters: the first field with an error receives focus. */
export const STEP_FIELDS: readonly (readonly FormField[])[] = [
  ['studentNameAr', 'studentNameEn', 'dateOfBirth', 'studentPhone'],
  ['parentNameAr', 'parentNameEn', 'parentPhone', 'parentEmail'],
  ['email', 'password', 'passwordConfirm'],
]

export const MIN_PASSWORD_LENGTH = 8
/** Students above this age need a phone of their own (AUTH-04, AUTH-05). */
export const MAX_AGE_SHARING_PARENT_PHONE = 15

export const messages = {
  required: 'الخانة دي مطلوبة.',
  arabicName: 'اكتب الاسم بحروف عربي.',
  englishName: 'اكتب الاسم بحروف إنجليزي.',
  dateIncomplete: 'اختر اليوم والشهر والسنة.',
  dateInvalid: 'التاريخ ده مش موجود. راجع اليوم والشهر.',
  dateFuture: 'تاريخ الميلاد مينفعش يكون في المستقبل.',
  phone: 'اكتب رقم صحيح زي 01012345678، أو رقم دولي يبدأ بـ +.',
  studentPhoneRequired: 'رقم الطالب مطلوب لو أكبر من 15 سنة.',
  phonesMatch: 'الطالب أكبر من 15 سنة، فلازم رقمه يكون غير رقم ولي الأمر.',
  email: 'اكتب إيميل صحيح زي name@example.com.',
  emailTaken: 'فيه حساب بالإيميل ده. استخدم إيميل تاني للطالب.',
  passwordShort: `كلمة السر لازم تكون ${MIN_PASSWORD_LENGTH} حروف على الأقل.`,
  passwordMismatch: 'كلمتين السر مش زي بعض.',
  invalid: 'راجع الخانة دي.',
} as const

function parseDate(iso: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!match) return null
  const [year, month, day] = match.slice(1).map(Number)
  const date = new Date(year, month - 1, day)
  const exists =
    date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
  return exists ? { year, month, day, date } : null
}

/** Completed years on the given day. NaN when the date does not exist. */
export function ageOn(iso: string, today: Date): number {
  const birth = parseDate(iso)
  if (!birth) return NaN
  const monthDiff = today.getMonth() + 1 - birth.month
  const hadBirthday = monthDiff > 0 || (monthDiff === 0 && today.getDate() >= birth.day)
  return today.getFullYear() - birth.year - (hadBirthday ? 0 : 1)
}

export function needsOwnPhone(dateOfBirth: string, today = new Date()): boolean {
  return ageOn(dateOfBirth, today) > MAX_AGE_SHARING_PARENT_PHONE
}

/** Returns E.164 so the same number typed two ways compares equal, or null. */
export function normalizePhone(input: string): string | null {
  const digits = input
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    // Spaces, punctuation, and the invisible direction marks that come with
    // numbers copied from Arabic chats.
    .replace(/[\s().\-\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '')
    .replace(/^00/, '+')
  const egyptian = /^(?:\+?20|0)(1[0125]\d{8})$/.exec(digits)
  if (egyptian) return `+20${egyptian[1]}`
  // Any other +20 number is a mistyped Egyptian mobile, not a foreign number.
  if (digits.startsWith('+20')) return null
  return /^\+[1-9]\d{7,14}$/.test(digits) ? digits : null
}

const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/
const ARABIC_NAME = /^(?=.*\p{L})[\p{Script=Arabic}\p{M}\s.'’ـ-]+$/u
const ENGLISH_NAME = /^(?=.*\p{L})[\p{Script=Latin}\p{M}\s.'’-]+$/u

export function validate(form: RegistrationForm, today = new Date()): FormErrors {
  const errors: FormErrors = {}

  const checkText = (field: FormField, pattern: RegExp, message: string) => {
    const value = form[field].trim()
    if (!value) errors[field] = messages.required
    else if (!pattern.test(value)) errors[field] = message
  }

  checkText('studentNameAr', ARABIC_NAME, messages.arabicName)
  checkText('studentNameEn', ENGLISH_NAME, messages.englishName)
  checkText('parentNameAr', ARABIC_NAME, messages.arabicName)
  checkText('parentNameEn', ENGLISH_NAME, messages.englishName)
  checkText('parentEmail', EMAIL, messages.email)
  checkText('email', EMAIL, messages.email)

  const birth = parseDate(form.dateOfBirth)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(form.dateOfBirth)) errors.dateOfBirth = messages.dateIncomplete
  else if (!birth) errors.dateOfBirth = messages.dateInvalid
  else if (birth.date > today) errors.dateOfBirth = messages.dateFuture

  const ownPhone = needsOwnPhone(form.dateOfBirth, today)
  const studentPhone = normalizePhone(form.studentPhone)
  const parentPhone = normalizePhone(form.parentPhone)

  if (!form.studentPhone.trim()) {
    if (ownPhone) errors.studentPhone = messages.studentPhoneRequired
  } else if (!studentPhone) errors.studentPhone = messages.phone

  if (!form.parentPhone.trim()) errors.parentPhone = messages.required
  else if (!parentPhone) errors.parentPhone = messages.phone
  else if (ownPhone && studentPhone === parentPhone) errors.parentPhone = messages.phonesMatch

  if (!form.password) errors.password = messages.required
  else if (form.password.length < MIN_PASSWORD_LENGTH) errors.password = messages.passwordShort

  if (!form.passwordConfirm) errors.passwordConfirm = messages.required
  else if (form.passwordConfirm !== form.password) {
    errors.passwordConfirm = messages.passwordMismatch
  }

  return errors
}

/** Expects a form that `validate` accepts. */
export function toRequest(
  form: RegistrationForm,
  interest: RegisterStudentRequest['interest'],
): RegisterStudentRequest {
  const name = (value: string) => value.trim().replace(/\s+/g, ' ')
  return {
    student: {
      fullNameEn: name(form.studentNameEn),
      fullNameAr: name(form.studentNameAr),
      dateOfBirth: form.dateOfBirth,
      phone: normalizePhone(form.studentPhone),
    },
    parent: {
      fullNameEn: name(form.parentNameEn),
      fullNameAr: name(form.parentNameAr),
      phone: normalizePhone(form.parentPhone) ?? '',
      email: form.parentEmail.trim(),
    },
    account: { email: form.email.trim(), password: form.password },
    interest,
  }
}
