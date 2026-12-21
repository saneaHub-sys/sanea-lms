import { useEffect } from 'react'

/** Sets the tab title and starts the page at the top, or at its #section. */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [title])
}
