import { ageOn, messages, normalizePhone, validate, type RegistrationForm } from './validation'

const today = new Date(2026, 11, 21)

const form = (changes: Partial<RegistrationForm> = {}): RegistrationForm => ({
  studentNameAr: 'عمر أحمد',
  studentNameEn: 'Omar Ahmed',
  dateOfBirth: '2014-05-10',
  studentPhone: '',
  parentNameAr: 'أحمد علي',
  parentNameEn: 'Ahmed Ali',
  parentPhone: '01012345678',
  parentEmail: 'parent@example.com',
  email: 'omar@example.com',
  password: 'long-enough',
  passwordConfirm: 'long-enough',
  ...changes,
})

describe('ageOn', () => {
  it('changes on the birthday itself', () => {
    expect(ageOn('2010-12-22', today)).toBe(15)
    expect(ageOn('2010-12-21', today)).toBe(16)
  })

  it('is not a number for a date that does not exist', () => {
    expect(ageOn('2012-02-31', today)).toBeNaN()
  })
})

describe('normalizePhone', () => {
  it.each(['01012345678', '+20 101 234 5678', '0020-1012345678', '201012345678', '٠١٠١٢٣٤٥٦٧٨', '\u202a+201012345678\u202c'])(
    'reads %s as the same Egyptian number',
    (input) => expect(normalizePhone(input)).toBe('+201012345678'),
  )

  it('keeps foreign numbers', () => {
    expect(normalizePhone('+966 50 123 4567')).toBe('+966501234567')
  })

  it.each(['', '0101234567', '+2010123456', '02 2345 6789', 'abc'])('rejects "%s"', (input) =>
    expect(normalizePhone(input)).toBeNull(),
  )
})

describe('validate: student phone rule (AC-01)', () => {
  const fifteen = '2010-12-22'
  const sixteen = '2010-12-21'

  it('lets a student of 15 leave the phone empty or share the parent phone', () => {
    expect(validate(form({ dateOfBirth: fifteen }), today)).toEqual({})
    expect(validate(form({ dateOfBirth: fifteen, studentPhone: '01012345678' }), today)).toEqual({})
  })

  it('requires a phone from a student of 16', () => {
    expect(validate(form({ dateOfBirth: sixteen }), today)).toEqual({
      studentPhone: messages.studentPhoneRequired,
    })
  })

  it('rejects the parent phone for a student of 16, however it is written', () => {
    expect(
      validate(form({ dateOfBirth: sixteen, studentPhone: '+201012345678' }), today),
    ).toEqual({ parentPhone: messages.phonesMatch })
  })

  it('accepts a different phone for a student of 16', () => {
    expect(validate(form({ dateOfBirth: sixteen, studentPhone: '01112345678' }), today)).toEqual({})
  })
})

describe('validate: other fields', () => {
  it('checks the script of each name', () => {
    expect(validate(form({ studentNameAr: 'Omar', parentNameEn: 'أحمد' }), today)).toEqual({
      studentNameAr: messages.arabicName,
      parentNameEn: messages.englishName,
    })
  })

  it('separates incomplete, impossible and future birth dates', () => {
    expect(validate(form({ dateOfBirth: '2012--' }), today).dateOfBirth).toBe(messages.dateIncomplete)
    expect(validate(form({ dateOfBirth: '2012-02-31' }), today).dateOfBirth).toBe(messages.dateInvalid)
    expect(validate(form({ dateOfBirth: '2026-12-22' }), today).dateOfBirth).toBe(messages.dateFuture)
  })

  it('checks password length and confirmation', () => {
    expect(validate(form({ password: 'short', passwordConfirm: 'other' }), today)).toEqual({
      password: messages.passwordShort,
      passwordConfirm: messages.passwordMismatch,
    })
  })
})
