import { useTranslation } from 'react-i18next'
import { SectionHeading } from '../../../../components/ui/SectionHeading/SectionHeading'
import s from '../../home.module.css'
export function WelcomeSection() {
  const { t } = useTranslation()
  return (
    <section className={s.welcome} aria-labelledby="welcome">
      <SectionHeading id="welcome" title={t('home.welcomeTitle')} />
      <p>{t('home.welcome')}</p>
    </section>
  )
}
