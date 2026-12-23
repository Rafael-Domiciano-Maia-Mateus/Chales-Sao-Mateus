import { MoonStar } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import styles from '../../quiet-hours.module.css'

export function QuietHoursHeader() {
  const { t } = useTranslation()

  return (
    <header className={styles.header}>
      <div className={styles.headerIcon}>
        <MoonStar size={36} aria-hidden="true" />
      </div>

      <h1>{t('quietHours.title')}</h1>

      <p>{t('quietHours.description')}</p>
    </header>
  )
}
