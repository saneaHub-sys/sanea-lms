import { ApiError, type RegisterStudentRequest, type RegisterStudentResponse } from './contracts'

const REQUEST_TIMEOUT_MS = 20_000

async function post<T>(path: string, body: unknown, headers: Record<string, string>): Promise<T> {
  const baseUrl = import.meta.env.VITE_API_URL
  if (!baseUrl) throw new ApiError('NOT_CONFIGURED')

  let response: Response
  try {
    response = await fetch(`${baseUrl.replace(/\/$/, '')}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(body),
      credentials: 'include',
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    })
  } catch {
    throw new ApiError('NETWORK')
  }

  const payload = await response.json().catch(() => null)
  if (response.ok && payload) return payload as T
  if (response.status === 429) throw new ApiError('RATE_LIMITED')
  if (payload?.code === 'VALIDATION_FAILED') {
    throw new ApiError('VALIDATION_FAILED', payload.fieldErrors ?? {})
  }
  throw new ApiError('SERVER')
}

/**
 * `idempotencyKey` stays the same when the same details are retried, so a
 * request that timed out after reaching the server does not register twice.
 */
export async function registerStudent(
  request: RegisterStudentRequest,
  idempotencyKey: string,
): Promise<RegisterStudentResponse> {
  if (import.meta.env.VITE_USE_MOCK_API === 'true') {
    const { mockRegisterStudent } = await import('./mock')
    return mockRegisterStudent(request, idempotencyKey)
  }
  return post('/students/register', request, { 'Idempotency-Key': idempotencyKey })
}
