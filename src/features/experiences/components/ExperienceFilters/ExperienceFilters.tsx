import { Search, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { experienceFilters, type ExperienceFilter } from '../../experiences.config'
import styles from '../../../nearby-businesses/nearbyBusinesses.module.css'

interface ExperienceFiltersProps {
  search: string
  filter: ExperienceFilter
  onSearchChange: (value: string) => void
  onFilterChange: (filter: ExperienceFilter) => void
}

export function ExperienceFilters({
  search,
  filter,
  onSearchChange,
  onFilterChange,
}: ExperienceFiltersProps) {
  const { t } = useTranslation()

  return (
    <section className={styles.filtersSection} aria-label={t('experiences.filtersLabel')}>
      <div className={styles.searchField}>
        <Search size={20} aria-hidden="true" />

        <input
          type="search"
          value={search}
          placeholder={t('experiences.searchPlaceholder')}
          aria-label={t('experiences.searchPlaceholder')}
          onChange={(event) => onSearchChange(event.target.value)}
        />

        {search && (
          <button
            type="button"
            className={styles.clearSearch}
            aria-label={t('experiences.clearSearch')}
            onClick={() => onSearchChange('')}
          >
            <X size={18} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className={styles.filterList} role="group" aria-label={t('experiences.filtersLabel')}>
        {experienceFilters.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            className={`${styles.filterButton} ${filter === item ? styles.filterActive : ''}`}
            onClick={() => onFilterChange(item)}
          >
            {t(`experiences.filters.${item}`)}
          </button>
        ))}
      </div>
    </section>
  )
}
