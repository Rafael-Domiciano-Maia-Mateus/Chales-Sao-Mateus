import {
  House,
  Zap,
  CloudLightning,
  Waves,
  Flame,
  Ambulance,
  Shield,
  type LucideIcon,
} from 'lucide-react'
import { business } from '../../config/business.config'

interface SafetyCategory {
  id: string
  icon: LucideIcon
  items: readonly string[]
}

export const safetyCategories: readonly SafetyCategory[] = [
  {
    id: 'property',
    icon: House,
    items: ['lockDoors', 'visitors', 'belongings', 'suspiciousActivity'],
  },
  {
    id: 'electrical',
    icon: Zap,
    items: [
      'turnOffDevices',
      'unplugChargers',
      'charging',
      'overload',
      'wetHands',
      'installations',
      'reportIssues',
      'essentialDevices',
    ],
  },
  {
    id: 'weather',
    icon: CloudLightning,
    items: ['shelter', 'outdoorAreas', 'trees', 'waterActivities', 'administration'],
  },
  {
    id: 'pool',
    icon: Waves,
    items: ['children', 'running', 'diving', 'dangerousObjects'],
  },
]

export const departureChecklist = [
  'airConditioning',
  'devices',
  'chargers',
  'stove',
  'doors',
  'gate',
] as const

export type ChecklistItem = (typeof departureChecklist)[number]

interface EmergencyContact {
  id: string
  number: string
  href: string
  icon: LucideIcon
}

export const emergencyContacts: readonly EmergencyContact[] = [
  {
    id: 'fireDepartment',
    number: '193',
    href: 'tel:193',
    icon: Flame,
  },
  {
    id: 'ambulance',
    number: '192',
    href: 'tel:192',
    icon: Ambulance,
  },
  {
    id: 'police',
    number: '190',
    href: 'tel:190',
    icon: Shield,
  },
]

export const safetySupport = {
  phone: business.phone.display,
  telephone: business.phone.tel,
  whatsapp: business.phone.whatsapp,
} as const
