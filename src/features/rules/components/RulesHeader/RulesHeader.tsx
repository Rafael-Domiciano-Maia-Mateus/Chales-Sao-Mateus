import { ClipboardList } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import styles from '../../rules.module.css'

export function RulesHeader() {
  const { t } = useTranslation()

  return (
    <header className={styles.header}>
      <div className={styles.headerIcon}>
        <ClipboardList size={36} aria-hidden="true" />
      </div>

      <h1>{t('rules.title')}</h1>

      <p>{t('rules.description')}</p>
    </header>
  )
}
