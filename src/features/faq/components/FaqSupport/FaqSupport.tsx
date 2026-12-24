import { MessageCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { business } from '../../../../config/business.config'
import styles from '../../faq.module.css'

export function FaqSupport() {
  const { t } = useTranslation()

  return (
    <section className={styles.support} aria-labelledby="faq-support-title">
      <span className={styles.supportIcon}>
        <MessageCircle size={25} aria-hidden="true" />
      </span>
      <div className={styles.supportText}>
        <h2 id="faq-support-title">{t('faq.support.title')}</h2>
        <p>{t('faq.support.description')}</p>
      </div>
      <a
        className={styles.whatsapp}
        href={business.phone.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={19} aria-hidden="true" />
        {t('faq.support.action')}
      </a>
    </section>
  )
}
