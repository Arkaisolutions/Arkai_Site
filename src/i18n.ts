import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import pt from './locales/pt.json'
import es from './locales/es.json'
import { langFromPath } from './lib/locale'

// O idioma vem da URL (/, /en, /es), nunca do navegador: assim o Googlebot
// (en-US) indexa a versão em português na raiz. Fallback: pt.
const initialLng =
  typeof window !== 'undefined' ? langFromPath(window.location.pathname) : 'pt'

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    pt: { translation: pt },
    es: { translation: es },
  },
  lng: initialLng,
  fallbackLng: 'pt',
  supportedLngs: ['en', 'pt', 'es'],
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
