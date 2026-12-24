import { Search, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { faqCategories, type FaqFilter } from '../../faq.config'
import styles from '../../faq.module.css'

type Props = {
  query: string
  filter: FaqFilter
  onQueryChange: (query: string) => void
  onFilterChange: (filter: FaqFilter) => void
}

const filters = ['all', ...faqCategories] as const

export function FaqSearch({
  query,
  filter,
  onQueryChange,
  onFilterChange,
}: Props) {
  const { t } = useTranslation()

  return (
    <section className={styles.searchSection} aria-label={t('faq.search.label')}>
      <label htmlFor="faq-search" className={styles.srOnly}>
        {t('faq.search.label')}
      </label>
      <div className={styles.searchField}>
        <Search size={21} aria-hidden="true" />
        <input
          id="faq-search"
          type="search"
          value={query}
          placeholder={t('faq.search.placeholder')}
          onChange={(event) => onQueryChange(event.target.value)}
          autoComplete="off"
        />
        {query && (
          <button
            type="button"
            className={styles.clearButton}
            aria-label={t('faq.search.clear')}
            onClick={() => onQueryChange('')}
          >
            <X size={19} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className={styles.filters} role="group" aria-label={t('faq.filterLabel')}>
        {filters.map((item) => (
          <button
            type="button"
            key={item}
            className={styles.filter}
            aria-pressed={filter === item}
            onClick={() => onFilterChange(item)}
          >
            {t(`faq.categories.${item}`)}
          </button>
        ))}
      </div>
    </section>
  )
}
