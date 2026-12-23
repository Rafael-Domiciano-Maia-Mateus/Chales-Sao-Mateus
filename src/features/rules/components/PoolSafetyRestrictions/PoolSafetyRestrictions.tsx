import {
  ShieldAlert,
  CloudRain,
  CloudLightning,
  Cloud,
  PlugZap,
  Ban,
  TriangleAlert,
  type LucideIcon,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { poolConfig } from '../../../../config/pool.config'
import styles from '../../rules.module.css'

type SafetyRestriction = (typeof poolConfig.safetyRestrictions)[number]

const restrictionIcons: Record<SafetyRestriction, LucideIcon> = {
  heavyRain: CloudRain,
  lightning: CloudLightning,
  thunder: Cloud,
  powerOutage: PlugZap,
}

export function PoolSafetyRestrictions() {
  const { t } = useTranslation()

  return (
    <section className={styles.poolRestrictionsCard} aria-labelledby="pool-restrictions-title">
      <header className={styles.poolRestrictionsHeader}>
        <div className={styles.poolRestrictionsIcon}>
          <ShieldAlert size={36} aria-hidden="true" />
        </div>

        <h2 id="pool-restrictions-title">{t('rules.poolRestrictions.title')}</h2>

        <p>{t('rules.poolRestrictions.description')}</p>
      </header>

      <ul className={styles.poolRestrictionsList}>
        {poolConfig.safetyRestrictions.map((restriction) => {
          const Icon = restrictionIcons[restriction]

          return (
            <li key={restriction} className={styles.poolRestrictionItem}>
              <Icon size={24} aria-hidden="true" />

              <span>{t(`rules.poolRestrictions.items.${restriction}`)}</span>

              <Ban size={20} aria-hidden="true" />
            </li>
          )
        })}
      </ul>

      <div className={styles.poolRestrictionsDivider} />

      <div className={styles.poolEmergencyNotice}>
        <TriangleAlert size={24} aria-hidden="true" />

        <div>
          <h3>{t('rules.poolRestrictions.emergency.title')}</h3>

          <p>{t('rules.poolRestrictions.emergency.description')}</p>
        </div>
      </div>

      <p className={styles.poolReopeningNotice}>{t('rules.poolRestrictions.reopening')}</p>
    </section>
  )
}
