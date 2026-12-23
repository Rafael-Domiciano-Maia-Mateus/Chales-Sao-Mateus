import { CheckInHeader } from '../../features/check-in/components/CheckInHeader/CheckInHeader'
import { CheckInSchedule } from '../../features/check-in/components/CheckInSchedule/CheckInSchedule'
import { AlternativeTimes } from '../../features/check-in/components/AlternativeTimes/AlternativeTimes'
import { CheckInSupport } from '../../features/check-in/components/CheckInSupport/CheckInSupport'
import styles from '../../features/check-in/check-in.module.css'

export function CheckIn() {
  return (
    <div className={styles.page}>
      <CheckInHeader />
      <CheckInSchedule />
      <AlternativeTimes />
      <CheckInSupport />
    </div>
  )
}
