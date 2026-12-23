import { useTranslation } from 'react-i18next'
import { ImageBanner } from '../../../../components/ui/ImageBanner/ImageBanner'
import { images } from '../../home.config'
import s from '../../home.module.css'
export function DestinationBanner() {
  const { t } = useTranslation()
  return (
    <ImageBanner src={images.destination} alt={t('a11y.beach')} className={s.destination}>
      <h2>{t('home.slow')}</h2>
      <p>{t('home.here')}</p>
    </ImageBanner>
  )
}
