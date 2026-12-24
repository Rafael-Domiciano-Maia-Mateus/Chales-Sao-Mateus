import {
  UserX,
  PawPrint,
  Users,
  Ban,
  UtensilsCrossed,
  CigaretteOff,
  WineOff,
  type LucideIcon,
} from 'lucide-react'

export interface RuleItem {
  id: string
  icon: LucideIcon
  titleKey: string
  descriptionKey: string
}

export const noiseLegislation = {
  number: '4.357/2020',
  date: '2020-12-23',
  municipality: 'Ubatuba',
  url: 'https://www.ubatuba.sp.gov.br/diariooficial/lei__de_-104/',
} as const

export const noiseAreas = ['indoor', 'outdoor', 'pool'] as const

export const legislationArticles = [
  'article1',
  'article6',
  'article10',
  'article21',
  'article23',
] as const

export const generalRules: readonly RuleItem[] = [
  {
    id: 'pets',
    icon: PawPrint,
    titleKey: 'rules.general.pets.title',
    descriptionKey: 'rules.general.pets.description',
  },
  {
    id: 'visitors',
    icon: UserX,
    titleKey: 'rules.general.visitors.title',
    descriptionKey: 'rules.general.visitors.description',
  },
  {
    id: 'occupancy',
    icon: Users,
    titleKey: 'rules.general.occupancy.title',
    descriptionKey: 'rules.general.occupancy.description',
  },
  {
    id: 'balls',
    icon: Ban,
    titleKey: 'rules.general.balls.title',
    descriptionKey: 'rules.general.balls.description',
  },
]

export const poolRules: readonly RuleItem[] = [
  {
    id: 'food',
    icon: UtensilsCrossed,
    titleKey: 'rules.pool.food.title',
    descriptionKey: 'rules.pool.food.description',
  },
  {
    id: 'smoking',
    icon: CigaretteOff,
    titleKey: 'rules.pool.smoking.title',
    descriptionKey: 'rules.pool.smoking.description',
  },
  {
    id: 'objects',
    icon: WineOff,
    titleKey: 'rules.pool.objects.title',
    descriptionKey: 'rules.pool.objects.description',
  },
]
