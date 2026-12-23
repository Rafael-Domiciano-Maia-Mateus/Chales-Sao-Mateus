import { useTranslation } from 'react-i18next'
import { SectionHeading } from '../../../../components/ui/SectionHeading/SectionHeading'
import { NavigationCard } from '../../../../components/ui/NavigationCard/NavigationCard'
import { importantInfo } from '../../home.config'
import s from '../../home.module.css'
export function ImportantInformationSection() {
  const { t } = useTranslation()
  return (
    <section aria-labelledby="info">
      <SectionHeading id="info" title={t('home.infoTitle')} text={t('home.infoText')} />
      <div className={s.gridWrap}>
        <ul className={s.grid}>
          {importantInfo.map((item) => (
            <li key={item.key}>
              <NavigationCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
