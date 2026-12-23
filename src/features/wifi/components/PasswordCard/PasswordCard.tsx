import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { wifiPassword } from '../../wifi.config'
import styles from '../../wifi.module.css'

type CopyStatus = 'idle' | 'success' | 'error'

export function PasswordCard() {
  const { t } = useTranslation()

  const [status, setStatus] = useState<CopyStatus>('idle')

  useEffect(() => {
    if (status === 'idle') return

    const timeout = window.setTimeout(() => {
      setStatus('idle')
    }, 2500)

    return () => window.clearTimeout(timeout)
  }, [status])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(wifiPassword)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className={styles.passwordCard}>
      <h2>{t('wifi.password.title')}</h2>

      <span className={styles.password}>{wifiPassword}</span>

      <button type="button" className={styles.copyButton} onClick={handleCopy}>
        {status === 'success' ? (
          <Check size={18} aria-hidden="true" />
        ) : (
          <Copy size={18} aria-hidden="true" />
        )}

        {t(status === 'success' ? 'wifi.password.copied' : 'wifi.password.copy')}
      </button>

      <span className={styles.feedback} role="status" aria-live="polite">
        {status === 'success' && t('wifi.password.success')}

        {status === 'error' && t('wifi.password.error')}
      </span>
    </section>
  )
}
