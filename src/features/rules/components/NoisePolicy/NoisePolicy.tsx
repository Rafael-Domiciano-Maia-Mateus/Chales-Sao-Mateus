import { VolumeX, Ban, Scale, ExternalLink, ChevronDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { noiseLegislation, noiseAreas, legislationArticles } from '../../rules.config'
import styles from '../../rules.module.css'

export function NoisePolicy() {
  const { t } = useTranslation()

  return (
    <section className={styles.noiseCard} aria-labelledby="noise-policy-title">
      <div className={styles.noiseHeader}>
        <div className={styles.noiseIcon}>
          <VolumeX size={40} aria-hidden="true" />
        </div>

        <h2 id="noise-policy-title">{t('rules.noise.title')}</h2>

        <strong>{t('rules.noise.noExceptions')}</strong>
      </div>

      <div className={styles.noiseDivider} />

      <p>{t('rules.noise.description')}</p>

      <ul className={styles.noiseAreas}>
        {noiseAreas.map((area) => (
          <li key={area}>
            <Ban size={18} aria-hidden="true" />

            <span>{t(`rules.noise.areas.${area}`)}</span>
          </li>
        ))}
      </ul>

      <p className={styles.noiseReminder}>{t('rules.noise.reminder')}</p>

      <div className={styles.legislationCard}>
        <div className={styles.legislationHeader}>
          <Scale size={28} aria-hidden="true" />

          <div>
            <h3>
              {t('rules.noise.law.title', {
                number: noiseLegislation.number,
              })}
            </h3>

            <span>{t('rules.noise.law.subtitle')}</span>
          </div>
        </div>

        <p>{t('rules.noise.law.description')}</p>

        <p className={styles.penaltyNotice}>{t('rules.noise.law.penalties')}</p>

        <details className={styles.lawDetails}>
          <summary>
            {t('rules.noise.law.details')}

            <ChevronDown size={18} aria-hidden="true" />
          </summary>

          <div className={styles.articleList}>
            {legislationArticles.map((article) => (
              <p key={article}>{t(`rules.noise.law.${article}`)}</p>
            ))}
          </div>
        </details>

        <a
          href={noiseLegislation.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.lawLink}
        >
          {t('rules.noise.law.action')}

          <ExternalLink size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
