import { Clock } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { checkInConfig, formatCheckInTime } from '../../check-in.config'
import styles from '../../check-in.module.css'

export function CheckInSchedule() {
  const { t, i18n } = useTranslation()

  const language = i18n.resolvedLanguage || 'pt-BR'

  const start = formatCheckInTime(checkInConfig.start, language)

  const end = formatCheckInTime(checkInConfig.end, language)

  return (
    <section className={styles.scheduleCard} aria-labelledby="check-in-schedule-title">
      <Clock size={28} className={styles.scheduleIcon} aria-hidden="true" />

      <h2 id="check-in-schedule-title">{t('checkIn.schedule.title')}</h2>

      <div className={styles.scheduleTime}>
        <time dateTime={checkInConfig.start}>{start}</time>

        <span>{t('checkIn.schedule.separator')}</span>

        <time dateTime={checkInConfig.end}>{end}</time>
      </div>

      <div className={styles.divider} />

      <p>{t('checkIn.schedule.description', { start })}</p>
    </section>
  )
}
