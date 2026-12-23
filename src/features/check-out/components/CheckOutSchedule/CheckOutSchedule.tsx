import { Clock } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { checkOutConfig, formatCheckOutTime } from '../../check-out.config'
import styles from '../../check-out.module.css'

export function CheckOutSchedule() {
  const { t, i18n } = useTranslation()

  const language = i18n.resolvedLanguage || 'pt-BR'

  const deadline = formatCheckOutTime(checkOutConfig.deadline, language)

  return (
    <section className={styles.scheduleCard} aria-labelledby="check-out-schedule-title">
      <Clock size={28} className={styles.scheduleIcon} aria-hidden="true" />

      <h2 id="check-out-schedule-title">{t('checkOut.schedule.title')}</h2>

      <div className={styles.scheduleTime}>
        <span>{t('checkOut.schedule.prefix')}</span>

        <time dateTime={checkOutConfig.deadline}>{deadline}</time>
      </div>

      <div className={styles.divider} />

      <p>{t('checkOut.schedule.description')}</p>
    </section>
  )
}
