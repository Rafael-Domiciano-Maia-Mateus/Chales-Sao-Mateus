// Sources and last verification are documented in README.md.
// Times in the municipal PDFs are experimental schedules from 2024.
const municipalityPdfBase =
  'https://www.ubatuba.sp.gov.br/wp-content/uploads/sites/2/2024/08/'

export const transport = {
  operator: {
    name: 'SOU Ubatuba',
    website: 'https://soutransportes.com.br/ubatuba/',
    officialContact: 'https://links.soutransportes.com.br/',
    fare: {
      value: 5,
      currency: 'BRL',
      referenceYear: 2026,
    },
  },
  // Published by the municipality in October 2024. Confirm with operator if needed.
  sac: {
    display: '0800 460 0800',
    tel: 'tel:08004600800',
    source: 'https://www.ubatuba.sp.gov.br/noticias/legado/sacsoutransportes',
  },
  schedules: [
    {
      id: 'weekdays',
      url: `${municipalityPdfBase}HORARIOS-DIAS-UTEIS-QUADRO-UBATUBA.pdf`,
      date: '2024-08-29',
    },
    {
      id: 'saturday',
      url: `${municipalityPdfBase}HORARIOS-SABADO-QUADRO-UBATUBA.pdf`,
      date: '2024-08-31',
    },
    {
      id: 'sunday',
      url: `${municipalityPdfBase}HORARIOS-DOMINGO-QUADRO-UBATUBA.pdf`,
      date: '2024-09-01',
    },
  ],
  // Municipal transport diagnostic, 2024, page 89.
  // These are reference lines for the Barra Seca beach area,
  // NOT a guarantee of present-day route, frequency, or stop by the property.
  nearbyRoutes: [
    { number: '130', name: 'Casanga' },
    { number: '140', name: 'Prumirim' },
    { number: '150', name: 'Ubatumirim' },
    { number: '160', name: 'Almada' },
    { number: '170', name: 'Picinguaba Vila' },
    { number: '180', name: 'Picinguaba Divisa' },
    { number: '220', name: 'Puruba' },
    { number: '230', name: 'Camburi' },
  ],
  routeSource:
    'https://www.ubatuba.sp.gov.br/wp-content/uploads/sites/2/2024/05/RT.-03_Relatorio-do-Diagnostico_REV.1_2024.04.09_Parte01.pdf#page=89',
} as const

export function formatScheduleDate(date: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`))
}
