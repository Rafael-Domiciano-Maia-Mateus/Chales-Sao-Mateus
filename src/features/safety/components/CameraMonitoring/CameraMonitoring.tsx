import { Camera, ShieldCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import styles from '../../safety.module.css'

export function CameraMonitoring() {
  const { t } = useTranslation()

  return (
    <section className={styles.monitoringCard} aria-labelledby="monitoring-title">
      <div className={styles.monitoringIcon}>
        <Camera size={40} aria-hidden="true" />
      </div>

      <strong className={styles.monitoringTime}>24h</strong>

      <h2 id="monitoring-title">{t('safety.monitoring.title')}</h2>

      <p>{t('safety.monitoring.description')}</p>

      <div className={styles.monitoringNotice}>
        <ShieldCheck size={20} aria-hidden="true" />

        <span>{t('safety.monitoring.notice')}</span>
      </div>
    </section>
  )
}
