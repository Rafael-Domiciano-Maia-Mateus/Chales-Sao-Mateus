import { QuietHoursHeader } from '../../features/quiet-hours/components/QuietHoursHeader/QuietHoursHeader'
import { QuietHoursBanner } from '../../features/quiet-hours/components/QuietHoursBanner/QuietHoursBanner'
import { QuietGuidelines } from '../../features/quiet-hours/components/QuietGuidelines/QuietGuidelines'
import { QuietHoursFooter } from '../../features/quiet-hours/components/QuietHoursFooter/QuietHoursFooter'
import { NoisePolicy } from '../../features/rules/components/NoisePolicy/NoisePolicy'
import styles from '../../features/quiet-hours/quiet-hours.module.css'

export function QuietHours() {
  return (
    <div className={styles.page}>
      <QuietHoursHeader />
      <QuietHoursBanner />
      <QuietGuidelines />
      <NoisePolicy />
      <QuietHoursFooter />
    </div>
  )
}
