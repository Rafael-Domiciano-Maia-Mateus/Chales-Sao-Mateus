export type ExperienceCategory = 'attractions' | 'boatTours' | 'fishing'

export type ExperienceFilter = 'all' | ExperienceCategory

export interface ExperienceContact {
  phone: string
  whatsapp?: boolean
}

export interface TicketPrice {
  label: string
  value: number
}

export interface Experience {
  id: string
  name: string
  categories: readonly ExperienceCategory[]
  descriptionKey: string
  image?: string
  operator?: string
  address?: string
  contacts?: readonly ExperienceContact[]
  email?: string
  instagram?: readonly string[]
  website?: string
  contactUrl?: string
  ticketsUrl?: string
  extraActivityUrl?: string
  hours?: {
    from: string
    to: string
  }
  specialHours?: readonly {
    date: string
    from?: string
    to?: string
    closed?: boolean
  }[]
  pricing?: {
    updatedAt: string
    tickets: readonly TicketPrice[]
    freeAdmissionKey?: string
  }
  highlights?: readonly string[]
}

export const experienceFilters: readonly ExperienceFilter[] = [
  'all',
  'attractions',
  'boatTours',
  'fishing',
]

export const experiences: readonly Experience[] = [
  {
    id: 'aquario-ubatuba',
    name: 'Aquário de Ubatuba',
    categories: ['attractions'],
    descriptionKey: 'aquarium',
    image: 'aquario-ubatuba.webp',
    address: 'Rua Guarani, 859 - Itaguá',
    contacts: [{ phone: '551238341382' }],
    email: 'contato@aquariodeubatuba.com.br',
    instagram: ['aquariodeubatuba.oficial'],
    website: 'https://aquariodeubatuba.com.br/',
    contactUrl: 'https://aquariodeubatuba.com.br/contato-do-aquario/',
    ticketsUrl: 'https://bilheteria.aquariodeubatuba.com.br/',
    hours: {
      from: '09:00',
      to: '22:00',
    },
    pricing: {
      updatedAt: '2026-12-23',
      tickets: [
        { label: 'full', value: 80 },
        { label: 'half', value: 40 },
        { label: 'familyPlusOne', value: 180 },
        { label: 'familyPlusTwo', value: 210 },
        { label: 'familyPlusThree', value: 230 },
        { label: 'familyPlusFour', value: 250 },
      ],
      freeAdmissionKey: 'aquarium',
    },
    highlights: [
      'penguins',
      'sharksAndRays',
      'marineLifeMuseum',
      'covered',
      'environmentalEducation',
    ],
  },
  {
    id: 'projeto-tamar',
    name: 'Projeto Tamar - Ubatuba',
    categories: ['attractions'],
    descriptionKey: 'tamar',
    image: 'projeto-tamar.webp',
    address: 'Rua Antônio Atanázio, 273 - Jardim Paula Nobre',
    contacts: [{ phone: '551238326202' }, { phone: '551238327014' }],
    email: 'tamaruba@tamar.org.br',
    instagram: ['projeto_tamar_oficial'],
    website: 'https://www.tamar.org.br/centros_visitantes.php?cod=9',
    ticketsUrl: 'https://ingressosubatuba.tamar.org.br/',
    extraActivityUrl: 'https://bit.ly/projetotamarubatuba',
    hours: {
      from: '09:00',
      to: '18:00',
    },
    specialHours: [
      { date: '2026-12-24', from: '09:00', to: '18:00' },
      { date: '2026-12-25', closed: true },
      { date: '2026-12-31', from: '09:00', to: '18:00' },
      { date: '2027-01-01', from: '12:00', to: '18:00' },
    ],
    pricing: {
      updatedAt: '2026-12-23',
      tickets: [
        { label: 'full', value: 48 },
        { label: 'half', value: 24 },
        { label: 'tamarFamily', value: 120 },
        { label: 'tamarGroup', value: 46 },
      ],
      freeAdmissionKey: 'tamar',
    },
    highlights: ['seaTurtles', 'caicaraMuseum', 'environmentalEducation', 'biologistForADay'],
  },
  {
    id: 'albacora',
    name: 'Albacora - Passeios de Lancha',
    categories: ['boatTours'],
    descriptionKey: 'albacora',
    image: 'albacora.webp',
    operator: 'Gelson Batista',
    contacts: [
      { phone: '5512997512065', whatsapp: true },
      { phone: '5512997454136', whatsapp: true },
    ],
    instagram: ['albacora_10'],
  },
  {
    id: 'preserva-ubatuba',
    name: 'Preserva Ubatuba',
    categories: ['boatTours', 'fishing'],
    descriptionKey: 'preserva',
    image: 'preserva-ubatuba.webp',
    operator: 'Thalles',
    contacts: [{ phone: '5512978126381', whatsapp: true }],
    instagram: ['preserva.ubatuba', 'thalles.pesca'],
  },
]
