import { useTranslation } from 'react-i18next'
import { quietGuidelines } from '../../quiet-hours.config'
import styles from '../../quiet-hours.module.css'

export function QuietGuidelines() {
  const { t } = useTranslation()

  return (
    <section className={styles.section} aria-labelledby="quiet-guidelines-title">
      <h2 id="quiet-guidelines-title">{t('quietHours.guidelines.title')}</h2>

      <ul className={styles.guidelineList}>
        {quietGuidelines.map((guideline) => {
          const Icon = guideline.icon

          return (
            <li key={guideline.id} className={styles.guidelineCard}>
              <div className={styles.guidelineIcon}>
                <Icon size={24} aria-hidden="true" />
              </div>

              <div className={styles.guidelineContent}>
                <h3>{t(guideline.titleKey)}</h3>

                <p>{t(guideline.descriptionKey)}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
