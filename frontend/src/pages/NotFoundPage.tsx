import { Link } from 'react-router-dom'
import { usePageTitle } from '../components/usePageTitle'
import { Wordmark } from '../components/Wordmark'

export function NotFoundPage() {
  usePageTitle('الصفحة غير موجودة | صانع')
  return (
    <>
      <header className="bar">
        <div className="wrap bar-inner">
          <Wordmark />
        </div>
      </header>
      <main className="wrap narrow message-page">
        <h1>هذه الصفحة غير موجودة</h1>
        <p>ربما تغيّر الرابط أو كُتب بشكل غير صحيح.</p>
        <Link className="button" to="/">
          العودة إلى الصفحة الرئيسية
        </Link>
      </main>
    </>
  )
}
