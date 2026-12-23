import { Clock } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import styles from '../../opening-hours.module.css'

export function OpeningHoursHeader() {
  const { t } = useTranslation()

  return (
    <header className={styles.header}>
      <div className={styles.headerIcon}>
        <Clock size={36} aria-hidden="true" />
      </div>

      <h1>{t('openingHours.title')}</h1>

      <p>{t('openingHours.description')}</p>
    </header>
  )
}
