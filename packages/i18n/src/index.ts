import i18next, { type i18n as I18n, type Resource } from 'i18next';
import { en, type Messages } from './locales/en';
import { hi } from './locales/hi';
import { scaffolded } from './locales/scaffold';
import { DEFAULT_LANGUAGE, isRTL, type LanguageCode } from './languages';

export * from './languages';
export { en, hi };
export type { Messages };

export const resources: Resource = {
  en: { translation: en },
  hi: { translation: hi },
  ...Object.fromEntries(
    Object.entries(scaffolded).map(([code, msgs]) => [code, { translation: msgs }]),
  ),
};

/**
 * Create an isolated i18next instance. React clients chain `.use(initReactI18next)` before `initI18n`.
 */
export function createI18n(): I18n {
  return i18next.createInstance();
}

export async function initI18n(instance: I18n, lng: LanguageCode = DEFAULT_LANGUAGE): Promise<I18n> {
  await instance.init({
    resources,
    lng,
    fallbackLng: DEFAULT_LANGUAGE,
    defaultNS: 'translation',
    interpolation: { escapeValue: false },
    returnNull: false,
  });
  return instance;
}

export function directionFor(lng: LanguageCode): 'rtl' | 'ltr' {
  return isRTL(lng) ? 'rtl' : 'ltr';
}

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: { translation: Messages };
  }
}
