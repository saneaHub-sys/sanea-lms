const KEY = 'sanea-source'

/**
 * Remembers which post or platform brought the visitor, from ?src= or
 * ?utm_source=, so registrations can be counted per channel.
 */
export function captureSource(search = window.location.search) {
  const params = new URLSearchParams(search)
  const source = params.get('src') ?? params.get('utm_source')
  if (!source || !/^[\w.-]{1,40}$/.test(source)) return
  try {
    sessionStorage.setItem(KEY, source)
  } catch {
    // Storage can be blocked; the visit simply has no recorded source.
  }
}

export function getSource(): string | null {
  try {
    return sessionStorage.getItem(KEY)
  } catch {
    return null
  }
}
