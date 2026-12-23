import { useTranslation } from 'react-i18next'
import { PagePlaceholder } from '../../components/ui/PagePlaceholder/PagePlaceholder'
export function Beaches() {
  const { t } = useTranslation()
  return <PagePlaceholder title={t('nav.beaches')} message={t('page.soon')} />
}
