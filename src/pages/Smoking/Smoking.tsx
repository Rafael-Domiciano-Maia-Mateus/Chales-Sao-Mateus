import { useTranslation } from 'react-i18next'
import { PagePlaceholder } from '../../components/ui/PagePlaceholder/PagePlaceholder'
export function Smoking() {
  const { t } = useTranslation()
  return <PagePlaceholder title={t('nav.smoking')} message={t('page.soon')} />
}
