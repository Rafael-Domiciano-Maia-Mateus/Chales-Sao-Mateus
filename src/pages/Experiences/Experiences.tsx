import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Info, SearchX } from 'lucide-react'
import { experiences, type ExperienceFilter } from '../../features/experiences/experiences.config'
import { ExperienceCard } from '../../features/experiences/components/ExperienceCard/ExperienceCard'
import { ExperienceFilters } from '../../features/experiences/components/ExperienceFilters/ExperienceFilters'
import { NavigationDialog } from '../../features/nearby-businesses/components/NavigationDialog/NavigationDialog'
import {
  normalizeSearch,
  type NavigationDestination,
} from '../../features/nearby-businesses/nearbyBusinesses.utils'
import baseStyles from '../../features/nearby-businesses/nearbyBusinesses.module.css'
import styles from '../../features/experiences/experiences.module.css'

export function Experiences() {
  const { t } = useTranslation()

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<ExperienceFilter>('all')

  const [selectedDestination, setSelectedDestination] = useState<NavigationDestination | null>(null)

  const normalizedSearch = normalizeSearch(search)

  const filteredExperiences = experiences.filter((experience) => {
    const matchesFilter = filter === 'all' || experience.categories.includes(filter)

    const categories = experience.categories.map((category) =>
      t(`experiences.categories.${category}`),
    )

    const searchableContent = normalizeSearch(
      [
        experience.name,
        experience.operator,
        experience.address,
        t(`experiences.descriptions.${experience.descriptionKey}`),
        ...categories,
        ...(experience.highlights ?? []).map((highlight) =>
          t(`experiences.highlights.${highlight}`),
        ),
      ].join(' '),
    )

    return matchesFilter && searchableContent.includes(normalizedSearch)
  })

  function resetFilters() {
    setSearch('')
    setFilter('all')
  }

  return (
    <div className={baseStyles.page}>
      <header className={baseStyles.pageHeader}>
        <h1>{t('experiences.title')}</h1>
        <p>{t('experiences.description')}</p>
      </header>

      <ExperienceFilters
        search={search}
        filter={filter}
        onSearchChange={setSearch}
        onFilterChange={setFilter}
      />

      <p className={baseStyles.resultsCount} role="status" aria-live="polite">
        {t('experiences.results', {
          count: filteredExperiences.length,
        })}
      </p>

      {filteredExperiences.length > 0 ? (
        <div className={styles.experiencesGrid}>
          {filteredExperiences.map((experience) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              onNavigate={setSelectedDestination}
            />
          ))}
        </div>
      ) : (
        <div className={baseStyles.emptyState}>
          <SearchX size={40} strokeWidth={1.5} aria-hidden="true" />

          <h2>{t('experiences.empty.title')}</h2>

          <p>{t('experiences.empty.description')}</p>

          <button type="button" className={baseStyles.primaryAction} onClick={resetFilters}>
            {t('experiences.empty.reset')}
          </button>
        </div>
      )}

      <aside className={baseStyles.notice}>
        <Info size={20} aria-hidden="true" />
        <p>{t('experiences.disclaimer')}</p>
      </aside>

      <NavigationDialog
        business={selectedDestination}
        onDismiss={() => setSelectedDestination(null)}
      />
    </div>
  )
}
