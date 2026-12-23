import { HeartHandshake } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import styles from '../../rules.module.css'

export function RulesFooter() {
  const { t } = useTranslation()

  return (
    <section className={styles.footer}>
      <HeartHandshake size={32} aria-hidden="true" />

      <h2>{t('rules.footer.title')}</h2>

      <p>{t('rules.footer.description')}</p>
    </section>
  )
}
