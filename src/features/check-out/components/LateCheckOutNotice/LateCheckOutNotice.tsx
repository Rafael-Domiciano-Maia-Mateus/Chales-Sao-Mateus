import { TriangleAlert } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { checkOutConfig, formatCheckOutTime } from '../../check-out.config'
import styles from '../../check-out.module.css'

export function LateCheckOutNotice() {
  const { t, i18n } = useTranslation()

  const language = i18n.resolvedLanguage || 'pt-BR'

  const deadline = formatCheckOutTime(checkOutConfig.deadline, language)

  return (
    <section className={styles.warningCard} aria-labelledby="late-check-out-title">
      <div className={styles.warningHeader}>
        <TriangleAlert size={26} aria-hidden="true" />

        <h2 id="late-check-out-title">{t('checkOut.warning.title')}</h2>
      </div>

      <p>
        {t('checkOut.warning.description', {
          deadline,
        })}
      </p>

      <strong>{t('checkOut.warning.reminder')}</strong>
    </section>
  )
}
