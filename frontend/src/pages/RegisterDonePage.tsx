import { Link, Navigate, useLocation } from 'react-router-dom'
import { usePageTitle } from '../components/usePageTitle'
import { Wordmark } from '../components/Wordmark'
import { findOffer } from '../data/offers'
import { offerPhoto } from '../data/photos'
import { whatsappLink } from '../data/whatsapp'

export function RegisterDonePage() {
  usePageTitle('حسابك جاهز | صانع')
  const state = useLocation().state as { email?: string; offerId?: string } | null
  if (!state?.email) return <Navigate to="/register" replace />

  const offer = findOffer(state.offerId ?? null)
  const whatsapp = whatsappLink(offer)

  return (
    <>
      <header className="bar">
        <div className="wrap bar-inner">
          <Wordmark />
        </div>
      </header>
      <main className="wrap narrow message-page">
        {offer && <img className="done-photo" src={offerPhoto(offer.id)} alt="" width="960" height="720" />}
        <h1>حسابك جاهز</h1>
        <p>
          هتدخل بالإيميل ده: <bdi className="email">{state.email}</bdi>
        </p>
        <h2>فاضل إيه؟</h2>
        <ol className="next-steps">
          <li>{offer ? `اختيارك: ${offer.name}، ${offer.when}.` : 'اختار الكامب أو البرنامج.'}</li>
          <li>ادفع بإنستاباي أو فودافون كاش أو تحويل بنكي، وارفع صورة الإيصال.</li>
          <li>فريق صانع بيراجع الإيصال، وبعدها مكانك بيتأكد.</li>
        </ol>
        {whatsapp ? (
          <a className="button" href={whatsapp} target="_blank" rel="noreferrer">
            كمّل معانا على واتساب
          </a>
        ) : (
          <Link className="button" to={offer ? '/' : '/#picker'}>
            {offer ? 'ارجع للصفحة الرئيسية' : 'اختار هتبني إيه'}
          </Link>
        )}
      </main>
    </>
  )
}
