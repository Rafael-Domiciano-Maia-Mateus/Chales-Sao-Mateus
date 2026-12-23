import { useState } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Menu, Search } from 'lucide-react'
import { business } from '../../../config/business.config'
import { paths } from '../../../routes/paths'
import { IconButton } from '../../ui/IconButton/IconButton'
import { NavigationMenu } from '../NavigationMenu/NavigationMenu'
import { SearchDialog } from '../SearchDialog/SearchDialog'
import s from '../navigation.module.css'
export function Header() {
  const { t } = useTranslation()
  const [open, setOpen] = useState<'menu' | 'search' | null>(null)
  const close = () => setOpen(null)
  return (
    <header className={s.header}>
      <Link to={paths.home} className={s.brand}>
        {business.name}
      </Link>
      <IconButton icon={Search} label={t('a11y.search')} onClick={() => setOpen('search')} />
      <IconButton icon={Menu} label={t('a11y.menu')} onClick={() => setOpen('menu')} />
      {open === 'menu' && <NavigationMenu onClose={close} />}
      {open === 'search' && <SearchDialog onClose={close} />}
    </header>
  )
}
