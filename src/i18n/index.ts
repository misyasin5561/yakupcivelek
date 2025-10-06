/**
 * i18n yapılandırması - Türkçe, İngilizce ve Arapça dil desteği
 */
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

// Dil dosyalarını import et
import tr from './locales/tr.json'
import en from './locales/en.json'
import ar from './locales/ar.json'

/**
 * i18n yapılandırması
 */
i18n
  .use(initReactI18next)
  .init({
    resources: {
      tr: { translation: tr },
      en: { translation: en },
      ar: { translation: ar }
    },
    lng: 'tr', // Varsayılan dil Türkçe
    fallbackLng: 'tr',
    interpolation: {
      escapeValue: false
    }
  })

export default i18n
