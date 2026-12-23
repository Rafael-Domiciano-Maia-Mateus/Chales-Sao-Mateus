import { useState } from 'react'
import { MapPin, Copy, Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { business } from '../../../../config/business.config'
import { locationConfig } from '../../location.config'
import styles from '../../location.module.css'

export function AddressCard() {
  const { t } = useTranslation()

  const [copyStatus, setCopyStatus] = useState<'idle' | 'success' | 'error'>('idle')

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(locationConfig.address)

      setCopyStatus('success')
    } catch {
      setCopyStatus('error')
    }
  }

  return (
    <section className={styles.addressCard}>
      <div className={styles.addressHeader}>
        <div className={styles.sectionIcon}>
          <MapPin size={24} aria-hidden="true" />
        </div>

        <div>
          <h2>{business.name}</h2>

          <span>{t('location.address.label')}</span>
        </div>
      </div>

      <address className={styles.address}>
        {business.address.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </address>

      <button type="button" className={styles.copyButton} onClick={copyAddress}>
        {copyStatus === 'success' ? <Check size={18} /> : <Copy size={18} />}

        {t(copyStatus === 'success' ? 'location.address.copied' : 'location.address.copy')}
      </button>

      <span className={styles.copyStatus} role="status">
        {copyStatus === 'error' ? t('location.address.copyError') : ''}
      </span>
    </section>
  )
}
