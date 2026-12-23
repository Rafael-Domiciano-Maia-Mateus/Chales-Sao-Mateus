import { useTranslation } from 'react-i18next'
import type { RuleItem } from '../../rules.config'
import styles from '../../rules.module.css'

interface RuleCardProps {
  rule: RuleItem
}

export function RuleCard({ rule }: RuleCardProps) {
  const { t } = useTranslation()

  const Icon = rule.icon

  return (
    <article className={styles.ruleCard}>
      <div className={styles.ruleIcon}>
        <Icon size={24} aria-hidden="true" />
      </div>

      <div className={styles.ruleContent}>
        <h3>{t(rule.titleKey)}</h3>

        <p>{t(rule.descriptionKey)}</p>
      </div>
    </article>
  )
}
