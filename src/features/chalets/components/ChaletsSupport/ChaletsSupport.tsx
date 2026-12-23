import { MapPin, MessageCircle, ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { business } from '../../../../config/business.config'
import { chaletsConfig } from '../../chalets.config'
import styles from '../../chalets.module.css'

export function ChaletsSupport() {
  const { t } = useTranslation()

  return (
    <div className={styles.supportGrid}>
      <section className={styles.supportCard} aria-labelledby="chalets-location-title">
        <span className={styles.iconTile}><MapPin size={22} aria-hidden="true" /></span>
        <h2 id="chalets-location-title">{t('chalets.location.title')}</h2>
        <p>{t('chalets.location.description')}</p>
        <address>{business.address.join(' · ')}</address>
        <Link className={styles.actionLink} to={chaletsConfig.locationPath}>
          {t('chalets.location.action')}
          <ChevronRight size={18} aria-hidden="true" />
        </Link>
      </section>

      <section className={styles.supportCard} aria-labelledby="chalets-support-title">
        <span className={styles.iconTile}><MessageCircle size={22} aria-hidden="true" /></span>
        <h2 id="chalets-support-title">{t('chalets.support.title')}</h2>
        <p>{t('chalets.support.description')}</p>
        <a className={styles.whatsappButton} href={business.phone.whatsapp}
          target="_blank" rel="noopener noreferrer">
          <MessageCircle size={19} aria-hidden="true" />
          {t('chalets.support.action')}
        </a>
      </section>
    </div>
  )
}
