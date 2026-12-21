import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageTitle } from '../components/usePageTitle'
import { Wordmark } from '../components/Wordmark'
import {
  CAMPS,
  CAMP_FORMAT,
  DISCOVER_LEVELS,
  EMBEDDED_TERM_PRICES,
  PROGRAMS,
  areCampsOpen,
} from '../data/offers'
import { FAMILY_PHOTO, WORKSHOP_PHOTO, offerPhoto } from '../data/photos'
import { whatsappLink } from '../data/whatsapp'
import { Picker } from '../features/picker/Picker'

const SESSION_STEPS = [
  { name: 'الميزة', minutes: 5, text: 'تستلم حاجة مطلوبة: النور يولع لوحده في الضلمة.' },
  { name: 'التحليل', minutes: 15, text: 'تقسّمها، وتعرف ناقصك إيه عشان تعملها.' },
  { name: 'التعلّم', minutes: 25, text: 'تتعلم الناقص بس. مفيش شرح مالوش لازمة.' },
  { name: 'البناء', minutes: 45, text: 'إيدك في الكود والأسلاك، والمدرب جنبك.' },
  { name: 'الاختبار', minutes: 20, text: 'تجرّب وتصلّح. الميزة بتخلص لما تشتغل.' },
  { name: 'العرض', minutes: 10, text: 'توري المجموعة عملت إيه، وليه بالطريقة دي.' },
]

const QUESTIONS = [
  {
    q: 'محتاج خبرة قبل كده؟',
    a: 'لأ. الكامبات و Discover و Fundamentals بيبدأوا من الصفر.',
  },
  {
    q: 'أونلاين ولا حضوري؟',
    a: 'أونلاين لايف في كل مصر، وحضوري أو هايبرد في القاهرة الكبرى والمنوفية. كامب الأوضة الذكية حضوري أو هايبرد بس، عشان الشغل على كيت حقيقي.',
  },
  {
    q: 'محتاج أجهزة إيه؟',
    a: 'لابتوب، أو تابلت بكاميرا لسن 10–13. في برامج الإلكترونيات الكيت بيبقى ملك الطالب وتمنه مش داخل في المصاريف، واللي أونلاين بيبدأ على محاكي.',
  },
  {
    q: 'الكامب هيوصّل ابني لإيه؟',
    a: 'الكامب جولة سريعة بمنتج واحد شغال، وبنعرف منه المستوى المناسب. بعده بيدخل البرنامج، و Discover مثلًا بيبدأ بالألعاب على Scratch قبل ما يوصل للروبوتات.',
  },
  {
    q: 'الدفع إزاي؟',
    a: 'شهري، بإنستاباي أو فودافون كاش أو تحويل بنكي. بترفع صورة الإيصال، والمكان بيتأكد بعد المراجعة. أي سعر مش مكتوب هنا بيتأكد معاك قبل ما تدفع.',
  },
]

const price = (amount: number) => amount.toLocaleString('en-US')

export function LandingPage() {
  usePageTitle('صانع | SANEA: نتعلم لنصنع')

  const campsOpen = areCampsOpen()
  const whatsapp = whatsappLink()
  const heroRef = useRef<HTMLElement>(null)
  const joinRef = useRef<HTMLElement>(null)
  const [showSticky, setShowSticky] = useState(false)

  // The mobile button appears only while no other sign-up button is near.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const visible = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) visible.add(target)
        else visible.delete(target)
      }
      setShowSticky(visible.size === 0)
    })
    for (const { current } of [heroRef, joinRef]) if (current) observer.observe(current)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        روح للمحتوى
      </a>
      <header className="bar bar-dark">
        <div className="wrap bar-inner">
          <Wordmark />
          <nav className="bar-nav" aria-label="أقسام الصفحة">
            {campsOpen && <a href="#camps">الكامبات</a>}
            <a href="#programs">البرامج والأسعار</a>
            <a href="#parents">لولي الأمر</a>
          </nav>
          <Link className="button button-small" to="/register">
            سجّل
          </Link>
        </div>
      </header>

      <main id="main">
        <section className="hero" ref={heroRef}>
          <div className="wrap">
            <h1>
              متتفرجش. <span className="mark">ابنيها.</span>
            </h1>
            <p className="lead-text">
              من 10 لـ 19 سنة، وكل شهر بتخلّص مشروع شغال بإيدك. قولنا عايز تبني إيه وهنوريك تبدأ منين.
            </p>
            <Picker />
          </div>
        </section>

        {campsOpen && (
          <section id="camps" className="section">
            <div className="wrap">
              <h2>كامبات أجازة نص السنة</h2>
              <p className="section-intro">
                {CAMP_FORMAT}، من 23 يناير لـ 4 فبراير، وتطلع بحاجة شغالة. رسوم الكامب بتتخصم من أول
                موديول لو حجزته قبل 6 فبراير.
              </p>
              <ul className="camps">
                {CAMPS.map((camp) => (
                  <li key={camp.id} className="camp">
                    <img
                      className={`photo camp-photo camp-photo-${camp.build}`}
                      src={offerPhoto(camp.id)}
                      alt=""
                      width="960"
                      height="720"
                      loading="lazy"
                    />
                    <div className="camp-body">
                      <p className="camp-age">
                        من {camp.minAge} لـ {camp.maxAge} سنة
                      </p>
                      <h3>{camp.name}</h3>
                      <p className="camp-outcome">{camp.outcome}</p>
                      <p className="camp-steps">{camp.steps.join(' ← ')}</p>
                      <p className="camp-where">{camp.where}</p>
                      <Link
                        className="button"
                        to={`/register?offer=${camp.id}`}
                        aria-label={`سجّل في ${camp.name}`}
                      >
                        سجّل في الكامب
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="deadline">التسجيل مفتوح لحد 15 يناير، الساعة 11 بالليل.</p>
            </div>
          </section>
        )}

        <section id="session" className="section section-navy">
          <div className="wrap">
            <h2>ساعتين، وتطلع بحاجة جديدة شغالة</h2>
            <p className="section-intro">أطول وقت في السيشن للبناء، مش للشرح.</p>
            <img
              className="photo session-photo"
              src={WORKSHOP_PHOTO}
              alt=""
              width="1680"
              height="720"
              loading="lazy"
            />
            <div className="session-bar" aria-hidden="true">
              {SESSION_STEPS.map((step, index) => (
                <span key={step.name} style={{ flexGrow: step.minutes }} className={`seg seg-${index + 1}`}>
                  {step.minutes}
                </span>
              ))}
            </div>
            <ol className="session-steps">
              {SESSION_STEPS.map((step, index) => (
                <li key={step.name} className={`step-${index + 1}`}>
                  <h3>
                    {step.name}
                    <span className="minutes">
                      {step.minutes} {step.minutes <= 10 ? 'دقايق' : 'دقيقة'}
                    </span>
                  </h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="programs" className="section">
          <div className="wrap">
            <h2>البرامج والأسعار</h2>
            <p className="section-intro">
              سيشن لايف كل أسبوع، في مجموعة من 10 لـ 12 طالب. الموديولات الجاية من أسبوع 6 فبراير.
            </p>

            <div className="program-block">
              <div className="program-head">
                <h3>من 10 لـ 13 سنة</h3>
                <p>
                  <bdi lang="en">SANEA Discover</bdi>: 6 مستويات، كل مستوى 3 شهور.
                </p>
                <Link className="button button-outline" to="/register?offer=discover">
                  سجّل في Discover
                </Link>
              </div>
              <ol className="levels">
                {DISCOVER_LEVELS.map((level, index) => (
                  <li key={level.name}>
                    <span className="level-number">{index + 1}</span>
                    <div>
                      <h4>{level.name}</h4>
                      <p>{level.builds}</p>
                    </div>
                    <p className="price">
                      <strong>{price(level.price)}</strong> جنيه/شهر
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="program-block">
              <div className="program-head">
                <h3>من 14 لـ 19 سنة</h3>
                <p>البداية واحدة، والطرق كتير.</p>
              </div>
              <div className="tracks">
                <article className="track track-start">
                  <h4 lang="en" dir="ltr">
                    {PROGRAMS.fundamentals.name}
                  </h4>
                  <p>{PROGRAMS.fundamentals.outcome}. موديول Basic وبعده Advanced.</p>
                  <p className="price">السعر بيتأكد معاك قبل الدفع</p>
                  <Link className="text-link" to="/register?offer=fundamentals">
                    ابدأ من هنا
                  </Link>
                </article>
                <div className="track-fork">
                  <article className="track">
                    <h4 lang="en" dir="ltr">
                      {PROGRAMS['embedded-iot'].name}
                    </h4>
                    <p>{PROGRAMS['embedded-iot'].outcome}. 3 ترمات، بعد كامب الأوضة الذكية أو Fundamentals Basic.</p>
                    <p className="price">
                      الترم الأول <strong>{price(EMBEDDED_TERM_PRICES[0])}</strong>، التاني{' '}
                      <strong>{price(EMBEDDED_TERM_PRICES[1])}</strong>، التالت{' '}
                      <strong>{price(EMBEDDED_TERM_PRICES[2])}</strong> جنيه في الشهر
                    </p>
                    <Link className="text-link" to="/register?offer=embedded-iot">
                      سجّل في Embedded & IoT
                    </Link>
                  </article>
                  <article className="track">
                    <h4 lang="en" dir="ltr">
                      {PROGRAMS.web.name}
                    </h4>
                    <p>{PROGRAMS.web.outcome}. 3 ترمات، بعد Fundamentals Basic.</p>
                    <p className="price">السعر بيتأكد معاك قبل الدفع</p>
                    <Link className="text-link" to="/register?offer=web">
                      سجّل اهتمامك بـ Web
                    </Link>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="parents" className="section section-tint">
          <div className="wrap parents-inner">
            <div>
              <h2>لولي الأمر: هتشوف الدليل بعينك</h2>
              <p className="section-intro">
                كل مشروع ابنك أو بنتك بيعرضه بيتراجع مع المدرب، وممكن يدخل «سجل الصانع»: عمل إيه، واحتاج
                مساعدة قد إيه، واتقيّم إزاي. ومع كل موديول شهادة.
              </p>
              <article className="record" aria-label="مثال توضيحي من سجل الصانع">
                <p className="record-tag">مثال توضيحي</p>
                <h3>نور بيولع لوحده في الضلمة</h3>
                <dl>
                  <div>
                    <dt>المجال</dt>
                    <dd>البناء</dd>
                  </div>
                  <div>
                    <dt>المساعدة</dt>
                    <dd>تلميحات بس</dd>
                  </div>
                  <div>
                    <dt>شغال؟</dt>
                    <dd>4 من 4</dd>
                  </div>
                  <div>
                    <dt>فاهمه؟</dt>
                    <dd>3 من 4</dd>
                  </div>
                </dl>
              </article>
            </div>
            <div className="questions">
              <img className="photo family-photo" src={FAMILY_PHOTO} alt="" width="1080" height="720" loading="lazy" />
              <h3>أسئلة الأهالي</h3>
              {QUESTIONS.map(({ q, a }) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
              {whatsapp && (
                <a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">
                  عندك سؤال تاني؟ كلمنا على واتساب
                </a>
              )}
            </div>
          </div>
        </section>

        <section id="join" className="section join" ref={joinRef}>
          <div className="wrap">
            <h2>أول مشروع ليك مستنيك</h2>
            <p className="section-intro">
              اعمل حسابك في 3 خطوات. الحساب مجاني ومش بيلزمك بأي دفع.
            </p>
            <Link className="button button-big" to="/register">
              اعمل حسابك
            </Link>
            <p className="join-note">
              جهّز: اسمك واسم ولي أمرك بالعربي والإنجليزي، ورقم واتساب وإيميل ولي الأمر.
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <Wordmark />
          <p>
            نتعلم لنصنع <span aria-hidden="true">|</span> <bdi lang="en">Learn by Building</bdi>
          </p>
        </div>
      </footer>

      {showSticky && (
        <div className="sticky-cta">
          <a className="button" href="#picker">
            شوف تبدأ منين
          </a>
        </div>
      )}
    </>
  )
}
