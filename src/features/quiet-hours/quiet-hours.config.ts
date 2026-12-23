import { MessageCircle, DoorOpen, Car, Footprints, type LucideIcon } from 'lucide-react'

export interface QuietGuideline {
  id: string
  icon: LucideIcon
  titleKey: string
  descriptionKey: string
}

export const quietGuidelines: readonly QuietGuideline[] = [
  {
    id: 'conversations',
    icon: MessageCircle,
    titleKey: 'quietHours.guidelines.conversations.title',
    descriptionKey: 'quietHours.guidelines.conversations.description',
  },
  {
    id: 'access',
    icon: DoorOpen,
    titleKey: 'quietHours.guidelines.access.title',
    descriptionKey: 'quietHours.guidelines.access.description',
  },
  {
    id: 'vehicles',
    icon: Car,
    titleKey: 'quietHours.guidelines.vehicles.title',
    descriptionKey: 'quietHours.guidelines.vehicles.description',
  },
  {
    id: 'commonAreas',
    icon: Footprints,
    titleKey: 'quietHours.guidelines.commonAreas.title',
    descriptionKey: 'quietHours.guidelines.commonAreas.description',
  },
]
