import { CalendarCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import styles from '../../check-out.module.css'

export function CheckOutHeader() {
  const { t } = useTranslation()

  return (
    <header className={styles.header}>
      <div className={styles.headerIcon}>
        <CalendarCheck size={36} aria-hidden="true" />
      </div>

      <h1>{t('checkOut.title')}</h1>

      <p>{t('checkOut.description')}</p>
    </header>
  )
}
