import { CheckCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { safetyCategories } from '../../safety.config'
import styles from '../../safety.module.css'

interface SafetyGuidelinesProps {
  categoryId: string
}

export function SafetyGuidelines({ categoryId }: SafetyGuidelinesProps) {
  const { t } = useTranslation()

  const category = safetyCategories.find((item) => item.id === categoryId)

  if (!category) return null

  const Icon = category.icon
  const translationKey = `safety.guidelines.${category.id}`
  const titleId = `safety-${category.id}-title`

  return (
    <section className={styles.guidelineCard} data-category={category.id} aria-labelledby={titleId}>
      <div className={styles.cardHeader}>
        <div className={styles.guidelineIcon}>
          <Icon size={28} aria-hidden="true" />
        </div>

        <h2 id={titleId}>{t(`${translationKey}.title`)}</h2>
      </div>

      <ul className={styles.guidelineList}>
        {category.items.map((item) => (
          <li key={item}>
            <CheckCircle size={18} aria-hidden="true" />

            <span>{t(`${translationKey}.items.${item}`)}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
