import { MapPin } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import styles from '../../location.module.css'

export function LocationHeader() {
  const { t } = useTranslation()

  return (
    <header className={styles.header}>
      <div className={styles.headerIcon}>
        <MapPin size={36} aria-hidden="true" />
      </div>

      <h1>{t('location.title')}</h1>

      <p>{t('location.description')}</p>
    </header>
  )
}
