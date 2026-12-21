import { ageOn } from '../features/registration/validation'
import { ApiError, type RegisterStudentRequest, type RegisterStudentResponse } from './contracts'

/**
 * Development stand-in for the backend. It creates no real account and keeps
 * records in memory only, so nothing personal is written to the browser and
 * a page reload clears it.
 */
const accounts = new Map<string, RegisterStudentResponse>()
const handledRequests = new Map<string, RegisterStudentResponse>()

/** Always reported as already registered, to try the duplicate-email state. */
export const TAKEN_EMAIL = 'taken@example.com'

export async function mockRegisterStudent(
  request: RegisterStudentRequest,
  idempotencyKey: string,
): Promise<RegisterStudentResponse> {
  await new Promise((resolve) => setTimeout(resolve, 600))

  const previous = handledRequests.get(idempotencyKey)
  if (previous) return previous

  const { student, parent, account } = request
  const email = account.email.toLowerCase()

  if (email === TAKEN_EMAIL || accounts.has(email)) {
    throw new ApiError('VALIDATION_FAILED', { 'account.email': 'EMAIL_TAKEN' })
  }
  if (ageOn(student.dateOfBirth, new Date()) > 15) {
    if (!student.phone) {
      throw new ApiError('VALIDATION_FAILED', { 'student.phone': 'STUDENT_PHONE_REQUIRED' })
    }
    if (student.phone === parent.phone) {
      throw new ApiError('VALIDATION_FAILED', { 'student.phone': 'STUDENT_PHONE_MATCHES_PARENT' })
    }
  }

  const response = { studentId: `mock-${accounts.size + 1}`, email }
  accounts.set(email, response)
  handledRequests.set(idempotencyKey, response)
  return response
}
