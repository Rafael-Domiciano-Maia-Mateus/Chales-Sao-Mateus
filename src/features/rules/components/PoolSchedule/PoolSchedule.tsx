import { Clock, Droplets } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { poolConfig, formatPoolHour } from '../../../../config/pool.config'
import styles from '../../rules.module.css'

export function PoolSchedule() {
  const { t, i18n } = useTranslation()

  const language = i18n.resolvedLanguage || 'pt-BR'

  const start = formatPoolHour(poolConfig.schedule.start, language)

  const end = formatPoolHour(poolConfig.schedule.end, language)

  return (
    <section className={styles.poolScheduleCard} aria-labelledby="pool-schedule-title">
      <div className={styles.poolScheduleIcon}>
        <Clock size={30} aria-hidden="true" />
      </div>

      <h2 id="pool-schedule-title">{t('rules.poolSchedule.title')}</h2>

      <div className={styles.poolTimeRange}>
        <strong>{start}</strong>
        <span aria-hidden="true">—</span>
        <strong>{end}</strong>
      </div>

      <span className={styles.poolDailyLabel}>{t('rules.poolSchedule.daily')}</span>

      <div className={styles.poolMaintenance}>
        <Droplets size={22} aria-hidden="true" />

        <p>
          {t('rules.poolSchedule.maintenance', {
            end,
          })}
        </p>
      </div>
    </section>
  )
}
