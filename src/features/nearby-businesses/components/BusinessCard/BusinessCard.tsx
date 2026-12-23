import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Pizza,
  Sandwich,
  Utensils,
  ShoppingCart,
  Pill,
  Phone,
  MapPin,
  Clock,
  Instagram,
  Globe,
  MessageCircle,
  Navigation,
  ExternalLink,
  Truck,
  Store,
} from 'lucide-react'
import type { NearbyBusiness } from '../../nearbyBusinesses.config'
import { formatPhone, formatTime } from '../../nearbyBusinesses.utils'
import styles from '../../nearbyBusinesses.module.css'

interface BusinessCardProps {
  business: NearbyBusiness
  onNavigate: (business: NearbyBusiness) => void
}

const categoryIcons = {
  pizza: Pizza,
  snacks: Sandwich,
  restaurant: Utensils,
  supermarket: ShoppingCart,
  pharmacy: Pill,
}

export function BusinessCard({ business, onNavigate }: BusinessCardProps) {
  const { t, i18n } = useTranslation()
  const [imageError, setImageError] = useState(false)

  const CategoryIcon = categoryIcons[business.category]
  const hasImage = business.image && !imageError
  const language = i18n.resolvedLanguage ?? i18n.language

  return (
    <article className={styles.businessCard} aria-labelledby={`${business.id}-title`}>
      <div className={styles.banner} data-category={business.category}>
        {hasImage ? (
          <img
            src={`${import.meta.env.BASE_URL}images/businesses/${business.image}`}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
          />
        ) : (
          <CategoryIcon size={52} strokeWidth={1.3} aria-hidden="true" />
        )}
      </div>

      <div className={styles.cardContent}>
        <span className={styles.category}>
          {t(`nearbyBusinesses.categories.${business.category}`)}
        </span>

        <h2 id={`${business.id}-title`}>{business.name}</h2>

        {business.descriptionKey && (
          <p className={styles.cardDescription}>
            {t(`nearbyBusinesses.descriptions.${business.descriptionKey}`)}
          </p>
        )}

        {!!business.services?.length && (
          <div className={styles.services}>
            {business.services.map((service) => {
              const ServiceIcon = service === 'delivery' ? Truck : Store

              return (
                <span key={service} className={styles.serviceBadge}>
                  <ServiceIcon size={14} aria-hidden="true" />
                  {t(`nearbyBusinesses.services.${service}`)}
                </span>
              )
            })}
          </div>
        )}

        <div className={styles.businessDetails}>
          <div className={styles.detailRow}>
            <MapPin size={18} aria-hidden="true" />

            <div>
              <span>{business.address}</span>
              <small>Ubatuba — SP, Brasil</small>

              {business.navigationAddress && <small>{t('nearbyBusinesses.addressNotice')}</small>}
            </div>
          </div>

          {business.phone && (
            <div className={styles.detailRow}>
              <Phone size={18} aria-hidden="true" />

              <span>{formatPhone(business.phone)}</span>
            </div>
          )}

          {!!business.hours?.length && (
            <div className={styles.detailRow}>
              <Clock size={18} aria-hidden="true" />

              <div className={styles.hours}>
                {business.hours.map((hour) => (
                  <div key={hour.days}>
                    <span>{t(`nearbyBusinesses.days.${hour.days}`)}</span>

                    <strong>
                      {formatTime(hour.from, language)}
                      {' — '}
                      {formatTime(hour.to, language)}
                    </strong>
                  </div>
                ))}
              </div>
            </div>
          )}

          {business.hoursNote && (
            <div className={styles.detailRow}>
              <Clock size={18} aria-hidden="true" />

              <span>{t(`nearbyBusinesses.hoursNotes.${business.hoursNote}`)}</span>
            </div>
          )}
        </div>

        <div className={styles.actions}>
          {business.onlineOrder && (
            <a
              className={styles.primaryAction}
              href={business.onlineOrder}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={17} aria-hidden="true" />
              {t('nearbyBusinesses.actions.onlineOrder')}
            </a>
          )}

          {business.phone && (
            <a className={styles.actionButton} href={`tel:+${business.phone}`}>
              <Phone size={17} aria-hidden="true" />
              {t('nearbyBusinesses.actions.call')}
            </a>
          )}

          {business.whatsapp && business.phone && (
            <a
              className={`${styles.actionButton} ${styles.whatsapp}`}
              href={`https://wa.me/${business.phone}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} aria-hidden="true" />
              WhatsApp
            </a>
          )}

          {business.instagram && (
            <a
              className={styles.actionButton}
              href={`https://www.instagram.com/${business.instagram}/`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={17} aria-hidden="true" />
              Instagram
            </a>
          )}

          {business.website && (
            <a
              className={styles.actionButton}
              href={business.website}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Globe size={17} aria-hidden="true" />
              {t('nearbyBusinesses.actions.website')}
            </a>
          )}

          <button
            type="button"
            className={styles.primaryAction}
            onClick={() => onNavigate(business)}
          >
            <Navigation size={17} aria-hidden="true" />
            {t('nearbyBusinesses.actions.directions')}
          </button>
        </div>
      </div>
    </article>
  )
}
