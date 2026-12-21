import type { Offer } from './offers'

/** Null until VITE_WHATSAPP_NUMBER is set, and then no WhatsApp link is shown. */
export function whatsappLink(offer?: Offer): string | null {
  const number = import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, '')
  if (!number) return null
  const text = offer ? `عايز أعرف أكتر عن ${offer.name}` : 'عايز أعرف أكتر عن برامج صانع'
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}
