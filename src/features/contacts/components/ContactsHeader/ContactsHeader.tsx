import { ContactRound } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import styles from '../../contacts.module.css'

export function ContactsHeader() {
  const { t } = useTranslation()

  return (
    <header className={styles.header}>
      <div className={styles.headerIcon}>
        <ContactRound size={36} aria-hidden="true" />
      </div>

      <h1>{t('contacts.title')}</h1>

      <p>{t('contacts.description')}</p>
    </header>
  )
}
