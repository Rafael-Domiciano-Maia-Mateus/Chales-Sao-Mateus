import { navigation, type NavItem } from '../../config/navigation.config'
const pick = (...keys: NavItem['key'][]) =>
  keys.flatMap((k) => navigation.filter((i) => i.key === k))
export const quickAccess = pick(
  'location',
  'wifi',
  'contacts',
  'hours',
  'beaches',
  'about',
  'experiences',
  'nearby',
)
export const importantInfo = pick(
  'checkIn',
  'checkOut',
  'safety',
  'smoking',
  'quiet',
  'rules',
  'transport',
  'faq',
)
export const images = {
  hero: '/images/property/pool.webp',
  destination: '/images/destination/beach.webp',
}
