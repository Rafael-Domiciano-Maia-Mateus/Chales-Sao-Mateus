import { useTranslation } from 'react-i18next'
import { PagePlaceholder } from '../../components/ui/PagePlaceholder/PagePlaceholder'
export function NearbyBusinesses() {
  const { t } = useTranslation()
  return <PagePlaceholder title={t('nav.nearby')} message={t('page.soon')} />
}
