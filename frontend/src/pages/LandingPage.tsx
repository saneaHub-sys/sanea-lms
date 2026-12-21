import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageTitle } from '../components/usePageTitle'
import { Wordmark } from '../components/Wordmark'
import {
  CAMPS,
  CAMP_FORMAT,
  PROGRAMS,
  SUMMER_CAMPS,
  areCampsOpen,
  type Program,
} from '../data/offers'
import { FAMILY_PHOTO, WORKSHOP_PHOTO, offerPhoto } from '../data/photos'
import { whatsappLink } from '../data/whatsapp'
import { Picker } from '../features/picker/Picker'

const DIFFERENCES = [
  { usual: 'تتفرج على شرح', here: 'تبني بإيدك من أول يوم' },
  { usual: 'رقم في قاعة زحمة', here: 'من 10 لـ 12 طالب، والمدرب جنبك' },
  { usual: 'شهادة وخلاص', here: 'مشروع شغال توريه لأهلك' },
]

const PARENT_PROOF = [
  { title: 'تقرير كل أسبوع', text: 'تعرف ابنك أو بنتك وصلوا لإيه، من غير ما تسأل.' },
  { title: 'يوم عرض في آخر كل موديول', text: 'تحضر وتشوف المشروع شغال قدامك.' },
  { title: 'سجل الصانع وشهادة', text: 'كل مشروع بيخلص بيتسجل باسمه، ومع كل موديول شهادة.' },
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
    a: 'الكامب جولة سريعة بمنتج واحد شغال، وبنعرف منه المستوى المناسب. بعده بيدخل البرنامج، وكل مرحلة فيه بتخلص بمنتج أكبر من اللي قبله.',
  },
  {
    q: 'الدفع إزاي؟',
    a: 'شهري، بإنستاباي أو فودافون كاش أو تحويل بنكي. بتبعت صورة الإيصال على واتساب، والمكان بيتأكد بعد المراجعة. أي سعر مش مكتوب هنا بيتأكد معاك قبل ما تدفع.',
  },
]

const amount = (value: number) => value.toLocaleString('en-US')

function Price({ range }: { range: Program['monthlyPrice'] }) {
  if (!range) return <p className="price">السعر بيتأكد معاك قبل الدفع</p>
  return (
    <p className="price">
      من <strong>{amount(range[0])}</strong> لـ <strong>{amount(range[1])}</strong> جنيه في الشهر
    </p>
  )
}

function Products({ of: program }: { of: Program }) {
  return (
    <ol className="products">
      {program.products.map((product) => (
        <li key={product}>{product}</li>
      ))}
    </ol>
  )
}

export function LandingPage() {
  usePageTitle('صانع | SANEA: نتعلم لنصنع')

  const campsOpen = areCampsOpen()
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
      <header className="bar bar-sky">
        <div className="wrap bar-inner">
          <Wordmark />
          <nav className="bar-nav" aria-label="أقسام الصفحة">
            {campsOpen && <a href="#camps">الكامبات</a>}
            <a href="#parents">لولي الأمر</a>
            <a href="#programs">البرامج والأسعار</a>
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
            <p className="parent-link">
              <a href="#parents">إنت ولي أمر؟ شوف ابنك أو بنتك هيطلعوا بإيه</a>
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
              <div className="summer">
                <h3>جاي في الصيف</h3>
                <ul>
                  {SUMMER_CAMPS.map((camp) => (
                    <li key={camp.name}>
                      <strong>{camp.name}:</strong> {camp.outcome}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        <section id="parents" className="section section-sky">
          <div className="wrap halves">
            <div>
              <h2>لولي الأمر: هتشوف النتيجة بعينك</h2>
              <ul className="proof">
                {PARENT_PROOF.map(({ title, text }) => (
                  <li key={title}>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </li>
                ))}
              </ul>
              <a className="text-link" href={whatsappLink()} target="_blank" rel="noreferrer">
                كلمنا على واتساب
              </a>
            </div>
            <img className="photo" src={FAMILY_PHOTO} alt="" width="1080" height="720" loading="lazy" />
          </div>
        </section>

        <section id="different" className="section">
          <div className="wrap halves">
            <div>
              <h2>هنا الموضوع مختلف</h2>
              <ul className="differences">
                {DIFFERENCES.map(({ usual, here }) => (
                  <li key={here}>
                    <s>{usual}</s>
                    <strong>{here}</strong>
                  </li>
                ))}
              </ul>
            </div>
            <img className="photo" src={WORKSHOP_PHOTO} alt="" width="1680" height="720" loading="lazy" />
          </div>
        </section>

        <section id="programs" className="section section-tint">
          <div className="wrap">
            <h2>هتبني إيه في كل برنامج؟</h2>
            <p className="section-intro">
              سيشن لايف كل أسبوع، وكل مرحلة بتخلص بمنتج شغال. الموديولات الجاية من أسبوع 6 فبراير.
            </p>

            <div className="program-block">
              <div className="program-head">
                <h3>من 10 لـ 13 سنة</h3>
                <p>
                  <bdi lang="en">SANEA Discover</bdi>: 6 مستويات، كل مستوى 3 شهور.
                </p>
                <Price range={PROGRAMS.discover.monthlyPrice} />
                <Link className="button button-outline" to="/register?offer=discover">
                  سجّل في Discover
                </Link>
              </div>
              <Products of={PROGRAMS.discover} />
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
                  <p>موديولين، من الصفر.</p>
                  <Products of={PROGRAMS.fundamentals} />
                  <Price range={PROGRAMS.fundamentals.monthlyPrice} />
                  <Link className="text-link" to="/register?offer=fundamentals">
                    ابدأ من هنا
                  </Link>
                </article>
                <div className="track-fork">
                  <article className="track">
                    <h4 lang="en" dir="ltr">
                      {PROGRAMS['embedded-iot'].name}
                    </h4>
                    <p>3 ترمات، بعد كامب الأوضة الذكية أو Fundamentals Basic.</p>
                    <Products of={PROGRAMS['embedded-iot']} />
                    <Price range={PROGRAMS['embedded-iot'].monthlyPrice} />
                    <Link className="text-link" to="/register?offer=embedded-iot">
                      سجّل في Embedded & IoT
                    </Link>
                  </article>
                  <article className="track">
                    <h4 lang="en" dir="ltr">
                      {PROGRAMS.web.name}
                    </h4>
                    <p>3 ترمات، بعد Fundamentals Basic.</p>
                    <Products of={PROGRAMS.web} />
                    <Price range={PROGRAMS.web.monthlyPrice} />
                    <Link className="text-link" to="/register?offer=web">
                      سجّل اهتمامك بـ Web
                    </Link>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="questions" className="section">
          <div className="wrap narrow questions">
            <h2>أسئلة الأهالي</h2>
            {QUESTIONS.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
            <a className="text-link" href={whatsappLink()} target="_blank" rel="noreferrer">
              عندك سؤال تاني؟ كلمنا على واتساب
            </a>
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
