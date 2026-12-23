export interface NavigationDestination {
  name: string
  address: string
  navigationAddress?: string
}

export function normalizeSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

export function formatPhone(phone: string): string {
  return phone.replace(/^55(\d{2})(\d{4,5})(\d{4})$/, '+55 ($1) $2-$3')
}

export function formatTime(time: string, language: string): string {
  const [hours, minutes] = time.split(':').map(Number)
  const isEnglish = language.startsWith('en')

  return new Intl.DateTimeFormat(isEnglish ? 'en-US' : 'pt-BR', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: isEnglish,
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(2000, 0, 1, hours, minutes)))
}

export function getNavigationLinks(business: NavigationDestination) {
  const address = business.navigationAddress ?? business.address

  const destination = encodeURIComponent(`${business.name}, ${address}, Ubatuba, São Paulo, Brasil`)

  return {
    googleMaps: `https://www.google.com/maps/dir/?api=1&destination=${destination}`,
    appleMaps: `https://maps.apple.com/?daddr=${destination}&dirflg=d`,
    waze: `https://www.waze.com/ul?q=${destination}&navigate=yes`,
  }
}
