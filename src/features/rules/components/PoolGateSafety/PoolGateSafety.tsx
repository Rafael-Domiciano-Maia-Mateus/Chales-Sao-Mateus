import { LockKeyhole, ShieldCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import styles from '../../rules.module.css'

export function PoolGateSafety() {
  const { t } = useTranslation()

  return (
    <section className={styles.poolGateCard} aria-labelledby="pool-gate-title">
      <div className={styles.poolSafetyHeader}>
        <div className={styles.poolGateIcon}>
          <LockKeyhole size={28} aria-hidden="true" />
        </div>

        <div>
          <h2 id="pool-gate-title">{t('rules.poolGate.title')}</h2>

          <span className={styles.poolSafetySubtitle}>{t('rules.poolGate.subtitle')}</span>
        </div>
      </div>

      <p>{t('rules.poolGate.description')}</p>

      <strong className={styles.poolGateWarning}>{t('rules.poolGate.warning')}</strong>

      <div className={styles.poolLatchInfo}>
        <ShieldCheck size={24} aria-hidden="true" />

        <div>
          <h3>{t('rules.poolGate.latch.title')}</h3>

          <p>{t('rules.poolGate.latch.description')}</p>
        </div>
      </div>
    </section>
  )
}
