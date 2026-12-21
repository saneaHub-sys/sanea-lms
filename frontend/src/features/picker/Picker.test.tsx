import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AGES, CAMPS, REGISTRATION_CLOSES, fitsAge, goalsFor } from '../../data/offers'
import { Picker } from './Picker'

const show = () =>
  render(
    <MemoryRouter>
      <Picker />
    </MemoryRouter>,
  )
const pick = (name: string) => fireEvent.click(screen.getByRole('radio', { name }))

beforeEach(() => {
  Element.prototype.scrollIntoView = () => {}
  vi.useFakeTimers({ now: new Date('2026-12-22T12:00:00+02:00') })
})
afterEach(() => {
  vi.useRealTimers()
})

it('never sends a student to a camp outside their age', () => {
  for (const age of AGES) {
    for (const goal of goalsFor(age)) {
      const camp = CAMPS.find(({ id }) => id === goal.campId)!
      expect(fitsAge(camp, age), `${goal.id} at ${age}`).toBe(true)
    }
  }
})

it('goes from age and wish to the matching camp', () => {
  show()
  pick('16')
  pick('جهاز ذكي')
  expect(screen.getByRole('link', { name: 'سجّل في الكامب' })).toHaveAttribute(
    'href',
    '/register?offer=smart-room-camp',
  )
})

it('updates the camp when the age changes and the wish stays', () => {
  show()
  pick('16')
  pick('جهاز ذكي')
  pick('14')
  expect(screen.getByRole('link', { name: 'سجّل في الكامب' })).toHaveAttribute(
    'href',
    '/register?offer=first-program-camp',
  )
})

it('offers the program once camp registration has closed', () => {
  vi.setSystemTime(REGISTRATION_CLOSES)
  show()
  pick('11')
  pick('روبوت')
  expect(screen.queryByText('سجّل في الكامب')).not.toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'سجّل في البرنامج' })).toHaveAttribute(
    'href',
    '/register?offer=discover',
  )
})

it('lets the visitor turn the light on in the smart room', () => {
  show()
  pick('16')
  pick('جهاز ذكي')
  fireEvent.click(screen.getByRole('button', { name: 'ولّع النور' }))
  expect(screen.getByRole('button', { name: 'اطفي النور' })).toBeInTheDocument()
})
