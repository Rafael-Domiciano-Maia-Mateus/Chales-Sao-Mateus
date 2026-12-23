import { business } from '../../config/business.config'

export const checkOutConfig = {
  deadline: '10:00',
  earlyDepartureBefore: '08:00',
  contactUrl: business.phone.whatsapp,
} as const

export function formatCheckOutTime(time: string, language: string): string {
  const [hours, minutes] = time.split(':').map(Number)

  const date = new Date(2000, 0, 1, hours, minutes)

  return new Intl.DateTimeFormat(language, {
    hour: 'numeric',
    minute: '2-digit',
    hour12: language.startsWith('en'),
  }).format(date)
}
