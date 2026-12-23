import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import pt from './locales/pt-BR/translation.json'
import en from './locales/en-US/translation.json'
export const languages = [
  { code: 'pt-BR', label: 'Português (BR)' },
  { code: 'en-US', label: 'English (US)' },
] as const
const storageKey = 'language'
function initialLanguage() {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved === 'pt-BR' || saved === 'en-US') return saved
  } catch {
    /* storage may be blocked */
  }
  const preferred = navigator.languages.find((l) => /^(pt|en)\b/i.test(l))
  return preferred?.toLowerCase().startsWith('en') ? 'en-US' : 'pt-BR'
}
i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng
})
void i18n
  .use(initReactI18next)
  .init({
    lng: initialLanguage(),
    fallbackLng: 'pt-BR',
    resources: { 'pt-BR': { translation: pt }, 'en-US': { translation: en } },
    interpolation: { escapeValue: false },
  })
export function changeLanguage(code: string) {
  try {
    localStorage.setItem(storageKey, code)
  } catch {
    /* storage may be blocked */
  }
  void i18n.changeLanguage(code)
}
