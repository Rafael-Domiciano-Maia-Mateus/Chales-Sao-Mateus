import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { formatScheduleDate, transport } from '../../transport.config'
import styles from '../../transport.module.css'

export function TransportSchedules() {
  const { t, i18n } = useTranslation()
  const locale = i18n.resolvedLanguage?.startsWith('en') ? 'en-US' : 'pt-BR'

  return (
    <section className={styles.section} aria-labelledby="transport-schedules-title">
      <div className={styles.sectionIntro}>
        <h2 id="transport-schedules-title">{t('transport.schedules.title')}</h2>
        <p>{t('transport.schedules.description')}</p>
      </div>

      <ul className={styles.scheduleList}>
        {transport.schedules.map(({ id, url, date }) => (
          <li key={id}>
            <a href={url} target="_blank" rel="noopener noreferrer"
              className={styles.scheduleCard}
              aria-label={t('transport.schedules.open', { day: t(`transport.schedules.days.${id}`) })}>
              <span className={styles.iconTile}><CalendarDays size={22} aria-hidden="true" /></span>
              <span className={styles.scheduleText}>
                <strong>{t(`transport.schedules.days.${id}`)}</strong>
                <span>{t('transport.schedules.documentDate', { date: formatScheduleDate(date, locale) })}</span>
              </span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>

      <p className={styles.note}>{t('transport.schedules.languageNote')}</p>
    </section>
  )
}
