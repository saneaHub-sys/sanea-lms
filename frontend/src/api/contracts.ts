/**
 * Proposed contract for student registration, to be agreed with the backend
 * developer (spec sections 4 and 11). See docs/api/student-registration.md.
 */
export interface RegisterStudentRequest {
  student: {
    fullNameEn: string
    fullNameAr: string
    /** ISO date, YYYY-MM-DD. Age is never sent; the server derives it. */
    dateOfBirth: string
    /** E.164, or null when the student is 15 or younger and has no phone. */
    phone: string | null
  }
  parent: {
    fullNameEn: string
    fullNameAr: string
    phone: string
    email: string
  }
  account: {
    email: string
    password: string
  }
  /** What brought the student here. Not an enrollment and grants no access. */
  interest: {
    /** An id from src/data/offers.ts, or null when none was chosen. */
    offerId: string | null
    /** The ?src= or utm_source of the visit, for counting sign-ups per channel. */
    source: string | null
  }
}

export interface RegisterStudentResponse {
  studentId: string
  email: string
}

export type ApiField =
  | 'student.fullNameEn'
  | 'student.fullNameAr'
  | 'student.dateOfBirth'
  | 'student.phone'
  | 'parent.fullNameEn'
  | 'parent.fullNameAr'
  | 'parent.phone'
  | 'parent.email'
  | 'account.email'
  | 'account.password'

export type FieldErrorCode =
  | 'REQUIRED'
  | 'INVALID'
  | 'EMAIL_TAKEN'
  | 'STUDENT_PHONE_REQUIRED'
  | 'STUDENT_PHONE_MATCHES_PARENT'

export type ApiErrorCode =
  | 'VALIDATION_FAILED'
  | 'RATE_LIMITED'
  | 'NETWORK'
  | 'SERVER'
  | 'NOT_CONFIGURED'

export class ApiError extends Error {
  readonly code: ApiErrorCode
  readonly fieldErrors: Partial<Record<ApiField, FieldErrorCode>>

  constructor(code: ApiErrorCode, fieldErrors: Partial<Record<ApiField, FieldErrorCode>> = {}) {
    super(code)
    this.name = 'ApiError'
    this.code = code
    this.fieldErrors = fieldErrors
  }
}
