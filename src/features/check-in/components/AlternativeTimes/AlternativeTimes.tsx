import { Info } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { alternativeTimes, checkInConfig, formatCheckInTime } from '../../check-in.config'
import styles from '../../check-in.module.css'

export function AlternativeTimes() {
  const { t, i18n } = useTranslation()

  const language = i18n.resolvedLanguage || 'pt-BR'

  const start = formatCheckInTime(checkInConfig.start, language)

  const end = formatCheckInTime(checkInConfig.end, language)

  return (
    <section className={styles.section} aria-labelledby="alternative-times-title">
      <h2 id="alternative-times-title">{t('checkIn.alternatives.title')}</h2>

      <div className={styles.alternativeList}>
        {alternativeTimes.map((item) => {
          const Icon = item.icon

          return (
            <article key={item.id} className={styles.alternativeCard}>
              <div className={styles.alternativeHeader}>
                <div className={styles.alternativeIcon}>
                  <Icon size={24} aria-hidden="true" />
                </div>

                <h3>{t(item.titleKey, { start, end })}</h3>
              </div>

              <p>{t(item.descriptionKey)}</p>
            </article>
          )
        })}
      </div>

      <div className={styles.notice}>
        <Info size={20} aria-hidden="true" />

        <p>{t('checkIn.alternatives.notice')}</p>
      </div>
    </section>
  )
}
