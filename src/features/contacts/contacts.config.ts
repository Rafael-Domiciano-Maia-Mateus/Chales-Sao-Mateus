import { Phone, MessageCircle, Instagram, type LucideIcon } from 'lucide-react'
import { business } from '../../config/business.config'

export type ContactChannel = 'phone' | 'whatsapp' | 'instagram'

export interface ContactItem {
  id: ContactChannel
  labelKey: string
  value: string
  href: string
  icon: LucideIcon
  external: boolean
}

export const contacts: readonly ContactItem[] = [
  {
    id: 'phone',
    labelKey: 'contacts.channels.phone',
    value: business.phone.display,
    href: business.phone.tel,
    icon: Phone,
    external: false,
  },
  {
    id: 'whatsapp',
    labelKey: 'contacts.channels.whatsapp',
    value: business.phone.display,
    href: business.phone.whatsapp,
    icon: MessageCircle,
    external: true,
  },
  {
    id: 'instagram',
    labelKey: 'contacts.channels.instagram',
    value: `@${business.instagram.username}`,
    href: business.instagram.url,
    icon: Instagram,
    external: true,
  },
]
