import { OpeningHoursHeader } from '../../features/opening-hours/components/OpeningHoursHeader/OpeningHoursHeader'
import { FreeAccess } from '../../features/opening-hours/components/FreeAccess/FreeAccess'
import { QuietAccess } from '../../features/opening-hours/components/QuietAccess/QuietAccess'
import { GateSafety } from '../../features/opening-hours/components/GateSafety/GateSafety'
import { StaySchedule } from '../../features/opening-hours/components/StaySchedule/StaySchedule'
import { OpeningHoursFooter } from '../../features/opening-hours/components/OpeningHoursFooter/OpeningHoursFooter'
import { PoolSchedule } from '../../features/rules/components/PoolSchedule/PoolSchedule'
import styles from '../../features/opening-hours/opening-hours.module.css'

export function OpeningHours() {
  return (
    <div className={styles.page}>
      <OpeningHoursHeader />
      <FreeAccess />
      <QuietAccess />
      <GateSafety />
      <PoolSchedule />
      <StaySchedule />
      <OpeningHoursFooter />
    </div>
  )
}
