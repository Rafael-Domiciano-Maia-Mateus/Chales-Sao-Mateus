import { useEffect } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Header } from '../../components/navigation/Header/Header'
import { BottomNavigation } from '../../components/navigation/BottomNavigation/BottomNavigation'
import { business } from '../../config/business.config'
import { paths, type RouteKey } from '../../routes/paths'
import s from './GuestLayout.module.css'
export function GuestLayout() {
  const { t, i18n } = useTranslation()
  const { pathname } = useLocation()
  useEffect(() => {
    const clean = pathname.replace(/(.)\/$/, '$1')
    const key = (Object.keys(paths) as RouteKey[]).find((k) => paths[k] === clean)
    const page = !key ? t('page.notFound') : t(key === 'home' ? 'meta.title' : `nav.${key}`)
    document.title = `${business.name} | ${page}`
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t('meta.description'))
  }, [pathname, t, i18n.language])
  return (
    <div className={s.shell}>
      <a className="skip" href="#content">
        {t('a11y.skip')}
      </a>
      <Header />
      <main id="content" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className={s.footer}>
        <strong>{business.name}</strong>
        <address>
          {business.address.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </address>
      </footer>
      <BottomNavigation />
      <ScrollRestoration />
    </div>
  )
}
