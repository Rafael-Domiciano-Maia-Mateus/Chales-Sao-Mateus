import { RulesHeader } from '../../features/rules/components/RulesHeader/RulesHeader'
import { NoisePolicy } from '../../features/rules/components/NoisePolicy/NoisePolicy'
import { GeneralRules } from '../../features/rules/components/GeneralRules/GeneralRules'
import { PoolRules } from '../../features/rules/components/PoolRules/PoolRules'
import { StaySchedule } from '../../features/rules/components/StaySchedule/StaySchedule'
import { RulesFooter } from '../../features/rules/components/RulesFooter/RulesFooter'
import styles from '../../features/rules/rules.module.css'

export function Rules() {
  return (
    <div className={styles.page}>
      <RulesHeader />
      <NoisePolicy />
      <GeneralRules />
      <PoolRules />
      <StaySchedule />
      <RulesFooter />
    </div>
  )
}
