import { SmokingHeader } from '../../features/smoking/components/SmokingHeader/SmokingHeader'
import { SmokingAreas } from '../../features/smoking/components/SmokingAreas/SmokingAreas'
import { DisposalNotice } from '../../features/smoking/components/DisposalNotice/DisposalNotice'
import { SmokingSafety } from '../../features/smoking/components/SmokingSafety/SmokingSafety'
import { SmokingFooter } from '../../features/smoking/components/SmokingFooter/SmokingFooter'
import styles from '../../features/smoking/smoking.module.css'

export function Smoking() {
  return (
    <div className={styles.page}>
      <SmokingHeader />
      <SmokingAreas />
      <DisposalNotice />
      <SmokingSafety />
      <SmokingFooter />
    </div>
  )
}
