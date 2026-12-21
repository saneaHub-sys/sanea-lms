import { Link } from 'react-router-dom'
import { SortingRobot } from '../components/SortingRobot'
import { usePageTitle } from '../components/usePageTitle'
import { Wordmark } from '../components/Wordmark'

const SESSION_STEPS = [
  { name: 'الميزة', minutes: 5, text: 'يستلم الطالب ميزة مطلوبة: الروبوت يفرّق بين المعدن والبلاستيك.' },
  { name: 'التحليل', minutes: 15, text: 'يقسّمها إلى أجزاء، ويحدد ما يحتاج أن يتعلمه لكل جزء.' },
  { name: 'التعلّم', minutes: 25, text: 'يتعلم ما أظهره التحليل فقط، مثل قراءة الحساس وكتابة الشرط.' },
  { name: 'البناء', minutes: 45, text: 'يكتب الكود ويركّب الأجزاء بنفسه، والمدرب بجانبه.' },
  { name: 'الاختبار', minutes: 20, text: 'يجرّب عشر قطع ويسجل النتيجة. لا تنتهي الميزة قبل أن تعمل.' },
  { name: 'العرض', minutes: 10, text: 'يعرض ما صنعه ويشرح لماذا اختار هذا الحل.' },
]

const DISCOVER_LEVELS = [
  'أساسيات Scratch',
  'Scratch المتقدم',
  'استكشاف نماذج الذكاء الاصطناعي',
  'تطبيقات موبايل وذكاء اصطناعي',
  'مواقع ويب وذكاء اصطناعي',
  'روبوتات وذكاء اصطناعي وموبايل',
]

const TEEN_PROGRAMS = [
  {
    name: 'أساسيات هندسة البرمجيات',
    nameEn: 'Software Engineering Fundamentals',
    text: 'كتابة برامج منظمة واختبارها، من أول سطر كود.',
  },
  {
    name: 'الأنظمة المدمجة وإنترنت الأشياء',
    nameEn: 'SANEA Embedded & IoT',
    text: 'ثلاثة فصول في بناء أجهزة تقرأ ما حولها وتتصل بالإنترنت.',
  },
  {
    name: 'تطوير الويب',
    nameEn: 'SANEA Web (Node.js)',
    text: 'ثلاثة فصول في بناء مواقع كاملة، من الواجهة إلى الخادم.',
  },
]

const SAMPLE_SCORES = [
  { name: 'يعمل', score: 4 },
  { name: 'الفهم', score: 3 },
  { name: 'التحسين', score: 3 },
  { name: 'الشرح', score: 4 },
]

const JOIN_STEPS = [
  { title: 'أنشئ حساب الطالب', text: 'بيانات الطالب وولي الأمر في ثلاث خطوات قصيرة. الحساب لا يلزمك بأي دفع.' },
  { title: 'اختر ما يناسبك', text: 'برنامج كامل، أو فصل دراسي، أو وحدات متتالية داخل فصل واحد.' },
  { title: 'حوّل الرسوم وارفع الإيصال', text: 'يراجع فريق صانع الإيصال، وتظهر حالة الطلب في حساب الطالب.' },
  { title: 'اجتز اختبار الدخول وابدأ', text: 'لكل فصل اختبار دخول، ثم تُفتح الدروس بالترتيب.' },
]

export function LandingPage() {
  usePageTitle('صانع | SANEA: نتعلم لنصنع')

  return (
    <>
      <a className="skip-link" href="#main">
        انتقل إلى المحتوى
      </a>
      <header className="bar">
        <div className="wrap bar-inner">
          <Wordmark />
          <nav className="bar-nav" aria-label="أقسام الصفحة">
            <a href="#session">داخل الحصة</a>
            <a href="#programs">البرامج</a>
            <a href="#join">خطوات التسجيل</a>
          </nav>
          <Link className="button button-small" to="/register">
            أنشئ حسابًا
          </Link>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <h1>تعلّم البرمجة والإلكترونيات، واصنع مشروعًا يعمل كل شهر</h1>
              <p className="lead-text">
                صانع للطلاب من 10 إلى 19 سنة. تتعلم مباشرة مع مدرب في مجموعة من 10 إلى 12 طالبًا،
                أونلاين من أي مكان في مصر، أو حضوريًا في القاهرة الكبرى والمنوفية.
              </p>
              <Link className="button" to="/register">
                أنشئ حساب طالب
              </Link>
            </div>
            <figure className="hero-figure">
              <SortingRobot />
              <figcaption>روبوت فرز المخلفات، مشروع المستوى السادس في SANEA Discover</figcaption>
            </figure>
          </div>
        </section>

        <section id="session" className="section">
          <div className="wrap">
            <h2>ساعتان، وميزة جديدة تعمل</h2>
            <p className="section-intro">
              لا تبدأ الحصة بشرح طويل، بل بشيء مطلوب صنعه. وأطول وقت فيها للبناء.
            </p>
            <div className="session-bar" aria-hidden="true">
              {SESSION_STEPS.map((step, index) => (
                <span key={step.name} style={{ flexGrow: step.minutes }} className={`seg seg-${index + 1}`}>
                  {index + 1}
                </span>
              ))}
            </div>
            <ol className="session-steps">
              {SESSION_STEPS.map((step, index) => (
                <li key={step.name}>
                  <h3>
                    <span className="step-number" aria-hidden="true">
                      {index + 1}
                    </span>
                    {step.name}
                    <span className="minutes">{step.minutes} {step.minutes <= 10 ? 'دقائق' : 'دقيقة'}</span>
                  </h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="programs" className="section section-tint">
          <div className="wrap">
            <h2>البرنامج حسب عمر الطالب</h2>

            <div className="program-block">
              <div className="program-head">
                <h3>من 10 إلى 13 سنة</h3>
                <p>
                  <bdi lang="en">SANEA Discover</bdi>: ستة مستويات، كل مستوى 12 حصة، وكل حصة ساعتان.
                </p>
              </div>
              <ol className="levels">
                {DISCOVER_LEVELS.map((level, index) => (
                  <li key={level}>
                    <span className="level-number">{index + 1}</span>
                    <span>{level}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="program-block">
              <div className="program-head">
                <h3>من 14 إلى 19 سنة</h3>
                <p>ثلاثة مسارات، ولكل مسار اختبار دخول يحدد نقطة البداية.</p>
              </div>
              <ul className="tracks">
                {TEEN_PROGRAMS.map((program) => (
                  <li key={program.nameEn}>
                    <h4>{program.name}</h4>
                    <p className="track-en" lang="en" dir="ltr">
                      {program.nameEn}
                    </p>
                    <p>{program.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap record-inner">
            <div>
              <h2>لولي الأمر: دليل على كل مشروع</h2>
              <p className="section-intro">
                كل مشروع يعرضه الطالب يمكن أن يُضاف إلى «سجل الصانع»: ماذا صنع، وكم احتاج من مساعدة،
                وكيف قيّمه المدرب.
              </p>
            </div>
            <article className="record" aria-label="مثال توضيحي من سجل الصانع">
              <p className="record-tag">مثال توضيحي</p>
              <h3>ذراع تفرز المعدن عن البلاستيك</h3>
              <dl className="record-facts">
                <div>
                  <dt>المجال</dt>
                  <dd>البناء</dd>
                </div>
                <div>
                  <dt>مستوى المساعدة</dt>
                  <dd>بتلميحات من المدرب</dd>
                </div>
              </dl>
              <dl className="record-scores">
                {SAMPLE_SCORES.map(({ name, score }) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>
                      <span className="pips" aria-hidden="true">
                        {[1, 2, 3, 4].map((pip) => (
                          <i key={pip} className={pip <= score ? 'on' : ''} />
                        ))}
                      </span>
                      {score} من 4
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>
        </section>

        <section id="join" className="section section-tint">
          <div className="wrap join-inner">
            <div>
              <h2>من التسجيل إلى أول درس</h2>
              <ol className="join-steps">
                {JOIN_STEPS.map((step) => (
                  <li key={step.title}>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <aside className="ready">
              <h3>جهّز هذه البيانات قبل أن تبدأ</h3>
              <ul>
                <li>اسم الطالب واسم ولي الأمر، بالعربية والإنجليزية</li>
                <li>تاريخ ميلاد الطالب</li>
                <li>رقم واتساب وبريد ولي الأمر</li>
                <li>بريد إلكتروني للطالب</li>
                <li>رقم واتساب خاص بالطالب إذا كان أكبر من 15 سنة</li>
              </ul>
              <Link className="button" to="/register">
                أنشئ حساب طالب
              </Link>
            </aside>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <Wordmark />
          <p>
            نتعلم لنصنع <span aria-hidden="true">|</span>{' '}
            <bdi lang="en">Learn by Building</bdi>
          </p>
        </div>
      </footer>
    </>
  )
}
