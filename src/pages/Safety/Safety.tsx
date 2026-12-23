import { useTranslation } from 'react-i18next'
import { PagePlaceholder } from '../../components/ui/PagePlaceholder/PagePlaceholder'
export function Safety() {
  const { t } = useTranslation()
  return <PagePlaceholder title={t('nav.safety')} message={t('page.soon')} />
}
