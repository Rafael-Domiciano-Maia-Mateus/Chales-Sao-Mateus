export type BusinessCategory = 'pizza' | 'snacks' | 'restaurant' | 'supermarket' | 'pharmacy'

export type BusinessService = 'delivery' | 'dineIn'

export type BusinessFilter = 'all' | 'delivery' | BusinessCategory

export type OpeningHours = {
  days: 'daily' | 'monSat' | 'sun'
  from: string
  to: string
}

export interface NearbyBusiness {
  id: string
  name: string
  category: BusinessCategory
  image?: string
  address: string
  navigationAddress?: string
  phone?: string
  whatsapp?: boolean
  instagram?: string
  website?: string
  onlineOrder?: string
  services?: readonly BusinessService[]
  hours?: readonly OpeningHours[]
  hoursNote?: 'semarRessaca'
  descriptionKey?: string
}

export const businessFilters: readonly BusinessFilter[] = [
  'all',
  'delivery',
  'pizza',
  'snacks',
  'restaurant',
  'supermarket',
  'pharmacy',
]

export const nearbyBusinesses: readonly NearbyBusiness[] = [
  // Alimentação

  {
    id: 'ponto-certo',
    name: 'Ponto Certo',
    category: 'pizza',
    image: 'ponto-certo.png',
    address: 'Rua das Begônias, 695 - Jardim Samambaia',
    phone: '5512996196872',
    whatsapp: true,
    instagram: 'pontocerto.ubatuba',
    services: ['delivery', 'dineIn'],
    descriptionKey: 'pontoCerto',
    hours: [{ days: 'monSat', from: '19:00', to: '23:30' }],
  },
  {
    id: 'night-lanches',
    name: 'Night Lanches',
    category: 'snacks',
    image: 'night-lanches.png',
    address: 'Av. Iperoig, 19 - Centro',
    phone: '5512991646320',
    whatsapp: true,
    instagram: 'nightlanches_',
    onlineOrder: 'https://pedido.anota.ai/loja/night-lanches-3',
    services: ['delivery', 'dineIn'],
    descriptionKey: 'nightLanches',
  },
  {
    id: 'santo-sabores',
    name: 'Santo Sabores',
    category: 'restaurant',
    image: 'santo-sabores.png',
    address: 'Rua Coronel Domiciano, 60 - Centro',
    navigationAddress: 'Rua Coronel Domiciano - Centro',
    phone: '5512996020682',
    whatsapp: true,
    instagram: 'santo.sabores',
    services: ['delivery', 'dineIn'],
    descriptionKey: 'santoSabores',
  },

  // Supermercados

  {
    id: 'semar-centro',
    name: 'Semar - Centro',
    category: 'supermarket',
    image: 'semar.webp',
    address: 'Rua Dona Maria Alves, 715 - Centro',
    phone: '551238341390',
    website: 'https://www.semarentrega.com.br/',
    hours: [{ days: 'monSat', from: '07:00', to: '22:00' }],
  },
  {
    id: 'semar-ressaca',
    name: 'Semar - Ressaca',
    category: 'supermarket',
    image: 'semar.webp',
    address: 'Av. João Duarte Ferreira, 330 - Ressaca',
    phone: '551238341400',
    website: 'https://www.semarentrega.com.br/',
    hoursNote: 'semarRessaca',
  },
  {
    id: 'tenda-atacado',
    name: 'Tenda Atacado',
    category: 'supermarket',
    image: 'tenda-atacado.webp',
    address: 'Rodovia BR-101, km 50,5 - Itaguá',
    phone: '551222858270',
    website: 'https://www.tendaatacado.com.br/',
    hours: [
      { days: 'monSat', from: '07:00', to: '23:00' },
      { days: 'sun', from: '07:00', to: '20:00' },
    ],
  },
  {
    id: 'shibata',
    name: 'Hipermercado Shibata',
    category: 'supermarket',
    image: 'shibata.webp',
    address: 'Rodovia Oswaldo Cruz, 754 - Mato Dentro',
    phone: '551235704000',
    website: 'https://shibata.com.br/',
    hours: [
      { days: 'monSat', from: '07:00', to: '22:00' },
      { days: 'sun', from: '07:00', to: '20:00' },
    ],
  },
  {
    id: 'conde-pereque-acu',
    name: 'Conde Supermercados - Perequê-Açu',
    category: 'supermarket',
    image: 'conde.webp',
    address: 'Rua Padre Manoel da Nóbrega, 2241 - Perequê-Açu',
    navigationAddress: 'Rua Padre Manoel da Nóbrega - Perequê-Açu',
    phone: '5512988578979',
    website: 'https://www.condesupermercados.com.br/',
    hours: [{ days: 'daily', from: '07:00', to: '22:00' }],
  },
  {
    id: 'conde-centro',
    name: 'Conde Supermercados - Centro',
    category: 'supermarket',
    image: 'conde.webp',
    address: 'Rua Professor Thomaz Galhardo, 979 - Centro',
    phone: '551238323831',
    website: 'https://www.condesupermercados.com.br/',
    hours: [{ days: 'daily', from: '07:00', to: '21:00' }],
  },
  {
    id: 'conde-itagua',
    name: 'Conde Supermercados - Itaguá',
    category: 'supermarket',
    image: 'conde.webp',
    address: 'Rua Capitão Felipe, 220 - Itaguá',
    phone: '551238353143',
    website: 'https://www.condesupermercados.com.br/',
    hours: [{ days: 'daily', from: '08:00', to: '22:00' }],
  },
  {
    id: 'conde-itagua-2',
    name: 'Conde Supermercados - Itaguá II',
    category: 'supermarket',
    image: 'conde.webp',
    address: 'Rua Capitão Felipe, 588 - Itaguá',
    phone: '551238353143',
    website: 'https://www.condesupermercados.com.br/',
    hours: [{ days: 'daily', from: '08:00', to: '22:00' }],
  },
  {
    id: 'conde-umuarama',
    name: 'Conde Supermercados - Umuarama',
    category: 'supermarket',
    image: 'conde.webp',
    address: 'Av. Rio Grande do Sul - Umuarama',
    navigationAddress: 'Av. Rio Grande do Sul - Umuarama',
    phone: '551239332987',
    website: 'https://www.condesupermercados.com.br/',
    hours: [{ days: 'daily', from: '08:00', to: '21:00' }],
  },

  // Farmácias

  {
    id: 'farma-conde-pereque-acu',
    name: 'Farma Conde - Perequê-Açu',
    category: 'pharmacy',
    image: 'farma-conde.webp',
    address: 'Rua Padre Manoel da Nóbrega, 1842 - Perequê-Açu',
    phone: '5512992147601',
    whatsapp: true,
  },
  {
    id: 'farma-conde-180',
    name: 'Farma Conde - Unidade II',
    category: 'pharmacy',
    image: 'farma-conde.webp',
    address: 'Av. Padre Manoel da Nóbrega, 180',
    phone: '551239352515',
  },
  {
    id: 'drogaria-sao-paulo',
    name: 'Drogaria São Paulo',
    category: 'pharmacy',
    image: 'drogaria-sao-paulo.webp',
    address: 'Rua Dona Maria Alves, 468 - Centro',
    phone: '551238322997',
    website: 'https://www.drogariasaopaulo.com.br/',
    services: ['delivery'],
  },
  {
    id: 'droga-raia',
    name: 'Droga Raia',
    category: 'pharmacy',
    image: 'droga-raia.webp',
    address: 'Rua Hans Staden, 443 - Centro',
    phone: '5512996834181',
    website: 'https://www.drogaraia.com.br/',
  },
  {
    id: 'farmacia-rede-nova',
    name: 'Farmácia Rede Nova',
    category: 'pharmacy',
    image: 'farmacia-rede-nova.webp',
    address: 'Rua Guarani, 517',
    phone: '5512991515214',
    services: ['delivery'],
  },
]
