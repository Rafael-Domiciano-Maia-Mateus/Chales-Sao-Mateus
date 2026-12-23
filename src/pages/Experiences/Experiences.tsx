import { useTranslation } from 'react-i18next'
import { PagePlaceholder } from '../../components/ui/PagePlaceholder/PagePlaceholder'
export function Experiences() {
  const { t } = useTranslation()
  return <PagePlaceholder title={t('nav.experiences')} message={t('page.soon')} />
}
