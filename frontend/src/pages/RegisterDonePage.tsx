import { Link, Navigate, useLocation } from 'react-router-dom'
import { usePageTitle } from '../components/usePageTitle'
import { Wordmark } from '../components/Wordmark'

export function RegisterDonePage() {
  usePageTitle('تم إنشاء الحساب | صانع')
  const email = (useLocation().state as { email?: string } | null)?.email
  if (!email) return <Navigate to="/register" replace />

  return (
    <>
      <header className="bar">
        <div className="wrap bar-inner">
          <Wordmark />
        </div>
      </header>
      <main className="wrap narrow message-page">
        <h1>تم إنشاء حساب الطالب</h1>
        <p>
          بريد الدخول هو <bdi className="email">{email}</bdi>. احتفظ به وبكلمة المرور.
        </p>
        <h2>الخطوة التالية</h2>
        <p>اختيار البرنامج أو الفصل المناسب، ثم رفع إيصال الدفع ليراجعه فريق صانع.</p>
        <Link className="button" to="/#programs">
          تعرّف على البرامج
        </Link>
      </main>
    </>
  )
}
