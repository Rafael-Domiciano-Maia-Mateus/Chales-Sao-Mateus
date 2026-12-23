import { Wifi } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import styles from '../../wifi.module.css'

export function WifiHeader() {
  const { t } = useTranslation()

  return (
    <header className={styles.header}>
      <div className={styles.headerIcon}>
        <Wifi size={36} aria-hidden="true" />
      </div>

      <h1>{t('wifi.title')}</h1>
      <p>{t('wifi.description')}</p>
    </header>
  )
}
