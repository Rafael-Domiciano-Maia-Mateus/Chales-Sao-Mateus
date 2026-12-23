import { CheckOutHeader } from '../../features/check-out/components/CheckOutHeader/CheckOutHeader'
import { CheckOutSchedule } from '../../features/check-out/components/CheckOutSchedule/CheckOutSchedule'
import { LateCheckOutNotice } from '../../features/check-out/components/LateCheckOutNotice/LateCheckOutNotice'
import { EarlyDeparture } from '../../features/check-out/components/EarlyDeparture/EarlyDeparture'
import { FarewellSection } from '../../features/check-out/components/FarewellSection/FarewellSection'
import styles from '../../features/check-out/check-out.module.css'

export function CheckOut() {
  return (
    <div className={styles.page}>
      <CheckOutHeader />
      <CheckOutSchedule />
      <LateCheckOutNotice />
      <EarlyDeparture />
      <FarewellSection />
    </div>
  )
}
