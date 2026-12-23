import { AirVent, Utensils, Flame, Car, Waves, Wifi, Camera } from 'lucide-react'

export const chaletsConfig = {
  // Ajuste se a rota já cadastrada no projeto tiver outro caminho.
  locationPath: '/location',
  poolHours: { start: '09:00', end: '21:00' },
  accommodations: [
    { id: 'standard', count: 8, capacity: 4 },
    { id: 'family', count: 2, capacity: 6 },
  ],
  hero: { id: 'facade', filename: '../../../public/images/destination/beach.webp' },
  gallery: [
    { id: 'pool', filename: 'piscina.webp' },
    { id: 'bedroom', filename: 'quarto.webp' },
    { id: 'kitchen', filename: 'cozinha.webp' },
    { id: 'barbecue', filename: 'churrasqueira.webp' },
  ],
} as const

export const chaletsAmenities = [
  { id: 'airConditioning', icon: AirVent },
  { id: 'kitchen', icon: Utensils },
  { id: 'barbecue', icon: Flame },
  { id: 'parking', icon: Car },
  { id: 'pool', icon: Waves },
  { id: 'wifi', icon: Wifi },
  { id: 'monitoring', icon: Camera },
] as const

export type ChaletPhoto = {
  readonly id: string
  readonly filename: string
}

export function getChaletPhotoUrl(filename: string) {
  return `${import.meta.env.BASE_URL}images/chalets/${filename}`
}
