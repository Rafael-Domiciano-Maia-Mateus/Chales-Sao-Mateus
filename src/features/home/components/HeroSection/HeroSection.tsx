import { useTranslation } from 'react-i18next'
import { business } from '../../../../config/business.config'
import { ImageBanner } from '../../../../components/ui/ImageBanner/ImageBanner'
import { images } from '../../home.config'
import s from '../../home.module.css'
export function HeroSection() {
  const { t } = useTranslation()
  return (
    <ImageBanner src={images.hero} alt={t('a11y.pool')} priority className={s.hero}>
      <h1>{business.name}</h1>
      <p>{t('home.subtitle')}</p>
    </ImageBanner>
  )
}
