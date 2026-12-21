import { Link } from 'react-router-dom'

/** Text wordmark until the official logo file is added to the repository. */
export function Wordmark() {
  return (
    <Link to="/" className="wordmark" aria-label="صانع SANEA، الصفحة الرئيسية">
      <span className="wordmark-ar">صانع</span>
      <span className="wordmark-en" lang="en" dir="ltr">
        SANEA
      </span>
    </Link>
  )
}
