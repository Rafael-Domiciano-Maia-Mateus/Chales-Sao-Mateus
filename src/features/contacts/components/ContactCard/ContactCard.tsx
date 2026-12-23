import { ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { ContactItem } from '../../contacts.config'
import styles from '../../contacts.module.css'

interface ContactCardProps {
  contact: ContactItem
}

export function ContactCard({ contact }: ContactCardProps) {
  const { t } = useTranslation()

  const Icon = contact.icon

  return (
    <a
      href={contact.href}
      className={styles.contactCard}
      target={contact.external ? '_blank' : undefined}
      rel={contact.external ? 'noopener noreferrer' : undefined}
    >
      <div className={styles.contactIcon} data-channel={contact.id}>
        <Icon size={24} aria-hidden="true" />
      </div>

      <div className={styles.contactInfo}>
        <strong>{t(contact.labelKey)}</strong>
        <span>{contact.value}</span>
      </div>

      <ChevronRight size={20} className={styles.chevron} aria-hidden="true" />
    </a>
  )
}
