import { Sunrise, Moon, type LucideIcon } from 'lucide-react'
import { business } from '../../config/business.config'

export const checkInConfig = {
  start: '12:00',
  end: '22:00',
  contactUrl: business.phone.whatsapp,
} as const

interface AlternativeTime {
  id: 'early' | 'late'
  icon: LucideIcon
  titleKey: string
  descriptionKey: string
}

export const alternativeTimes: readonly AlternativeTime[] = [
  {
    id: 'early',
    icon: Sunrise,
    titleKey: 'checkIn.alternatives.early.title',
    descriptionKey: 'checkIn.alternatives.early.description',
  },
  {
    id: 'late',
    icon: Moon,
    titleKey: 'checkIn.alternatives.late.title',
    descriptionKey: 'checkIn.alternatives.late.description',
  },
]

export function formatCheckInTime(time: string, language: string): string {
  const [hours, minutes] = time.split(':').map(Number)

  const date = new Date(2000, 0, 1, hours, minutes)

  return new Intl.DateTimeFormat(language, {
    hour: 'numeric',
    minute: '2-digit',
    hour12: language.startsWith('en'),
  }).format(date)
}
