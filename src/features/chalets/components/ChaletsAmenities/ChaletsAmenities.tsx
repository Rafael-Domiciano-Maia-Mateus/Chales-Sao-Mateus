import { useTranslation } from 'react-i18next'
import { chaletsAmenities, chaletsConfig } from '../../chalets.config'
import styles from '../../chalets.module.css'

export function ChaletsAmenities() {
  const { t, i18n } = useTranslation()
  const { start, end } = chaletsConfig.poolHours
  const locale = i18n.resolvedLanguage?.startsWith('en') ? 'en-US' : 'pt-BR'
  const formatter = new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: locale === 'en-US',
    timeZone: 'UTC',
  })
  const formatTime = (time: string) =>
    formatter.format(new Date(`2000-01-01T${time}:00Z`))

  return (
    <section className={styles.section} aria-labelledby="chalets-amenities-title">
      <h2 id="chalets-amenities-title">{t('chalets.amenities.title')}</h2>
      <ul className={styles.amenitiesGrid}>
        {chaletsAmenities.map(({ id, icon: Icon }) => (
          <li className={styles.amenityCard} key={id}>
            <span className={styles.iconTile}>
              <Icon size={22} aria-hidden="true" />
            </span>
            <div>
              <h3>{t(`chalets.amenities.items.${id}.title`)}</h3>
              <p>{t(`chalets.amenities.items.${id}.description`, {
                start: formatTime(start),
                end: formatTime(end),
              })}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
