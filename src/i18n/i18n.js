import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import locale JSON files
import uzTranslations from '../locales/uz.json';
import uzcTranslations from '../locales/uzc.json';
import enTranslations from '../locales/en.json';
import ruTranslations from '../locales/ru.json';

// Initialize i18next
i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources: {
      uz: {
        translation: uzTranslations
      },
      uzc: {
        translation: uzcTranslations
      },
      en: {
        translation: enTranslations
      },
      ru: {
        translation: ruTranslations
      }
    },
    lng: 'uz', // default to 'uz' for initial render to avoid hydration errors
    fallbackLng: 'uz', // fallback language
    interpolation: {
      escapeValue: false // react already safes from xss
    },
    react: {
      useSuspense: false // prevents issues with SSR
    }
  });

export default i18n;