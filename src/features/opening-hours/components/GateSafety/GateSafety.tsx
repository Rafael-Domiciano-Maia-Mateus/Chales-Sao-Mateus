import { ShieldAlert } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { openingHoursConfig } from '../../opening-hours.config'
import styles from '../../opening-hours.module.css'

export function GateSafety() {
  const { t } = useTranslation()

  return (
    <section className={styles.gateCard} aria-labelledby="gate-safety-title">
      <div className={styles.cardHeader}>
        <div className={styles.gateIcon}>
          <ShieldAlert size={28} aria-hidden="true" />
        </div>

        <h2 id="gate-safety-title">{t('openingHours.gate.title')}</h2>
      </div>

      <strong className={styles.gateWarning}>{t('openingHours.gate.warning')}</strong>

      <ol className={styles.gateSteps}>
        {openingHoursConfig.gate.steps.map((step, index) => (
          <li key={step}>
            <span className={styles.stepNumber} aria-hidden="true">
              {index + 1}
            </span>

            <span>{t(`openingHours.gate.steps.${step}`)}</span>
          </li>
        ))}
      </ol>

      <div className={styles.gateDivider} />

      <p>{t('openingHours.gate.description')}</p>
    </section>
  )
}
