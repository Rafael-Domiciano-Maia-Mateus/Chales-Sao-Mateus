import { Home, Users } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { chaletsConfig } from '../../chalets.config'
import styles from '../../chalets.module.css'

export function ChaletsAccommodation() {
  const { t } = useTranslation()

  return (
    <section className={styles.section} aria-labelledby="chalets-accommodation-title">
      <h2 id="chalets-accommodation-title">{t('chalets.accommodations.title')}</h2>
      <div className={styles.accommodationGrid}>
        {chaletsConfig.accommodations.map((item) => (
          <article className={styles.accommodationCard} key={item.id}>
            <Home className={styles.accommodationIcon} size={25} aria-hidden="true" />
            <strong className={styles.accommodationCount}>{item.count}</strong>
            <h3>{t('chalets.accommodations.unitLabel')}</h3>
            <p className={styles.capacity}>
              <Users size={18} aria-hidden="true" />
              {t('chalets.accommodations.capacity', { capacity: item.capacity })}
            </p>
          </article>
        ))}
      </div>
      <p className={styles.sectionNote}>{t('chalets.accommodations.description')}</p>
    </section>
  )
}
