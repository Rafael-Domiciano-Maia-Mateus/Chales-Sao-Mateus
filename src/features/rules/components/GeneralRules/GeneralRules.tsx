import { useTranslation } from 'react-i18next'
import { RuleCard } from '../RuleCard/RuleCard'
import { generalRules } from '../../rules.config'
import styles from '../../rules.module.css'

export function GeneralRules() {
  const { t } = useTranslation()

  return (
    <section className={styles.section} aria-labelledby="general-rules-title">
      <h2 id="general-rules-title">{t('rules.general.title')}</h2>

      <ul className={styles.ruleList}>
        {generalRules.map((rule) => (
          <li key={rule.id}>
            <RuleCard rule={rule} />
          </li>
        ))}
      </ul>
    </section>
  )
}
