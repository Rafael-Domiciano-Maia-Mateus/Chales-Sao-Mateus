import { Phone, MessageCircle, ChevronRight, ShieldAlert } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { emergencyContacts, safetySupport } from '../../safety.config'
import styles from '../../safety.module.css'

export function EmergencyContacts() {
  const { t } = useTranslation()

  return (
    <section className={styles.section} aria-labelledby="emergency-contacts">
      <h2 id="emergency-contacts">{t('safety.emergency.title')}</h2>

      <div className={styles.emergencyNotice}>
        <ShieldAlert size={24} aria-hidden="true" />

        <p>{t('safety.emergency.description')}</p>
      </div>

      <ul className={styles.emergencyList}>
        {emergencyContacts.map((contact) => {
          const Icon = contact.icon

          return (
            <li key={contact.id}>
              <a
                href={contact.href}
                className={styles.emergencyCard}
                data-service={contact.id}
                aria-label={t('safety.emergency.call', {
                  service: t(`safety.emergency.services.${contact.id}.title`),
                  number: contact.number,
                })}
              >
                <div className={styles.emergencyIcon}>
                  <Icon size={26} aria-hidden="true" />
                </div>

                <div className={styles.emergencyContent}>
                  <strong>{t(`safety.emergency.services.${contact.id}.title`)}</strong>

                  <span>{t(`safety.emergency.services.${contact.id}.description`)}</span>
                </div>

                <strong className={styles.emergencyNumber}>{contact.number}</strong>

                <Phone size={18} aria-hidden="true" />
              </a>
            </li>
          )
        })}
      </ul>

      <div className={styles.supportCard}>
        <h3>{t('safety.support.title')}</h3>

        <p>{t('safety.support.description')}</p>

        <a href={safetySupport.telephone} className={styles.supportLink}>
          <Phone size={22} aria-hidden="true" />

          <span>{safetySupport.phone}</span>

          <ChevronRight size={18} aria-hidden="true" />
        </a>

        <a
          href={safetySupport.whatsapp}
          className={styles.whatsappButton}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={22} aria-hidden="true" />

          {t('safety.support.whatsapp')}
        </a>
      </div>
    </section>
  )
}
