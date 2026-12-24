import { ChevronDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { faqCategories, type FaqQuestion } from '../../faq.config'
import styles from '../../faq.module.css'

type Props = {
  questions: readonly FaqQuestion[]
}

export function FaqList({ questions }: Props) {
  const { t } = useTranslation()

  return (
    <div className={styles.groups}>
      {faqCategories.map((category) => {
        const items = questions.filter((question) => question.category === category)
        if (!items.length) return null

        return (
          <section
            className={styles.group}
            key={category}
            aria-labelledby={`faq-category-${category}`}
          >
            <h2 id={`faq-category-${category}`}>
              {t(`faq.categories.${category}`)}
            </h2>

            <div className={styles.accordion}>
              {items.map(({ id, question, answer }) => (
                <details key={id} className={styles.item}>
                  <summary className={styles.question}>
                    <span>{question}</span>
                    <ChevronDown size={21} aria-hidden="true" />
                  </summary>
                  <div className={styles.answer}>
                    <p>{answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
