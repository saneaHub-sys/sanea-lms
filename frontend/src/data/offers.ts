/**
 * Everything the pages say about camps and programs. Change facts here only.
 * A null price has not been approved yet, and the pages say so to the visitor.
 * Say what students finish with, never how sessions or levels are taught.
 */
export type BuildId = 'robot' | 'game' | 'scanner' | 'terminal' | 'room' | 'website'

export interface Offer {
  id: string
  kind: 'camp' | 'program'
  name: string
  minAge: number
  maxAge: number
  when: string
  where: string
}

export interface Camp extends Offer {
  kind: 'camp'
  /** What the student walks away with, in one line. */
  outcome: string
  build: BuildId
  nextProgramId: ProgramId
  nextModule: string
}

export interface Program extends Offer {
  kind: 'program'
  /** One finished product per level, module or term, in order. */
  products: string[]
  /** Lowest and highest price in EGP per month. */
  monthlyPrice: [number, number] | null
}

export type ProgramId = 'discover' | 'fundamentals' | 'embedded-iot' | 'web'

/** 15 January 2027, 11 pm in Cairo. */
export const REGISTRATION_CLOSES = new Date('2027-01-15T23:00:00+02:00')
export const CAMP_FORMAT = '6 سيشن، كل سيشن ساعتين'
const CAMP_DATES = '23 يناير – 4 فبراير'
const MODULES_START = 'من أسبوع 6 فبراير'
const ONLINE_OR_IN_PERSON = 'أونلاين أو حضوري'

export const areCampsOpen = (now = new Date()) => now < REGISTRATION_CLOSES

export const CAMPS: Camp[] = [
  {
    id: 'mini-maker-camp',
    kind: 'camp',
    name: 'Mini Maker Camp',
    minAge: 10,
    maxAge: 13,
    outcome: 'روبوت بيفرز الزبالة لوحده',
    when: CAMP_DATES,
    where: ONLINE_OR_IN_PERSON,
    build: 'robot',
    nextProgramId: 'discover',
    nextModule: 'Discover، المستوى 1',
  },
  {
    id: 'first-program-camp',
    kind: 'camp',
    name: 'كامب أول برنامج',
    minAge: 14,
    maxAge: 19,
    outcome: 'برنامج بياخد طلبات الكانتين ويحسبها',
    when: CAMP_DATES,
    where: ONLINE_OR_IN_PERSON,
    build: 'terminal',
    nextProgramId: 'fundamentals',
    nextModule: 'Fundamentals Basic',
  },
  {
    id: 'smart-room-camp',
    kind: 'camp',
    name: 'كامب الأوضة الذكية',
    minAge: 15,
    maxAge: 19,
    outcome: 'ماكيت أوضة: نور وباب وإنذار من موبايلك',
    when: CAMP_DATES,
    where: 'حضوري أو هايبرد، والكيت علينا',
    build: 'room',
    nextProgramId: 'embedded-iot',
    nextModule: 'Embedded & IoT، الترم الأول',
  },
]

/** Announced only: registration for these is not open yet. */
export const SUMMER_CAMPS = [
  { name: 'كامب الويب', outcome: 'موقع تسجيل لحفلة أو إيفنت، شغال بلينك' },
  { name: 'كامب البرمجة المتقدمة', outcome: 'سيرفر محل بيعرف المخزون ويستقبل الطلبات' },
]

export const PROGRAMS: Record<ProgramId, Program> = {
  discover: {
    id: 'discover',
    kind: 'program',
    name: 'SANEA Discover',
    minAge: 10,
    maxAge: 13,
    when: MODULES_START,
    where: ONLINE_OR_IN_PERSON,
    products: [
      'لعبة أو قصة تفاعلية من تأليفك',
      'لعبة بمراحل وسكور ووقت',
      'موديل AI بيعرف نوع المخلفات من الصورة',
      'أبلكيشن سكانر للمخلفات',
      'موقع توعية فيه AI شغال',
      'روبوت بيشوف النوع بكاميرا الموبايل ويفرزه',
    ],
    monthlyPrice: [600, 950],
  },
  fundamentals: {
    id: 'fundamentals',
    kind: 'program',
    name: 'Software Engineering Fundamentals',
    minAge: 14,
    maxAge: 19,
    when: MODULES_START,
    where: ONLINE_OR_IN_PERSON,
    products: [
      'سيستم كاشير بخصومات وتقرير آخر اليوم',
      'سيرفر متجر بيحدّث أسعاره من النت',
    ],
    monthlyPrice: null,
  },
  'embedded-iot': {
    id: 'embedded-iot',
    kind: 'program',
    name: 'SANEA Embedded & IoT',
    minAge: 14,
    maxAge: 19,
    when: MODULES_START,
    where: ONLINE_OR_IN_PERSON,
    products: [
      'اختراع من فكرتك، زي جراج ذكي أو روبوت بيتفادى العقبات',
      'قفل بيفتح بكارت وشغال ببطارية',
      'جهاز بيتابع الزرع ويبعتلك تنبيه على الموبايل',
    ],
    monthlyPrice: [1000, 1300],
  },
  web: {
    id: 'web',
    kind: 'program',
    name: 'SANEA Web',
    minAge: 14,
    maxAge: 19,
    when: 'بعد Fundamentals Basic',
    where: ONLINE_OR_IN_PERSON,
    products: [
      'موقع شخصي بأعمالك، شغال بلينك',
      'تطبيق ينظم مهام فريق المدرسة',
      'موقع حجز ملاعب بحسابات ودفع تجريبي',
    ],
    monthlyPrice: null,
  },
}

const ALL_OFFERS: (Camp | Offer)[] = [...CAMPS, ...Object.values(PROGRAMS)]

export const findOffer = (id: string | null) => ALL_OFFERS.find((offer) => offer.id === id)

export const fitsAge = (offer: Offer, age: number) => age >= offer.minAge && age <= offer.maxAge

/** Same kind of offer when one fits the age, so a camp is swapped for a camp. */
export const alternativeFor = (offer: Offer, age: number) =>
  ALL_OFFERS.find((other) => other.kind === offer.kind && fitsAge(other, age))

export interface Goal {
  id: string
  label: string
  build: BuildId
  campId: string
  /** Where to start without the camp. Must be open to complete beginners. */
  programId: ProgramId
  /** Where the path takes them, after the camp and the first module. */
  destination: string
  note?: string
}

const YOUNG_GOALS: Goal[] = [
  { id: 'game', label: 'لعبة', build: 'game', campId: 'mini-maker-camp', programId: 'discover', destination: 'لعبتك بمراحل وسكور، في المستوى 2' },
  { id: 'ai', label: 'حاجة بالـ AI', build: 'scanner', campId: 'mini-maker-camp', programId: 'discover', destination: 'موديل AI بتدرّبه بنفسك، في المستوى 3' },
  { id: 'robot', label: 'روبوت', build: 'robot', campId: 'mini-maker-camp', programId: 'discover', destination: 'الروبوت الكامل بتاعك، في المستوى 6' },
]

const teenGoals = (age: number): Goal[] => [
  { id: 'code', label: 'برنامج', build: 'terminal', campId: 'first-program-camp', programId: 'fundamentals', destination: 'تختار طريقك: أجهزة ذكية أو ويب' },
  age >= 15
    ? { id: 'smart', label: 'جهاز ذكي', build: 'room', campId: 'smart-room-camp', programId: 'fundamentals', destination: 'منتج متصل بالإنترنت، في الترم الثالث' }
    : { id: 'smart', label: 'جهاز ذكي', build: 'room', campId: 'first-program-camp', programId: 'fundamentals', destination: 'أجهزة ذكية في Embedded & IoT', note: 'كامب الأوضة الذكية من سن 15، فابدأ بالكود وهتدخله جاهز.' },
  { id: 'website', label: 'موقع', build: 'website', campId: 'first-program-camp', programId: 'fundamentals', destination: 'موقعك على الإنترنت، في SANEA Web' },
]

export const AGES = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19]

export const goalsFor = (age: number) => (age <= 13 ? YOUNG_GOALS : teenGoals(age))
