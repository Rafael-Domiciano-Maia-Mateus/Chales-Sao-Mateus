import { quietHours } from '../../config/quiet-hours.config'

export const openingHoursConfig = {
  access: {
    unrestricted: true,
    hoursPerDay: 24,
  },

  quietAccess: {
    startsAt: quietHours.start,
    endsAt: quietHours.end,
  },

  gate: {
    automaticClosing: false,
    steps: ['pressButton', 'clearPassage', 'waitUntilClosed'],
  },
} as const
