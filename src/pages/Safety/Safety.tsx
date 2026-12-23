import { useTranslation } from 'react-i18next'
import { SafetyHeader } from '../../features/safety/components/SafetyHeader/SafetyHeader'
import { CameraMonitoring } from '../../features/safety/components/CameraMonitoring/CameraMonitoring'
import { SafetyGuidelines } from '../../features/safety/components/SafetyGuidelines/SafetyGuidelines'
import { DepartureChecklist } from '../../features/safety/components/DepartureChecklist/DepartureChecklist'
import { EmergencyContacts } from '../../features/safety/components/EmergencyContacts/EmergencyContacts'
import { GateSafety } from '../../features/opening-hours/components/GateSafety/GateSafety'
import { PoolSchedule } from '../../features/rules/components/PoolSchedule/PoolSchedule'
import { PoolGateSafety } from '../../features/rules/components/PoolGateSafety/PoolGateSafety'
import { PoolSafetyRestrictions } from '../../features/rules/components/PoolSafetyRestrictions/PoolSafetyRestrictions'
import styles from '../../features/safety/safety.module.css'

export function Safety() {
  const { t } = useTranslation()

  return (
    <div className={styles.page}>
      <SafetyHeader />

      <a href="#emergency-contacts" className={styles.emergencyShortcut}>
        {t('safety.emergency.shortcut')}
      </a>

      <CameraMonitoring />

      <SafetyGuidelines categoryId="property" />

      <GateSafety />

      <section className={styles.poolSection} aria-labelledby="safety-pool-title">
        <h2 id="safety-pool-title">{t('safety.poolSection')}</h2>

        <PoolSchedule />
        <PoolGateSafety />
        <PoolSafetyRestrictions />

        <SafetyGuidelines categoryId="pool" />
      </section>

      <SafetyGuidelines categoryId="electrical" />

      <SafetyGuidelines categoryId="weather" />

      <DepartureChecklist />

      <EmergencyContacts />
    </div>
  )
}
