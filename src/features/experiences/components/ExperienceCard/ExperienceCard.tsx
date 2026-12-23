import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Ship,
  Fish,
  MapPin,
  Clock,
  CalendarDays,
  Ticket,
  Phone,
  MessageCircle,
  Instagram,
  Globe,
  Mail,
  User,
  Navigation,
  ChevronDown,
  Info,
} from 'lucide-react'
import type { Experience } from '../../experiences.config'
import {
  formatPhone,
  formatTime,
  type NavigationDestination,
} from '../../../nearby-businesses/nearbyBusinesses.utils'
import baseStyles from '../../../nearby-businesses/nearbyBusinesses.module.css'
import styles from '../../experiences.module.css'

interface ExperienceCardProps {
  experience: Experience
  onNavigate: (destination: NavigationDestination) => void
}

const categoryIcons = {
  attractions: Fish,
  boatTours: Ship,
  fishing: Fish,
}

export function ExperienceCard({ experience, onNavigate }: ExperienceCardProps) {
  const { t, i18n } = useTranslation()

  const [imageError, setImageError] = useState(false)

  const category = experience.categories[0] ?? 'attractions'
  const CategoryIcon = categoryIcons[category]

  const language = i18n.resolvedLanguage ?? i18n.language
  const locale = language.startsWith('en') ? 'en-US' : 'pt-BR'

  const primaryWhatsApp = experience.contacts?.find((contact) => contact.whatsapp)

  const upcomingSpecialHours =
    experience.specialHours?.filter(
      ({ date }) => Date.now() <= Date.parse(`${date}T23:59:59-03:00`),
    ) ?? []

  const currencyFormatter = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'BRL',
  })

  function formatDate(date: string) {
    return new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(`${date}T12:00:00Z`))
  }

  return (
    <article className={styles.experienceCard} aria-labelledby={`${experience.id}-title`}>
      <div className={styles.banner} data-category={category}>
        {experience.image && !imageError ? (
          <img
            src={`${import.meta.env.BASE_URL}images/experiences/${experience.image}`}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
          />
        ) : (
          <CategoryIcon size={56} strokeWidth={1.2} aria-hidden="true" />
        )}
      </div>

      <div className={styles.cardContent}>
        <div className={styles.categories}>
          {experience.categories.map((item) => (
            <span key={item} className={styles.category}>
              {t(`experiences.categories.${item}`)}
            </span>
          ))}
        </div>

        <h2 id={`${experience.id}-title`}>{experience.name}</h2>

        <p className={styles.description}>
          {t(`experiences.descriptions.${experience.descriptionKey}`)}
        </p>

        {!!experience.highlights?.length && (
          <ul className={styles.highlights}>
            {experience.highlights.map((highlight) => (
              <li key={highlight}>{t(`experiences.highlights.${highlight}`)}</li>
            ))}
          </ul>
        )}

        <div className={styles.details}>
          {experience.operator && (
            <div className={baseStyles.detailRow}>
              <User size={18} aria-hidden="true" />
              <span>
                {t('experiences.operator')}: {experience.operator}
              </span>
            </div>
          )}

          {experience.address && (
            <div className={baseStyles.detailRow}>
              <MapPin size={18} aria-hidden="true" />
              <div>
                <span>{experience.address}</span>
                <small>{t('experiences.city')}</small>
              </div>
            </div>
          )}

          {experience.hours && (
            <div className={baseStyles.detailRow}>
              <Clock size={18} aria-hidden="true" />

              <div>
                <span>{t('experiences.daily')}</span>
                <small>
                  {formatTime(experience.hours.from, language)}
                  {' — '}
                  {formatTime(experience.hours.to, language)}
                </small>
              </div>
            </div>
          )}
        </div>

        {!!upcomingSpecialHours.length && (
          <details className={styles.expandable}>
            <summary>
              <CalendarDays size={18} aria-hidden="true" />
              {t('experiences.specialHours.title')}
              <ChevronDown size={16} aria-hidden="true" />
            </summary>

            <div className={styles.expandableContent}>
              {upcomingSpecialHours.map((item) => (
                <div key={item.date} className={styles.informationRow}>
                  <span>{formatDate(item.date)}</span>

                  <strong>
                    {item.closed
                      ? t('experiences.specialHours.closed')
                      : item.from && item.to
                        ? `${formatTime(item.from, language)} — ${formatTime(item.to, language)}`
                        : t('experiences.onRequest')}
                  </strong>
                </div>
              ))}
            </div>
          </details>
        )}

        {experience.pricing && (
          <details className={styles.expandable}>
            <summary>
              <Ticket size={18} aria-hidden="true" />
              {t('experiences.pricing.title')}
              <ChevronDown size={16} aria-hidden="true" />
            </summary>

            <div className={styles.expandableContent}>
              {experience.pricing.tickets.map((ticket) => (
                <div key={ticket.label} className={styles.informationRow}>
                  <span>{t(`experiences.pricing.labels.${ticket.label}`)}</span>

                  <strong>{currencyFormatter.format(ticket.value)}</strong>
                </div>
              ))}

              {experience.pricing.freeAdmissionKey && (
                <p className={styles.pricingNote}>
                  {t(`experiences.pricing.freeAdmission.${experience.pricing.freeAdmissionKey}`)}
                </p>
              )}

              <p className={styles.pricingNote}>
                {t('experiences.pricing.updatedAt', {
                  date: formatDate(experience.pricing.updatedAt),
                })}
              </p>

              <p className={styles.pricingNote}>{t('experiences.pricing.notice')}</p>
            </div>
          </details>
        )}

        {!experience.ticketsUrl && primaryWhatsApp && (
          <div className={styles.bookingNotice}>
            <Info size={18} aria-hidden="true" />
            <span>{t('experiences.bookingNotice')}</span>
          </div>
        )}

        <div className={baseStyles.actions}>
          {experience.ticketsUrl && (
            <a
              className={baseStyles.primaryAction}
              href={experience.ticketsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Ticket size={18} aria-hidden="true" />
              {t('experiences.actions.tickets')}
            </a>
          )}

          {primaryWhatsApp && (
            <a
              className={`${baseStyles.primaryAction} ${styles.whatsappAction}`}
              href={`https://wa.me/${primaryWhatsApp.phone}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" />
              {t('experiences.actions.book')}
            </a>
          )}

          {experience.contacts?.map((contact) => (
            <a
              key={contact.phone}
              className={baseStyles.actionButton}
              href={contact.whatsapp ? `https://wa.me/${contact.phone}` : `tel:+${contact.phone}`}
              target={contact.whatsapp ? '_blank' : undefined}
              rel={contact.whatsapp ? 'noopener noreferrer' : undefined}
            >
              {contact.whatsapp ? (
                <MessageCircle size={16} aria-hidden="true" />
              ) : (
                <Phone size={16} aria-hidden="true" />
              )}

              {formatPhone(contact.phone)}
            </a>
          ))}

          {experience.instagram?.map((username) => (
            <a
              key={username}
              className={baseStyles.actionButton}
              href={`https://www.instagram.com/${username}/`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram @${username}`}
            >
              <Instagram size={17} aria-hidden="true" />
              <span className={styles.socialUsername}>@{username}</span>
            </a>
          ))}

          {experience.website && (
            <a
              className={baseStyles.actionButton}
              href={experience.website}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Globe size={17} aria-hidden="true" />
              {t('experiences.actions.website')}
            </a>
          )}

          {experience.email && (
            <a className={baseStyles.actionButton} href={`mailto:${experience.email}`}>
              <Mail size={17} aria-hidden="true" />
              {t('experiences.actions.email')}
            </a>
          )}

          {experience.contactUrl && (
            <a
              className={baseStyles.actionButton}
              href={experience.contactUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} aria-hidden="true" />
              {t('experiences.actions.contact')}
            </a>
          )}

          {experience.extraActivityUrl && (
            <a
              className={`${baseStyles.actionButton} ${styles.fullWidth}`}
              href={experience.extraActivityUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <CalendarDays size={17} aria-hidden="true" />
              {t('experiences.actions.extraActivity')}
            </a>
          )}

          {experience.address && (
            <button
              type="button"
              className={baseStyles.primaryAction}
              onClick={() =>
                onNavigate({
                  name: experience.name,
                  address: experience.address!,
                })
              }
            >
              <Navigation size={17} aria-hidden="true" />
              {t('experiences.actions.directions')}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
