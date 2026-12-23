import { Search, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { businessFilters, type BusinessFilter } from '../../nearbyBusinesses.config'
import styles from '../../nearbyBusinesses.module.css'

interface BusinessFiltersProps {
  search: string
  filter: BusinessFilter
  onSearchChange: (value: string) => void
  onFilterChange: (filter: BusinessFilter) => void
}

export function BusinessFilters({
  search,
  filter,
  onSearchChange,
  onFilterChange,
}: BusinessFiltersProps) {
  const { t } = useTranslation()

  return (
    <section className={styles.filtersSection} aria-label={t('nearbyBusinesses.filtersLabel')}>
      <div className={styles.searchField}>
        <Search size={20} aria-hidden="true" />

        <input
          type="search"
          value={search}
          placeholder={t('nearbyBusinesses.searchPlaceholder')}
          aria-label={t('nearbyBusinesses.searchPlaceholder')}
          onChange={(event) => onSearchChange(event.target.value)}
        />

        {search && (
          <button
            type="button"
            className={styles.clearSearch}
            aria-label={t('nearbyBusinesses.clearSearch')}
            onClick={() => onSearchChange('')}
          >
            <X size={18} aria-hidden="true" />
          </button>
        )}
      </div>

      <div
        className={styles.filterList}
        role="group"
        aria-label={t('nearbyBusinesses.filtersLabel')}
      >
        {businessFilters.map((item) => (
          <button
            type="button"
            key={item}
            aria-pressed={filter === item}
            className={`${styles.filterButton} ${filter === item ? styles.filterActive : ''}`}
            onClick={() => onFilterChange(item)}
          >
            {t(`nearbyBusinesses.filters.${item}`)}
          </button>
        ))}
      </div>
    </section>
  )
}
