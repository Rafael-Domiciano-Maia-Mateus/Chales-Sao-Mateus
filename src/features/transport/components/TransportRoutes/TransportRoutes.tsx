import { ArrowUpRight, MapPin, ChevronDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { transport } from '../../transport.config'
import styles from '../../transport.module.css'

export function TransportRoutes() {
  const { t } = useTranslation()

  return (
    <section className={styles.section} aria-labelledby="transport-routes-title">
      <div className={styles.sectionIntro}>
        <h2 id="transport-routes-title">{t('transport.routes.title')}</h2>
        <p>{t('transport.routes.description')}</p>
      </div>
      <details className={styles.routeDetails}>
        <summary>
          <span className={styles.iconTile}>
            <MapPin size={22} aria-hidden="true" />
          </span>
          <span className={styles.scheduleText}>
            <strong>{t('transport.routes.listTitle')}</strong>
            <span>{t('transport.routes.reference')}</span>
          </span>
          <ChevronDown className={styles.chevron} size={21} aria-hidden="true" />
        </summary>
        <ul className={styles.routeList}>
          {transport.nearbyRoutes.map(({ number, name }) => (
            <li key={number}>
              <span className={styles.lineNumber}>{number}</span>
              <span>{name}</span>
            </li>
          ))}
        </ul>
        <div className={styles.routeFooter}>
          <p>{t('transport.routes.disclaimer')}</p>
          <a
            className={styles.textLink}
            href={transport.routeSource}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('transport.routes.source')} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </details>
    </section>
  )
}
