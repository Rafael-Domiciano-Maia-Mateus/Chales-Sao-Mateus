import { MapPin, Navigation, Car, ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { navigationApps } from '../../location.config'
import styles from '../../location.module.css'

const navigationIcons = {
  google: MapPin,
  apple: Navigation,
  waze: Car,
} as const

export function NavigationApps() {
  const { t } = useTranslation()

  return (
    <section className={styles.navigationSection}>
      <h2>{t('location.navigation.title')}</h2>

      <p>{t('location.navigation.description')}</p>

      <div className={styles.navigationList}>
        {navigationApps.map((app) => {
          const Icon = navigationIcons[app.id]

          return (
            <a
              key={app.id}
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.navigationCard}
            >
              <div className={styles.sectionIcon}>
                <Icon size={24} aria-hidden="true" />
              </div>

              <div className={styles.navigationContent}>
                <strong>{app.name}</strong>

                <span>{t('location.navigation.open')}</span>
              </div>

              <ChevronRight size={20} className={styles.chevron} aria-hidden="true" />
            </a>
          )
        })}
      </div>
    </section>
  )
}
