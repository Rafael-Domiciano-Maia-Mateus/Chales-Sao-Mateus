import { useTranslation } from 'react-i18next'
import { PagePlaceholder } from '../../components/ui/PagePlaceholder/PagePlaceholder'
export function FAQ() {
  const { t } = useTranslation()
  return <PagePlaceholder title={t('nav.faq')} message={t('page.soon')} />
}
