import { Moon, Stars } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { quietHours, formatQuietHour } from '../../../../config/quiet-hours.config'
import styles from '../../quiet-hours.module.css'

export function QuietHoursBanner() {
  const { t, i18n } = useTranslation()

  const language = i18n.resolvedLanguage || 'pt-BR'

  const start = formatQuietHour(quietHours.start, language)

  const end = formatQuietHour(quietHours.end, language)

  return (
    <section className={styles.nightBanner} aria-labelledby="quiet-hours-title">
      <div className={styles.nightIllustration} aria-hidden="true">
        <Stars size={24} className={styles.starsLeft} />

        <div className={styles.moonGlow}>
          <Moon size={64} strokeWidth={1.5} fill="currentColor" />
        </div>

        <Stars size={30} className={styles.starsRight} />
      </div>

      <h2 id="quiet-hours-title">{t('quietHours.schedule.title')}</h2>

      <div className={styles.timeRange}>
        <strong>{start}</strong>

        <span aria-hidden="true">—</span>

        <strong>{end}</strong>
      </div>

      <div className={styles.bannerDivider} />

      <p>{t('quietHours.schedule.description')}</p>
    </section>
  )
}
