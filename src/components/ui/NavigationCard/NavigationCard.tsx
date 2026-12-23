import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import type { NavItem } from '../../../config/navigation.config'
import s from '../ui.module.css'
export function NavigationCard({ item: { key, path, icon: Icon } }: { item: NavItem }) {
  const { t } = useTranslation()
  return (
    <Link to={path} className={s.card}>
      <Icon aria-hidden />
      <span>{t(`nav.${key}`)}</span>
    </Link>
  )
}
