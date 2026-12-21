import type { ApiError, ApiField, FieldErrorCode } from '../../api/contracts'
import { messages, type FormErrors, type FormField } from './validation'

const FIELD_MAP: Record<ApiField, FormField> = {
  'student.fullNameEn': 'studentNameEn',
  'student.fullNameAr': 'studentNameAr',
  'student.dateOfBirth': 'dateOfBirth',
  'student.phone': 'studentPhone',
  'parent.fullNameEn': 'parentNameEn',
  'parent.fullNameAr': 'parentNameAr',
  'parent.phone': 'parentPhone',
  'parent.email': 'parentEmail',
  'account.email': 'email',
  'account.password': 'password',
}

const CODE_MESSAGES: Record<FieldErrorCode, string> = {
  REQUIRED: messages.required,
  INVALID: messages.invalid,
  EMAIL_TAKEN: messages.emailTaken,
  STUDENT_PHONE_REQUIRED: messages.studentPhoneRequired,
  STUDENT_PHONE_MATCHES_PARENT: messages.phonesMatch,
}

export function toFormErrors(error: ApiError): FormErrors {
  const errors: FormErrors = {}
  for (const [field, code] of Object.entries(error.fieldErrors)) {
    const formField = FIELD_MAP[field as ApiField]
    if (formField) errors[formField] = CODE_MESSAGES[code] ?? messages.invalid
  }
  return errors
}

export function toSummary(error: unknown): string {
  switch ((error as ApiError)?.code) {
    case 'NETWORK':
      return 'تعذّر الاتصال. بياناتك ما زالت هنا؛ تأكد من الإنترنت ثم حاول مرة أخرى.'
    case 'RATE_LIMITED':
      return 'محاولات كثيرة في وقت قصير. انتظر دقائق ثم حاول مرة أخرى.'
    case 'NOT_CONFIGURED':
      return 'التسجيل غير متاح حاليًا، ولم يتم إنشاء الحساب.'
    default:
      return 'لم نتمكن من إنشاء الحساب. بياناتك ما زالت هنا؛ حاول مرة أخرى بعد قليل.'
  }
}
