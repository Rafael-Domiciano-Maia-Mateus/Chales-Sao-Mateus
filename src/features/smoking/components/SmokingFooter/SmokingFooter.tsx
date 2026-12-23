import { HeartHandshake } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import styles from '../../smoking.module.css'

export function SmokingFooter() {
  const { t } = useTranslation()

  return (
    <footer className={styles.footer}>
      <HeartHandshake size={32} aria-hidden="true" />

      <h2>{t('smoking.footer.title')}</h2>

      <p>{t('smoking.footer.description')}</p>
    </footer>
  )
}
