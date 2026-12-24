import { useState } from 'react'
import { Search } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { faqItems, type FaqFilter, type FaqQuestion } from '../../features/faq/faq.config'
import { matchesFaqSearch } from '../../features/faq/faq.utils'
import { FaqSearch } from '../../features/faq/components/FaqSearch/FaqSearch'
import { FaqList } from '../../features/faq/components/FaqList/FaqList'
import { FaqSupport } from '../../features/faq/components/FaqSupport/FaqSupport'
import styles from '../../features/faq/faq.module.css'

export function FAQ() {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<FaqFilter>('all')

  const questions: FaqQuestion[] = faqItems.map(({ id, category }) => ({
    id,
    category,
    question: t(`faq.items.${id}.question`),
    answer: t(`faq.items.${id}.answer`),
    keywords: t(`faq.items.${id}.keywords`),
  }))

  const visibleQuestions = questions.filter(
    (question) =>
      (filter === 'all' || question.category === filter) &&
      matchesFaqSearch(`${question.question} ${question.answer} ${question.keywords}`, query),
  )

  const isFiltered = query.trim() !== '' || filter !== 'all'

  function clearFilters() {
    setQuery('')
    setFilter('all')
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>{t('faq.title')}</h1>
        <p>{t('faq.description')}</p>
      </header>

      <FaqSearch
        query={query}
        filter={filter}
        onQueryChange={setQuery}
        onFilterChange={setFilter}
      />

      <div className={styles.resultBar}>
        <p className={styles.resultCount} role="status" aria-atomic="true">
          {t('faq.results', { count: visibleQuestions.length })}
        </p>
        {isFiltered && (
          <button className={styles.resetButton} type="button" onClick={clearFilters}>
            {t('faq.search.reset')}
          </button>
        )}
      </div>

      {visibleQuestions.length ? (
        <FaqList questions={visibleQuestions} />
      ) : (
        <div className={styles.empty}>
          <Search size={30} aria-hidden="true" />
          <h2>{t('faq.empty.title')}</h2>
          <p>{t('faq.empty.description')}</p>
          <button className={styles.resetButton} type="button" onClick={clearFilters}>
            {t('faq.search.reset')}
          </button>
        </div>
      )}

      <FaqSupport />
    </div>
  )
}

export default FAQ
