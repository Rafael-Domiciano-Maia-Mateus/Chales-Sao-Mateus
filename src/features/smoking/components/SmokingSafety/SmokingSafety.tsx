import { useTranslation } from 'react-i18next'
import { smokingGuidelines } from '../../smoking.config'
import styles from '../../smoking.module.css'

export function SmokingSafety() {
  const { t } = useTranslation()

  return (
    <section className={styles.section} aria-labelledby="smoking-safety-title">
      <h2 id="smoking-safety-title">{t('smoking.safety.title')}</h2>

      <ul className={styles.guidelineList}>
        {smokingGuidelines.map((item) => {
          const Icon = item.icon

          return (
            <li key={item.id} className={styles.guidelineCard}>
              <div className={styles.guidelineIcon}>
                <Icon size={24} aria-hidden="true" />
              </div>

              <div className={styles.guidelineContent}>
                <h3>{t(item.titleKey)}</h3>

                {item.descriptionKey && <p>{t(item.descriptionKey)}</p>}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
