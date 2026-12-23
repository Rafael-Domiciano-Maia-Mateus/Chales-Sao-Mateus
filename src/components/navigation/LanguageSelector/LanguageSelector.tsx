import { useTranslation } from 'react-i18next'
import { changeLanguage, languages } from '../../../lib/i18n'
import s from '../navigation.module.css'
export function LanguageSelector() {
  const { t, i18n } = useTranslation()
  return (
    <fieldset className={s.languages}>
      <legend>{t('menu.language')}</legend>
      {languages.map(({ code, label }) => (
        <label key={code} lang={code}>
          <input
            type="radio"
            name="language"
            checked={i18n.language === code}
            onChange={() => changeLanguage(code)}
          />
          {label}
        </label>
      ))}
    </fieldset>
  )
}
