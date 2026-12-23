import { Moon, VolumeX } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { openingHoursConfig } from '../../opening-hours.config'
import styles from '../../opening-hours.module.css'

export function QuietAccess() {
  const { t, i18n } = useTranslation()

  const language = i18n.resolvedLanguage || 'pt-BR'

  const time = new Intl.DateTimeFormat(language, {
    hour: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(2000, 0, 1, openingHoursConfig.quietAccess.startsAt)))

  return (
    <section className={styles.quietCard} aria-labelledby="quiet-access-title">
      <div className={styles.cardHeader}>
        <div className={styles.quietIcon}>
          <Moon size={28} aria-hidden="true" />
        </div>

        <div>
          <h2 id="quiet-access-title">{t('openingHours.quiet.title')}</h2>

          <strong>{t('openingHours.quiet.time', { time })}</strong>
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
