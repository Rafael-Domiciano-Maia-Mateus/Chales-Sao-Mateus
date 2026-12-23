import {
  House,
  Waves,
  Flame,
  ShieldAlert,
  Wind,
  Users,
  Trash2,
  type LucideIcon,
} from 'lucide-react'

interface SmokingItem {
  id: string
  icon: LucideIcon
  titleKey: string
  descriptionKey?: string
}

export const prohibitedAreas: readonly SmokingItem[] = [
  {
    id: 'indoor',
    icon: House,
    titleKey: 'smoking.areas.prohibited.indoor',
  },
  {
    id: 'pool',
    icon: Waves,
    titleKey: 'smoking.areas.prohibited.pool',
  },
]

export const smokingGuidelines: readonly SmokingItem[] = [
  {
    id: 'extinguish',
    icon: Flame,
    titleKey: 'smoking.safety.extinguish.title',
    descriptionKey: 'smoking.safety.extinguish.description',
  },
  {
    id: 'fire',
    icon: ShieldAlert,
    titleKey: 'smoking.safety.fire.title',
    descriptionKey: 'smoking.safety.fire.description',
  },
  {
    id: 'smoke',
    icon: Wind,
    titleKey: 'smoking.safety.smoke.title',
    descriptionKey: 'smoking.safety.smoke.description',
  },
  {
    id: 'children',
    icon: Users,
    titleKey: 'smoking.safety.children.title',
    descriptionKey: 'smoking.safety.children.description',
  },
  {
    id: 'cleanliness',
    icon: Trash2,
    titleKey: 'smoking.safety.cleanliness.title',
    descriptionKey: 'smoking.safety.cleanliness.description',
  },
]
