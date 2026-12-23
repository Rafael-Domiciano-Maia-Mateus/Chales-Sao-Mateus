import { KeyRound } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import styles from '../../check-in.module.css'

export function CheckInHeader() {
  const { t } = useTranslation()

  return (
    <header className={styles.header}>
      <div className={styles.headerIcon}>
        <KeyRound size={36} aria-hidden="true" />
      </div>

      <h1>{t('checkIn.title')}</h1>

      <p>{t('checkIn.description')}</p>
    </header>
  )
}
