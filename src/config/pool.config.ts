export const poolConfig = {
  schedule: {
    start: 9,
    end: 21,
  },

  gate: {
    mustRemainClosed: true,
    latchPosition: 'upperRight',
  },

  safetyRestrictions: ['heavyRain', 'lightning', 'thunder', 'powerOutage'],
} as const

export function formatPoolHour(hour: number, language: string): string {
  if (!language.toLowerCase().startsWith('en')) {
    return `${hour}h`
  }

  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    hour12: true,
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(2000, 0, 1, hour)))
}
