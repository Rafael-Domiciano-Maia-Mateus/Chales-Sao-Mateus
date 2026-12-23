import { Sunrise, MessageCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { checkOutConfig, formatCheckOutTime } from '../../check-out.config'
import styles from '../../check-out.module.css'

export function EarlyDeparture() {
  const { t, i18n } = useTranslation()

  const language = i18n.resolvedLanguage || 'pt-BR'

  const earlyTime = formatCheckOutTime(checkOutConfig.earlyDepartureBefore, language)

  const whatsappUrl = new URL(checkOutConfig.contactUrl)

  whatsappUrl.searchParams.set(
    'text',
    t('checkOut.earlyDeparture.message', {
      earlyTime,
    }),
  )

  return (
    <section className={styles.earlyDepartureCard} aria-labelledby="early-departure-title">
      <div className={styles.earlyDepartureHeader}>
        <div className={styles.sectionIcon}>
          <Sunrise size={24} aria-hidden="true" />
        </div>

        <h2 id="early-departure-title">
          {t('checkOut.earlyDeparture.title', {
            earlyTime,
          })}
        </h2>
      </div>

      <p>{t('checkOut.earlyDeparture.description')}</p>

      <a
        href={whatsappUrl.toString()}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.contactButton}
      >
        <MessageCircle size={20} aria-hidden="true" />

        {t('checkOut.earlyDeparture.action')}
      </a>
    </section>
  )
}
