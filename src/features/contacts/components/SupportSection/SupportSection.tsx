import { Headset, MessageCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { business } from '../../../../config/business.config'
import styles from '../../contacts.module.css'

export function SupportSection() {
  const { t } = useTranslation()

  return (
    <section className={styles.supportCard} aria-labelledby="support-title">
      <Headset size={28} className={styles.supportIcon} aria-hidden="true" />

      <h2 id="support-title">{t('contacts.support.title')}</h2>

      <p>{t('contacts.support.description')}</p>

      <a
        href={business.phone.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.supportButton}
      >
        <MessageCircle size={20} aria-hidden="true" />

        {t('contacts.support.action')}
      </a>
    </section>
  )
}
