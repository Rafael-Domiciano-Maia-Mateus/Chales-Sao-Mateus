import { MapPin } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { business } from '../../../../config/business.config'
import { chaletsConfig } from '../../chalets.config'
import { ChaletsPhoto } from '../ChaletsPhoto/ChaletsPhoto'
import styles from '../../chalets.module.css'

export function ChaletsHero() {
  const { t } = useTranslation()

  return (
    <header className={styles.hero}>
      <ChaletsPhoto photo={chaletsConfig.hero} className={styles.heroPhoto} eager />
      <div className={styles.heroContent}>
        <p className={styles.heroLocation}>
          <MapPin size={17} aria-hidden="true" />
          {t('chalets.hero.location')}
        </p>
        <h1>{business.name}</h1>
        <p>{t('chalets.hero.description')}</p>
      </div>
    </header>
  )
}
