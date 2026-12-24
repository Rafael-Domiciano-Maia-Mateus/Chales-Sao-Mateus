import { Bus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { TransportBus } from '../../features/transport/components/TransportBus/TransportBus'
import { TransportSchedules } from '../../features/transport/components/TransportSchedules/TransportSchedules'
import { TransportRoutes } from '../../features/transport/components/TransportRoutes/TransportRoutes'
import { TransportSupport } from '../../features/transport/components/TransportSupport/TransportSupport'
import styles from '../../features/transport/transport.module.css'

export function Transportation() {
  const { t } = useTranslation()

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <Bus className={styles.heroIcon} size={34} aria-hidden="true" />
        <div>
          <h1>{t('transport.title')}</h1>
          <p>{t('transport.description')}</p>
        </div>
      </header>
      <TransportBus />
      <TransportSchedules />
      <TransportRoutes />
      <TransportSupport />
    </div>
  )
}

export default Transportation
