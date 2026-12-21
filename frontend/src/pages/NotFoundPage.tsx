import { Link } from 'react-router-dom'
import { usePageTitle } from '../components/usePageTitle'
import { Wordmark } from '../components/Wordmark'

export function NotFoundPage() {
  usePageTitle('الصفحة مش موجودة | صانع')
  return (
    <>
      <header className="bar">
        <div className="wrap bar-inner">
          <Wordmark />
        </div>
      </header>
      <main className="wrap narrow message-page">
        <h1>الصفحة دي مش موجودة</h1>
        <p>ممكن اللينك اتغيّر أو اتكتب غلط.</p>
        <Link className="button" to="/">
          ارجع للصفحة الرئيسية
        </Link>
      </main>
    </>
  )
}
