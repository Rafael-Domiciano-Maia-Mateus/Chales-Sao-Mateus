import { Trash2, TriangleAlert } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import styles from '../../smoking.module.css'

export function DisposalNotice() {
  const { t } = useTranslation()

  return (
    <section className={styles.disposalCard} aria-labelledby="disposal-title">
      <div className={styles.disposalHeader}>
        <div className={styles.disposalIcon}>
          <Trash2 size={36} aria-hidden="true" />
        </div>

        <h2 id="disposal-title">{t('smoking.disposal.title')}</h2>
      </div>

      <div className={styles.disposalWarning}>
        <TriangleAlert size={22} aria-hidden="true" />

        <strong>{t('smoking.disposal.warning')}</strong>
      </div>

      <p>{t('smoking.disposal.description')}</p>

      <div className={styles.disposalDivider} />

      <p>{t('smoking.disposal.instructions')}</p>

      <p>{t('smoking.disposal.support')}</p>
    </section>
  )
}
