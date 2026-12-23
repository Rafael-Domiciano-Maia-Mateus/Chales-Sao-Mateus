import { useTranslation } from 'react-i18next'
import { RuleCard } from '../RuleCard/RuleCard'
import { poolRules } from '../../rules.config'
import styles from '../../rules.module.css'

export function PoolRules() {
  const { t } = useTranslation()

  return (
    <section className={styles.section} aria-labelledby="pool-rules-title">
      <h2 id="pool-rules-title">{t('rules.pool.title')}</h2>

      <ul className={styles.ruleList}>
        {poolRules.map((rule) => (
          <li key={rule.id}>
            <RuleCard rule={rule} />
          </li>
        ))}
      </ul>
    </section>
  )
}
