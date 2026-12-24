import { ArrowUpRight, Bus, Info, Smartphone } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { transport } from '../../transport.config'
import styles from '../../transport.module.css'

export function TransportBus() {
  const { t, i18n } = useTranslation()
  const { operator } = transport
  const locale = i18n.resolvedLanguage?.startsWith('en') ? 'en-US' : 'pt-BR'
  const fare = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: operator.fare.currency,
    currencyDisplay: 'symbol',
  }).format(operator.fare.value)

  return (
    <section className={styles.section} aria-labelledby="transport-bus-title">
      <h2 id="transport-bus-title">{t('transport.bus.title')}</h2>
      <article className={styles.operatorCard}>
        <div className={styles.operatorHeader}>
          <span className={styles.iconTile}><Bus size={25} aria-hidden="true" /></span>
          <div>
            <h3>{operator.name}</h3>
            <p>{t('transport.bus.description')}</p>
          </div>
        </div>
        <div className={styles.fare}>
          <div>
            <p className={styles.label}>{t('transport.bus.fareLabel')}</p>
            <strong className={styles.price}>{fare}</strong>
          </div>
          <p>{t('transport.bus.fareNote', { year: operator.fare.referenceYear })}</p>
        </div>
        <a className={styles.primaryLink}
          href={operator.website} target="_blank" rel="noopener noreferrer">
          {t('transport.bus.website')}
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
        <p className={styles.note}>{t('transport.bus.menuHint')}</p>
      </article>

      <article className={styles.infoCard}>
        <span className={styles.iconTile}><Smartphone size={23} aria-hidden="true" /></span>
        <div>
          <h3>{t('transport.app.title')}</h3>
          <p>{t('transport.app.description')}</p>
          <a href={operator.officialContact} className={styles.textLink}
            target="_blank" rel="noopener noreferrer">
            {t('transport.app.action')} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </article>

      <aside className={styles.notice} aria-label={t('transport.notice.title')}>
        <Info size={22} aria-hidden="true" />
        <div>
          <h3>{t('transport.notice.title')}</h3>
          <p>{t('transport.notice.description')}</p>
        </div>
      </aside>
    </section>
  )
}
