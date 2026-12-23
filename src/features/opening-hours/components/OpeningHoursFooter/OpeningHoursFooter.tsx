import { HeartHandshake } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import styles from '../../opening-hours.module.css'

export function OpeningHoursFooter() {
  const { t } = useTranslation()

  return (
    <footer className={styles.footer}>
      <HeartHandshake size={32} aria-hidden="true" />

      <h2>{t('openingHours.footer.title')}</h2>

      <p>{t('openingHours.footer.description')}</p>
    </footer>
  )
}
