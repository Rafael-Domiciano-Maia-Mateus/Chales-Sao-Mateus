export const faqCategories = ['stay', 'amenities', 'rules', 'services'] as const

export type FaqCategory = (typeof faqCategories)[number]
export type FaqFilter = 'all' | FaqCategory

type FaqEntry = {
  id: string
  category: FaqCategory
}

export const faqItems = [
  { id: 'checkIn', category: 'stay' },
  { id: 'earlyLateArrival', category: 'stay' },
  { id: 'checkOut', category: 'stay' },
  { id: 'lateDeparture', category: 'stay' },
  { id: 'earlyDeparture', category: 'stay' },
  { id: 'access', category: 'stay' },
  { id: 'mainGate', category: 'stay' },
  { id: 'wifi', category: 'amenities' },
  { id: 'poolHours', category: 'amenities' },
  { id: 'poolGate', category: 'amenities' },
  { id: 'poolRestrictions', category: 'amenities' },
  { id: 'kitchen', category: 'amenities' },
  { id: 'barbecue', category: 'amenities' },
  { id: 'parking', category: 'amenities' },
  { id: 'music', category: 'rules' },
  { id: 'pets', category: 'rules' },
  { id: 'quietHours', category: 'rules' },
  { id: 'smoking', category: 'rules' },
  { id: 'visitors', category: 'rules' },
  { id: 'poolFood', category: 'rules' },
  { id: 'electricity', category: 'rules' },
  { id: 'delivery', category: 'services' },
  { id: 'recommendations', category: 'services' },
  { id: 'contact', category: 'services' },
] as const satisfies readonly FaqEntry[]

export type FaqId = (typeof faqItems)[number]['id']
export type FaqQuestion = {
  id: FaqId
  category: FaqCategory
  question: string
  answer: string
  keywords: string
}
