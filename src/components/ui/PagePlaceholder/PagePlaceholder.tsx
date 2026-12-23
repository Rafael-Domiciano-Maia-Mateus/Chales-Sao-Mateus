import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { ArrowLeft } from 'lucide-react'
import { paths } from '../../../routes/paths'
import s from '../ui.module.css'
export function PagePlaceholder({ title, message }: { title: string; message: string }) {
  const { t } = useTranslation()
  return (
    <section className={s.placeholder}>
      <h1>{title}</h1>
      <p>{message}</p>
      <Link to={paths.home}>
        <ArrowLeft aria-hidden />
        {t('page.back')}
      </Link>
    </section>
  )
}
