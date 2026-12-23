import { MessageCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { checkInConfig } from '../../check-in.config'
import styles from '../../check-in.module.css'

export function CheckInSupport() {
  const { t } = useTranslation()

  const whatsappUrl = new URL(checkInConfig.contactUrl)

  whatsappUrl.searchParams.set('text', t('checkIn.support.message'))

  return (
    <section className={styles.supportSection}>
      <a
        href={whatsappUrl.toString()}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.supportButton}
      >
        <MessageCircle size={20} aria-hidden="true" />

        {t('checkIn.support.action')}
      </a>
    </section>
  )
}
