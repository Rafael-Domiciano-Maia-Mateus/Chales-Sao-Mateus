import { KeyRound, CalendarCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { checkInConfig, formatCheckInTime } from '../../../check-in/check-in.config'
import { checkOutConfig, formatCheckOutTime } from '../../../check-out/check-out.config'
import styles from '../../rules.module.css'

export function StaySchedule() {
  const { t, i18n } = useTranslation()

  const language = i18n.resolvedLanguage || 'pt-BR'

  const start = formatCheckInTime(checkInConfig.start, language)

  const end = formatCheckInTime(checkInConfig.end, language)

  const deadline = formatCheckOutTime(checkOutConfig.deadline, language)

  return (
    <section className={styles.section} aria-labelledby="stay-schedule-title">
      <h2 id="stay-schedule-title">{t('rules.schedule.title')}</h2>

      <div className={styles.scheduleGrid}>
        <article className={styles.scheduleCard}>
          <KeyRound size={28} aria-hidden="true" />

          <h3>Check-in</h3>

          <strong>
            {t('rules.schedule.checkIn', {
              start,
              end,
            })}
          </strong>
        </article>

        <article className={styles.scheduleCard}>
          <CalendarCheck size={28} aria-hidden="true" />

          <h3>Check-out</h3>

          <strong>
            {t('rules.schedule.checkOut', {
              deadline,
            })}
          </strong>
        </article>
      </div>

      <p className={styles.scheduleNotice}>{t('rules.schedule.notice')}</p>
    </section>
  )
}
