import { WifiHeader } from '../../features/wifi/components/WifiHeader/WifiHeader'
import { NetworkList } from '../../features/wifi/components/NetworkList/NetworkList'
import { PasswordCard } from '../../features/wifi/components/PasswordCard/PasswordCard'
import { ConnectionInstructions } from '../../features/wifi/components/ConnectionInstructions/ConnectionInstructions'
import styles from '../../features/wifi/wifi.module.css'

export function Wifi() {
  return (
    <div className={styles.page}>
      <WifiHeader />
      <NetworkList />
      <PasswordCard />
      <ConnectionInstructions />
    </div>
  )
}
