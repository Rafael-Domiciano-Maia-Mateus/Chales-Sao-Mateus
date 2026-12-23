import { useTranslation } from 'react-i18next'
import { PagePlaceholder } from '../../components/ui/PagePlaceholder/PagePlaceholder'
export function Transportation() {
  const { t } = useTranslation()
  return <PagePlaceholder title={t('nav.transport')} message={t('page.soon')} />
}
