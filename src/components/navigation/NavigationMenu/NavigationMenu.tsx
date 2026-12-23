import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import { House } from 'lucide-react'
import { groups, navigation } from '../../../config/navigation.config'
import { paths } from '../../../routes/paths'
import { Modal } from '../../ui/Modal/Modal'
import { LanguageSelector } from '../LanguageSelector/LanguageSelector'
import s from '../navigation.module.css'
export function NavigationMenu({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation()
  return (
    <Modal title={t('menu.title')} onClose={onClose}>
      <nav aria-label={t('menu.title')} className={s.menu}>
        <NavLink to={paths.home} end onClick={onClose}>
          <House aria-hidden />
          {t('nav.home')}
        </NavLink>
        {groups.map((group) => (
          <section key={group}>
            <h3>{t(`groups.${group}`)}</h3>
            <ul>
              {navigation
                .filter((i) => i.group === group)
                .map(({ key, path, icon: Icon }) => (
                  <li key={key}>
                    <NavLink to={path} onClick={onClose}>
                      <Icon aria-hidden />
                      {t(`nav.${key}`)}
                    </NavLink>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </nav>
      <LanguageSelector />
    </Modal>
  )
}
