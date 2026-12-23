import { Wifi, Lock } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { wifiNetworks } from '../../wifi.config'
import styles from '../../wifi.module.css'

export function NetworkList() {
  const { t } = useTranslation()

  return (
    <section className={styles.section}>
      <h2>{t('wifi.networks.title')}</h2>

      <ul className={styles.networkList}>
        {wifiNetworks.map((network) => (
          <li key={network.id} className={styles.networkItem}>
            <Wifi className={styles.networkIcon} size={24} aria-hidden="true" />

            <div className={styles.networkInfo}>
              <strong>{network.ssid}</strong>
              <span>{t('wifi.networks.subtitle')}</span>
            </div>

            <Lock size={18} aria-hidden="true" />
          </li>
        ))}
      </ul>
    </section>
  )
}
