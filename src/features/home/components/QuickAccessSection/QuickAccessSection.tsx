import { useTranslation } from 'react-i18next'
import { SectionHeading } from '../../../../components/ui/SectionHeading/SectionHeading'
import { NavigationCard } from '../../../../components/ui/NavigationCard/NavigationCard'
import { quickAccess } from '../../home.config'
import s from '../../home.module.css'
export function QuickAccessSection() {
  const { t } = useTranslation()
  return (
    <section aria-labelledby="quick">
      <SectionHeading id="quick" title={t('home.quickTitle')} text={t('home.quickText')} />
      <div className={s.gridWrap}>
        <ul className={s.grid}>
          {quickAccess.map((item) => (
            <li key={item.key}>
              <NavigationCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
