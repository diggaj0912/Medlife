import type { PartialMessages } from './en';

type ScaffoldedCode = 'mr' | 'bn' | 'doi' | 'gu' | 'ur' | 'ta' | 'kn' | 'te' | 'ml' | 'pa' | 'or' | 'as';

/**
 * Scaffolded locales: translators fill these in; anything missing falls back to English.
 * A couple of strings are seeded so a language switch is visibly working.
 */
export const scaffolded: Record<ScaffoldedCode, PartialMessages> = {
  mr: { tabs: { home: 'होम', profile: 'प्रोफाइल' } },
  bn: { tabs: { home: 'হোম', profile: 'প্রোফাইল' } },
  doi: { tabs: { home: 'होम' } },
  gu: { tabs: { home: 'હોમ', profile: 'પ્રોફાઇલ' } },
  ur: { tabs: { home: 'ہوم', profile: 'پروفائل' } },
  ta: { tabs: { home: 'முகப்பு', profile: 'சுயவிவரம்' } },
  kn: { tabs: { home: 'ಮುಖಪುಟ', profile: 'ಪ್ರೊಫೈಲ್' } },
  te: { tabs: { home: 'హోమ్', profile: 'ప్రొఫైల్' } },
  ml: { tabs: { home: 'ഹോം', profile: 'പ്രൊഫൈൽ' } },
  pa: { tabs: { home: 'ਹੋਮ', profile: 'ਪ੍ਰੋਫਾਈਲ' } },
  or: { tabs: { home: 'ହୋମ', profile: 'ପ୍ରୋଫାଇଲ୍' } },
  as: { tabs: { home: 'হোম', profile: 'প্ৰফাইল' } },
};
