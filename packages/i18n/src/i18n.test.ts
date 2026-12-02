import { describe, expect, it } from 'vitest';
import { createI18n, directionFor, initI18n, LANGUAGES, resources } from './index';
import { en } from './locales/en';
import { hi } from './locales/hi';

function keys(obj: object, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([k, v]) =>
    typeof v === 'string' ? [`${prefix}${k}`] : keys(v as object, `${prefix}${k}.`),
  );
}

describe('i18n', () => {
  it('has resources for every listed language', () => {
    for (const l of LANGUAGES) expect(resources).toHaveProperty(l.code);
  });

  it('Hindi is complete', () => {
    expect(keys(hi).sort()).toEqual(keys(en).sort());
  });

  it('falls back to English for scaffolded locales', async () => {
    const i18n = await initI18n(createI18n(), 'ta');
    expect(i18n.t('tabs.home')).toBe('முகப்பு');
    expect(i18n.t('tabs.bookings')).toBe('Your Bookings');
  });

  it('marks Urdu as RTL', () => {
    expect(directionFor('ur')).toBe('rtl');
    expect(directionFor('hi')).toBe('ltr');
  });
});
