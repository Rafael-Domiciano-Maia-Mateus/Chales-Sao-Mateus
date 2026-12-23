import { useTranslation } from 'react-i18next'
import { PagePlaceholder } from '../../components/ui/PagePlaceholder/PagePlaceholder'
export function NotFound() {
  const { t } = useTranslation()
  return <PagePlaceholder title={t('page.notFound')} message={t('page.error')} />
}
