import { KeyRound, CalendarCheck, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { checkInConfig, formatCheckInTime } from '../../../check-in/check-in.config'
import { checkOutConfig, formatCheckOutTime } from '../../../check-out/check-out.config'
import styles from '../../opening-hours.module.css'

export function StaySchedule() {
  const { t, i18n } = useTranslation()

  const language = i18n.resolvedLanguage || 'pt-BR'

  const start = formatCheckInTime(checkInConfig.start, language)

  const end = formatCheckInTime(checkInConfig.end, language)

  const deadline = formatCheckOutTime(checkOutConfig.deadline, language)

  const schedule = [
    {
      id: 'check-in',
      title: 'Check-in',
      icon: KeyRound,
      path: '/check-in',
      time: t('openingHours.schedule.checkIn', {
        start,
        end,
      }),
    },
    {
      id: 'check-out',
      title: 'Check-out',
      icon: CalendarCheck,
      path: '/check-out',
      time: t('openingHours.schedule.checkOut', {
        deadline,
      }),
    },
  ]

  return (
    <section className={styles.scheduleSection} aria-labelledby="opening-schedule-title">
      <h2 id="opening-schedule-title">{t('openingHours.schedule.title')}</h2>

      <div className={styles.scheduleGrid}>
        {schedule.map((item) => {
          const Icon = item.icon

          return (
            <Link key={item.id} to={item.path} className={styles.scheduleCard}>
              <Icon size={28} aria-hidden="true" />

              <h3>{item.title}</h3>

              <strong>{item.time}</strong>

              <span className={styles.scheduleLink}>
                {t('openingHours.schedule.details')}

                <ChevronRight size={14} aria-hidden="true" />
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
