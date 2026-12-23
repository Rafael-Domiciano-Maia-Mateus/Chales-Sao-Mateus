import { useTranslation } from 'react-i18next'
import styles from '../../wifi.module.css'

const steps = ['step1', 'step2', 'step3'] as const

export function ConnectionInstructions() {
  const { t } = useTranslation()

  return (
    <section className={styles.section}>
      <h2>{t('wifi.instructions.title')}</h2>

      <ol className={styles.instructions}>
        {steps.map((step, index) => (
          <li key={step}>
            <span className={styles.stepNumber} aria-hidden="true">
              {index + 1}
            </span>

            <p>{t(`wifi.instructions.${step}`)}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
