import { Heart } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import styles from '../../check-out.module.css'

export function FarewellSection() {
  const { t } = useTranslation()

  return (
    <section className={styles.farewellSection} aria-labelledby="farewell-title">
      <Heart size={28} className={styles.farewellIcon} aria-hidden="true" />

      <h2 id="farewell-title">{t('checkOut.farewell.title')}</h2>

      <p>{t('checkOut.farewell.description')}</p>
    </section>
  )
}
