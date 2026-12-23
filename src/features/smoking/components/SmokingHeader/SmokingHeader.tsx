import { CigaretteOff } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import styles from '../../smoking.module.css'

export function SmokingHeader() {
  const { t } = useTranslation()

  return (
    <header className={styles.header}>
      <div className={styles.headerIcon}>
        <CigaretteOff size={36} aria-hidden="true" />
      </div>

      <h1>{t('smoking.title')}</h1>

      <p>{t('smoking.description')}</p>
    </header>
  )
}
