export const quietHours = {
  start: 22,
  end: 8,
} as const

export function formatQuietHour(hour: number, language: string): string {
  const isEnglish = language.toLowerCase().startsWith('en')

  if (!isEnglish) {
    return `${hour}h`
  }

  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    hour12: true,
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(2000, 0, 1, hour)))
}
