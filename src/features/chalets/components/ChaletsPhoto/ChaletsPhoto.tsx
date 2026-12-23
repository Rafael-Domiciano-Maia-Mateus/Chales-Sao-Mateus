import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ImageOff } from 'lucide-react'
import { getChaletPhotoUrl, type ChaletPhoto } from '../../chalets.config'
import styles from '../../chalets.module.css'

type Props = {
  photo: ChaletPhoto
  className?: string
  eager?: boolean
}

export function ChaletsPhoto({ photo, className = '', eager = false }: Props) {
  const { t } = useTranslation()
  const [failed, setFailed] = useState(false)

  return (
    <div className={`${styles.photo} ${className}`}>
      {failed ? (
        <div className={styles.photoFallback}>
          <ImageOff size={28} aria-hidden="true" />
          <span>{t('chalets.gallery.unavailable')}</span>
        </div>
      ) : (
        <img
          src={getChaletPhotoUrl(photo.filename)}
          alt={t(`chalets.photos.${photo.id}`)}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}
