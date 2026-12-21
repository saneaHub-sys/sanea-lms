import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { App } from '../App'
import { registerStudent } from '../api/client'
import { ApiError } from '../api/contracts'
import { messages } from '../features/registration/validation'

vi.mock('../api/client', () => ({ registerStudent: vi.fn() }))
const register = vi.mocked(registerStudent)

const type = (label: string, value: string) => userEvent.type(screen.getByLabelText(label), value)
const press = (name: string) => userEvent.click(screen.getByRole('button', { name }))

async function fillToLastStep() {
  render(
    <MemoryRouter initialEntries={['/register']}>
      <App />
    </MemoryRouter>,
  )
  await type('اسم الطالب بالعربية', 'عمر أحمد')
  await type('اسم الطالب بالإنجليزية', 'Omar Ahmed')
  await userEvent.selectOptions(screen.getByLabelText('اليوم'), '10')
  await userEvent.selectOptions(screen.getByLabelText('الشهر'), 'مايو')
  await userEvent.selectOptions(screen.getByLabelText('السنة'), String(new Date().getFullYear() - 12))
  await press('التالي')
  await type('اسم ولي الأمر بالعربية', 'أحمد علي')
  await type('اسم ولي الأمر بالإنجليزية', 'Ahmed Ali')
  await type('رقم واتساب ولي الأمر', '01012345678')
  await type('بريد ولي الأمر', 'parent@example.com')
  await press('التالي')
  await type('بريد الطالب', 'omar@example.com')
  await type('كلمة المرور', 'long-enough')
  await type('تأكيد كلمة المرور', 'long-enough')
}

beforeEach(() => {
  register.mockReset()
})

it('shows errors and focuses the first one instead of moving on', async () => {
  render(
    <MemoryRouter initialEntries={['/register?step=3']}>
      <App />
    </MemoryRouter>,
  )
  await press('التالي')
  expect(screen.getByLabelText('اسم الطالب بالعربية')).toHaveFocus()
  expect(screen.getAllByText(messages.required)).toHaveLength(2)
  expect(register).not.toHaveBeenCalled()
})

it('registers once and confirms the login email', async () => {
  register.mockImplementation(
    () => new Promise((resolve) => setTimeout(() => resolve({ studentId: '1', email: 'omar@example.com' }), 50)),
  )
  await fillToLastStep()
  await userEvent.dblClick(screen.getByRole('button', { name: 'إنشاء الحساب' }))

  expect(await screen.findByRole('heading', { name: 'تم إنشاء حساب الطالب' })).toBeInTheDocument()
  expect(screen.getByText('omar@example.com')).toBeInTheDocument()
  expect(register).toHaveBeenCalledTimes(1)
  expect(register.mock.calls[0][0]).toMatchObject({
    student: { fullNameAr: 'عمر أحمد', phone: null },
    parent: { phone: '+201012345678' },
  })
})

it('puts a duplicate email error on the email field', async () => {
  register.mockRejectedValue(new ApiError('VALIDATION_FAILED', { 'account.email': 'EMAIL_TAKEN' }))
  await fillToLastStep()
  await press('إنشاء الحساب')

  expect(await screen.findByText(messages.emailTaken)).toBeInTheDocument()
  await waitFor(() => expect(screen.getByLabelText('بريد الطالب')).toHaveFocus())
})

it('returns to the step that holds a field the server rejected', async () => {
  register.mockRejectedValue(
    new ApiError('VALIDATION_FAILED', { 'student.phone': 'STUDENT_PHONE_REQUIRED' }),
  )
  await fillToLastStep()
  await press('إنشاء الحساب')

  expect(await screen.findByText(messages.studentPhoneRequired)).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'بيانات الطالب' })).toBeInTheDocument()
  await waitFor(() => expect(screen.getByRole('textbox', { name: /رقم واتساب الطالب/ })).toHaveFocus())
})

it('keeps the details after a network failure and retries with the same key', async () => {
  register.mockRejectedValue(new ApiError('NETWORK'))
  await fillToLastStep()
  await press('إنشاء الحساب')
  expect(await screen.findByText(/تعذّر الاتصال/)).toBeInTheDocument()
  expect(screen.getByLabelText('بريد الطالب')).toHaveValue('omar@example.com')

  await press('إنشاء الحساب')
  await waitFor(() => expect(register).toHaveBeenCalledTimes(2))
  expect(register.mock.calls[1][1]).toBe(register.mock.calls[0][1])
})
