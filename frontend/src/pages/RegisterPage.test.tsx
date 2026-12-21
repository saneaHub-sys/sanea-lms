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

async function fillToLastStep(url = '/register') {
  render(
    <MemoryRouter initialEntries={[url]}>
      <App />
    </MemoryRouter>,
  )
  await type('اسم الطالب بالعربي', 'عمر أحمد')
  await type('اسم الطالب بالإنجليزي', 'Omar Ahmed')
  await userEvent.selectOptions(screen.getByLabelText('اليوم'), '10')
  await userEvent.selectOptions(screen.getByLabelText('الشهر'), 'مايو')
  await userEvent.selectOptions(screen.getByLabelText('السنة'), String(new Date().getFullYear() - 12))
  await press('كمّل')
  await type('اسم ولي الأمر بالعربي', 'أحمد علي')
  await type('اسم ولي الأمر بالإنجليزي', 'Ahmed Ali')
  await type('رقم واتساب ولي الأمر', '01012345678')
  await type('إيميل ولي الأمر', 'parent@example.com')
  await press('كمّل')
  await type('إيميل الطالب', 'omar@example.com')
  await type('كلمة السر', 'long-enough')
  await type('أكّد كلمة السر', 'long-enough')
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
  await press('كمّل')
  expect(screen.getByLabelText('اسم الطالب بالعربي')).toHaveFocus()
  expect(screen.getAllByText(messages.required)).toHaveLength(2)
  expect(register).not.toHaveBeenCalled()
})

it('registers once and confirms the login email', async () => {
  register.mockImplementation(
    () => new Promise((resolve) => setTimeout(() => resolve({ studentId: '1', email: 'omar@example.com' }), 50)),
  )
  await fillToLastStep()
  await userEvent.dblClick(screen.getByRole('button', { name: 'اعمل الحساب' }))

  expect(await screen.findByRole('heading', { name: 'حسابك جاهز' })).toBeInTheDocument()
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
  await press('اعمل الحساب')

  expect(await screen.findByText(messages.emailTaken)).toBeInTheDocument()
  await waitFor(() => expect(screen.getByLabelText('إيميل الطالب')).toHaveFocus())
})

it('returns to the step that holds a field the server rejected', async () => {
  register.mockRejectedValue(
    new ApiError('VALIDATION_FAILED', { 'student.phone': 'STUDENT_PHONE_REQUIRED' }),
  )
  await fillToLastStep()
  await press('اعمل الحساب')

  expect(await screen.findByText(messages.studentPhoneRequired)).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'بيانات الطالب' })).toBeInTheDocument()
  await waitFor(() => expect(screen.getByRole('textbox', { name: /رقم واتساب الطالب/ })).toHaveFocus())
})

it('keeps the details after a network failure and retries with the same key', async () => {
  register.mockRejectedValue(new ApiError('NETWORK'))
  await fillToLastStep()
  await press('اعمل الحساب')
  expect(await screen.findByText(/مفيش اتصال/)).toBeInTheDocument()
  expect(screen.getByLabelText('إيميل الطالب')).toHaveValue('omar@example.com')

  await press('اعمل الحساب')
  await waitFor(() => expect(register).toHaveBeenCalledTimes(2))
  expect(register.mock.calls[1][1]).toBe(register.mock.calls[0][1])
})

it('carries the chosen camp through every step to the server and the last page', async () => {
  register.mockResolvedValue({ studentId: '1', email: 'omar@example.com' })
  await fillToLastStep('/register?offer=mini-maker-camp')
  await press('اعمل الحساب')

  expect(await screen.findByRole('heading', { name: 'حسابك جاهز' })).toBeInTheDocument()
  expect(screen.getByText(/Mini Maker Camp/)).toBeInTheDocument()
  const whatsapp = screen.getByRole<HTMLAnchorElement>('link', { name: 'كمّل معانا على واتساب' })
  expect(whatsapp.href).toMatch(/^https:\/\/wa\.me\/201032430521\?/)
  expect(decodeURIComponent(whatsapp.href)).toContain('Mini Maker Camp')
  expect(register.mock.calls[0][0].interest.offerId).toBe('mini-maker-camp')
})

it('offers the right camp when the birth date does not fit the chosen one', async () => {
  render(
    <MemoryRouter initialEntries={['/register?offer=smart-room-camp']}>
      <App />
    </MemoryRouter>,
  )
  await userEvent.selectOptions(screen.getByLabelText('اليوم'), '1')
  await userEvent.selectOptions(screen.getByLabelText('الشهر'), 'يناير')
  await userEvent.selectOptions(screen.getByLabelText('السنة'), String(new Date().getFullYear() - 12))
  await press('غيّر لـ Mini Maker Camp')

  expect(screen.getByRole('region', { name: 'اختيارك' })).toHaveTextContent('Mini Maker Camp')
  expect(screen.queryByRole('button', { name: /غيّر لـ/ })).not.toBeInTheDocument()
})
