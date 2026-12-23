import { ArrowUpRight, type LucideIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import s from '../ui.module.css'
export function ExternalLinkCard({
  href,
  label,
  icon: Icon,
}: {
  href: string
  label: string
  icon: LucideIcon
}) {
  const { t } = useTranslation()
  return (
    <a className={s.external} href={href} target="_blank" rel="noopener noreferrer">
      <Icon aria-hidden />
      <span>
        {label}
        <span className="srOnly"> ({t('a11y.newTab')})</span>
      </span>
      <ArrowUpRight aria-hidden />
    </a>
  )
}
