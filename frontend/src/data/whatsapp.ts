import type { Offer } from './offers'

/** SANEA's WhatsApp, in international format. */
const NUMBER = '201032430521'

/** Opens a chat with the message already written. */
export function whatsappLink(offer?: Offer): string {
  const text = offer ? `عايز أعرف أكتر عن ${offer.name}` : 'عايز أعرف أكتر عن برامج صانع'
  return `https://wa.me/${NUMBER}?text=${encodeURIComponent(text)}`
}
