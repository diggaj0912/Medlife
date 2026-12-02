import { initReactI18next } from 'react-i18next';
import { I18nManager } from 'react-native';
import { createI18n, initI18n, isRTL, type LanguageCode } from '@medibyte/i18n';

export const i18n = createI18n().use(initReactI18next);

/**
 * Initialise i18n. The persisted language choice arrives with the Phase 1 language screen; until then English.
 * RTL (Urdu) flips layout via I18nManager, which needs an app reload to take effect.
 */
export async function setupI18n(lng: LanguageCode = 'en') {
  await initI18n(i18n, lng);
  const rtl = isRTL(lng);
  if (I18nManager.isRTL !== rtl) {
    I18nManager.allowRTL(rtl);
    I18nManager.forceRTL(rtl);
  }
  return i18n;
}
