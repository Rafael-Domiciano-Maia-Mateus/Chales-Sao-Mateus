export function normalizeFaqSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

export function matchesFaqSearch(text: string, query: string): boolean {
  const normalized = normalizeFaqSearch(query)
  if (!normalized) return true

  const haystack = normalizeFaqSearch(text)
  const compact = haystack.replace(/ /g, '')

  return normalized.split(' ').every((term) =>
    haystack.includes(term) || compact.includes(term),
  )
}
