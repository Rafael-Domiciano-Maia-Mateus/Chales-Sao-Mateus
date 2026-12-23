import { useTranslation } from 'react-i18next'
import { PagePlaceholder } from '../../components/ui/PagePlaceholder/PagePlaceholder'
export function About() {
  const { t } = useTranslation()
  return <PagePlaceholder title={t('nav.about')} message={t('page.soon')} />
}
