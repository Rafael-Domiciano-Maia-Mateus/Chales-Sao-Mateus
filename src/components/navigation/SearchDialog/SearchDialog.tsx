import { useState } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { navigation } from '../../../config/navigation.config'
import { Modal } from '../../ui/Modal/Modal'
import s from '../navigation.module.css'
const normalize = (v: string) => v.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
export function SearchDialog({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const results = navigation.filter((i) => normalize(t(`nav.${i.key}`)).includes(normalize(query)))
  return (
    <Modal title={t('search.label')} onClose={onClose}>
      <input
        autoFocus
        type="search"
        className={s.search}
        aria-label={t('search.label')}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div aria-live="polite">{results.length === 0 && <p>{t('search.empty')}</p>}</div>
      <ul className={s.menu}>
        {results.map(({ key, path, icon: Icon }) => (
          <li key={key}>
            <Link to={path} onClick={onClose}>
              <Icon aria-hidden />
              {t(`nav.${key}`)}
            </Link>
          </li>
        ))}
      </ul>
    </Modal>
  )
}
