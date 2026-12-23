import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { X, MapPin, Navigation, ChevronRight } from 'lucide-react'
import type { NavigationDestination } from '../../nearbyBusinesses.utils'
import { getNavigationLinks } from '../../nearbyBusinesses.utils'
import styles from '../../nearbyBusinesses.module.css'

interface NavigationDialogProps {
  business: NavigationDestination | null
  onDismiss: () => void
}

export function NavigationDialog({ business, onDismiss }: NavigationDialogProps) {
  const { t } = useTranslation()
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    if (business && !dialog.open) {
      dialog.showModal()
    }

    if (!business && dialog.open) {
      dialog.close()
    }
  }, [business])

  const links = business ? getNavigationLinks(business) : null

  return (
    <dialog
      ref={dialogRef}
      className={styles.navigationDialog}
      aria-labelledby="navigation-dialog-title"
      onClose={onDismiss}
    >
      {business && links && (
        <>
          <header className={styles.dialogHeader}>
            <div>
              <h2 id="navigation-dialog-title">{t('nearbyBusinesses.navigation.title')}</h2>

              <p>{business.name}</p>
            </div>

            <button
              type="button"
              className={styles.closeButton}
              aria-label={t('nearbyBusinesses.navigation.close')}
              onClick={() => dialogRef.current?.close()}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </header>

          <p className={styles.dialogDescription}>{t('nearbyBusinesses.navigation.description')}</p>

          <div className={styles.navigationOptions}>
            <a
              href={links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.navigationOption}
            >
              <MapPin size={22} aria-hidden="true" />
              <span>Google Maps</span>
              <ChevronRight size={18} aria-hidden="true" />
            </a>

            <a
              href={links.appleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.navigationOption}
            >
              <Navigation size={22} aria-hidden="true" />
              <span>Apple Maps</span>
              <ChevronRight size={18} aria-hidden="true" />
            </a>

            <a
              href={links.waze}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.navigationOption}
            >
              <Navigation size={22} aria-hidden="true" />
              <span>Waze</span>
              <ChevronRight size={18} aria-hidden="true" />
            </a>
          </div>

          {business.navigationAddress && (
            <p className={styles.dialogNotice}>{t('nearbyBusinesses.addressNotice')}</p>
          )}
        </>
      )}
    </dialog>
  )
}
