import { HeartHandshake } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import styles from '../../quiet-hours.module.css'

export function QuietHoursFooter() {
  const { t } = useTranslation()

  return (
    <footer className={styles.footer}>
      <HeartHandshake size={32} aria-hidden="true" />

      <h2>{t('quietHours.footer.title')}</h2>

      <p>{t('quietHours.footer.description')}</p>
    </footer>
  )
}
