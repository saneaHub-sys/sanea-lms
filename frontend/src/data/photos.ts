import code from '../assets/photos/code.webp'
import family from '../assets/photos/family.webp'
import robot from '../assets/photos/robot.webp'
import room from '../assets/photos/room.webp'
import workshop from '../assets/photos/workshop.webp'

/**
 * AI-generated placeholders, not photos of SANEA students. Replace the files in
 * src/assets/photos with real ones; showing a student's face needs their
 * parent's written consent.
 */
export const WORKSHOP_PHOTO = workshop
export const FAMILY_PHOTO = family

const OFFER_PHOTOS: Record<string, string> = {
  'mini-maker-camp': robot,
  discover: robot,
  'first-program-camp': code,
  fundamentals: code,
  web: code,
  'smart-room-camp': room,
  'embedded-iot': room,
}

export const offerPhoto = (offerId: string): string | undefined => OFFER_PHOTOS[offerId]
