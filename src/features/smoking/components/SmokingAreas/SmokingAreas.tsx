import { CigaretteOff, CheckCircle, Ban } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { prohibitedAreas } from '../../smoking.config'
import styles from '../../smoking.module.css'

export function SmokingAreas() {
  const { t } = useTranslation()

  return (
    <div className={styles.areas}>
      <section className={styles.prohibitedCard} aria-labelledby="smoking-prohibited-title">
        <div className={styles.cardHeader}>
          <CigaretteOff size={28} aria-hidden="true" />

          <h2 id="smoking-prohibited-title">{t('smoking.areas.prohibited.title')}</h2>
        </div>

        <ul className={styles.areaList}>
          {prohibitedAreas.map((area) => {
            const Icon = area.icon

            return (
              <li key={area.id}>
                <Icon size={24} aria-hidden="true" />

                <span>{t(area.titleKey)}</span>

                <Ban size={20} aria-hidden="true" />
              </li>
            )
          })}
        </ul>
      </section>

      <section className={styles.permittedCard} aria-labelledby="smoking-permitted-title">
        <div className={styles.cardHeader}>
          <CheckCircle size={28} aria-hidden="true" />

          <h2 id="smoking-permitted-title">{t('smoking.areas.permitted.title')}</h2>
        </div>

        <strong>{t('smoking.areas.permitted.location')}</strong>

        <p>{t('smoking.areas.permitted.description')}</p>
      </section>
    </div>
  )
}
