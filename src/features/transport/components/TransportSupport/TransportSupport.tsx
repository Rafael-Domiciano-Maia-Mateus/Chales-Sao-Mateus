import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { business } from '../../../../config/business.config'
import { transport } from '../../transport.config'
import styles from '../../transport.module.css'

export function TransportSupport() {
  const { t } = useTranslation()

  return (
    <section className={styles.section} aria-labelledby="transport-support-title">
      <h2 id="transport-support-title">{t('transport.support.title')}</h2>
      <div className={styles.supportGrid}>
        <article className={styles.supportCard}>
          <span className={styles.iconTile}><Phone size={22} aria-hidden="true" /></span>
          <h3>{t('transport.support.sacTitle')}</h3>
          <p>{t('transport.support.sacDescription')}</p>
          <a href={transport.sac.tel} className={styles.secondaryLink}>
            <Phone size={18} aria-hidden="true" /> {transport.sac.display}
          </a>
          <a className={styles.textLink} href={transport.sac.source}
            target="_blank" rel="noopener noreferrer">
            {t('transport.support.sacSource')} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </article>
        <article className={styles.supportCard}>
          <span className={styles.iconTile}><MessageCircle size={22} aria-hidden="true" /></span>
          <h3>{business.name}</h3>
          <p>{t('transport.support.chaletsDescription')}</p>
          <a className={styles.primaryLink} href={business.phone.whatsapp}
            target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} aria-hidden="true" /> {t('transport.support.whatsapp')}
          </a>
        </article>
      </div>
    </section>
  )
}
