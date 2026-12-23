import { ShieldCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import styles from '../../safety.module.css'

export function SafetyHeader() {
  const { t } = useTranslation()

  return (
    <header className={styles.header}>
      <div className={styles.headerIcon}>
        <ShieldCheck size={36} aria-hidden="true" />
      </div>

      <h1>{t('safety.title')}</h1>

      <p>{t('safety.description')}</p>
    </header>
  )
}
