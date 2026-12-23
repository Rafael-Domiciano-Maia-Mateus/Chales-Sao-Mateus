import { lazy, Suspense } from 'react'
import { useTranslation } from 'react-i18next'
import { LocationHeader } from '../../features/location/components/LocationHeader/LocationHeader'
import { AddressCard } from '../../features/location/components/AddressCard/AddressCard'
import { NavigationApps } from '../../features/location/components/NavigationApps/NavigationApps'
import styles from '../../features/location/location.module.css'

const InteractiveMap = lazy(
  () => import('../../features/location/components/InteractiveMap/InteractiveMap'),
)

export function Location() {
  const { t } = useTranslation()

  return (
    <div className={styles.page}>
      <LocationHeader />

      <Suspense
        fallback={
          <div className={styles.mapSkeleton} role="status">
            {t('location.map.loading')}
          </div>
        }
      >
        <InteractiveMap />
      </Suspense>

      <AddressCard />
      <NavigationApps />
    </div>
  )
}
