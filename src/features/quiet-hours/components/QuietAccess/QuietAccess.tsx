import { Moon, VolumeX } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { quietHours, formatQuietHour } from '../../../../config/quiet-hours.config'
import styles from '../../opening-hours.module.css'

export function QuietAccess() {
  const { t, i18n } = useTranslation()
  const language = i18n.resolvedLanguage || 'pt-BR'

  const start = formatQuietHour(quietHours.start, language)

  const end = formatQuietHour(quietHours.end, language)

  return (
    <section className={styles.quietCard} aria-labelledby="quiet-access-title">
      <div className={styles.cardHeader}>
        <div className={styles.quietIcon}>
          <Moon size={28} aria-hidden="true" />
        </div>

        <div>
          <h2 id="quiet-access-title">{t('openingHours.quiet.title')}</h2>

          <strong>{t('openingHours.quiet.time', { start, end })}</strong>
        </div>
      </div>

      <p>{t('openingHours.quiet.description')}</p>

      <div className={styles.quietReminder}>
        <VolumeX size={20} aria-hidden="true" />

        <span>{t('openingHours.quiet.reminder')}</span>
      </div>
    </section>
  )
}
