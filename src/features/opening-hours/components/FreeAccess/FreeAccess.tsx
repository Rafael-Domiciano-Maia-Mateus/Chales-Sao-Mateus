import { DoorOpen } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { openingHoursConfig } from '../../opening-hours.config'
import styles from '../../opening-hours.module.css'

export function FreeAccess() {
  const { t } = useTranslation()

  return (
    <section className={styles.accessCard} aria-labelledby="free-access-title">
      <div className={styles.accessIcon}>
        <DoorOpen size={32} aria-hidden="true" />
      </div>

      <strong className={styles.accessTime}>{openingHoursConfig.access.hoursPerDay}h</strong>

      <h2 id="free-access-title">{t('openingHours.access.title')}</h2>

      <p>{t('openingHours.access.description')}</p>
    </section>
  )
}
