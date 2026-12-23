import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { BusinessCard } from '../../features/nearby-businesses/components/BusinessCard/BusinessCard'
import { BusinessFilters } from '../../features/nearby-businesses/components/BusinessFilters/BusinessFilters'
import { NavigationDialog } from '../../features/nearby-businesses/components/NavigationDialog/NavigationDialog'
import {
  nearbyBusinesses,
  type NearbyBusiness,
  type BusinessFilter,
} from '../../features/nearby-businesses/nearbyBusinesses.config'
import { normalizeSearch } from '../../features/nearby-businesses/nearbyBusinesses.utils'
import { SearchX, Info, Truck, MessageCircle } from 'lucide-react'
import styles from '../../features/nearby-businesses/nearbyBusinesses.module.css'
import { business } from '../../config/business.config'

export function NearbyBusinesses() {
  const { t } = useTranslation()

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<BusinessFilter>('all')
  const [selectedBusiness, setSelectedBusiness] = useState<NearbyBusiness | null>(null)

  const normalizedSearch = normalizeSearch(search)

  const filteredBusinesses = nearbyBusinesses.filter((business) => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'delivery'
        ? business.services?.includes('delivery')
        : business.category === filter)

    const category = t(`nearbyBusinesses.categories.${business.category}`)

    const description = business.descriptionKey
      ? t(`nearbyBusinesses.descriptions.${business.descriptionKey}`)
      : ''

    const services =
      business.services?.map((service) => t(`nearbyBusinesses.services.${service}`)) ?? []

    const searchableContent = normalizeSearch(
      [business.name, business.address, category, description, ...services].join(' '),
    )

    return matchesFilter && searchableContent.includes(normalizedSearch)
  })

  function resetFilters() {
    setSearch('')
    setFilter('all')
  }

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <h1>{t('nearbyBusinesses.title')}</h1>
        <p>{t('nearbyBusinesses.description')}</p>
      </header>

      <aside className={styles.deliveryNotice} aria-labelledby="delivery-notice-title">
        <div className={styles.deliveryNoticeHeader}>
          <Truck size={24} aria-hidden="true" />

          <h2 id="delivery-notice-title">{t('nearbyBusinesses.deliveryNotice.title')}</h2>
        </div>

        <p>{t('nearbyBusinesses.deliveryNotice.description')}</p>

        <p>{t('nearbyBusinesses.deliveryNotice.reason')}</p>

        <a
          className={styles.deliveryNoticeAction}
          href={business.phone.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={18} aria-hidden="true" />
          {t('nearbyBusinesses.deliveryNotice.action')}
        </a>
      </aside>

      <BusinessFilters
        search={search}
        filter={filter}
        onSearchChange={setSearch}
        onFilterChange={setFilter}
      />

      <p className={styles.resultsCount} role="status" aria-live="polite">
        {t('nearbyBusinesses.results', {
          count: filteredBusinesses.length,
        })}
      </p>

      {filteredBusinesses.length > 0 ? (
        <div className={styles.businessGrid}>
          {filteredBusinesses.map((business) => (
            <BusinessCard key={business.id} business={business} onNavigate={setSelectedBusiness} />
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <SearchX size={40} strokeWidth={1.4} aria-hidden="true" />

          <h2>{t('nearbyBusinesses.empty.title')}</h2>

          <p>{t('nearbyBusinesses.empty.description')}</p>

          <button type="button" className={styles.primaryAction} onClick={resetFilters}>
            {t('nearbyBusinesses.empty.reset')}
          </button>
        </div>
      )}

      <aside className={styles.notice}>
        <Info size={20} aria-hidden="true" />

        <p>{t('nearbyBusinesses.disclaimer')}</p>
      </aside>

      <NavigationDialog business={selectedBusiness} onDismiss={() => setSelectedBusiness(null)} />
    </div>
  )
}
