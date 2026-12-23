import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import { ClipboardList, Clock, House, Phone, Tent, Wifi } from 'lucide-react'
import { paths } from '../../../routes/paths'
import s from '../navigation.module.css'
const items = [
  ['home', House, 'nav.home'],
  ['contacts', Phone, 'nav.contacts'],
  ['wifi', Wifi, 'nav.wifi'],
  ['hours', Clock, 'nav.hours'],
  ['rules', ClipboardList, 'short.rules'],
  ['about', Tent, 'short.about'],
] as const
export function BottomNavigation() {
  const { t } = useTranslation()
  return (
    <nav className={s.bottom} aria-label={t('a11y.bottom')}>
      {items.map(([key, Icon, label]) => (
        <NavLink key={key} to={paths[key]} end>
          <Icon aria-hidden />
          <span>{t(label)}</span>
        </NavLink>
      ))}
    </nav>
  )
}
