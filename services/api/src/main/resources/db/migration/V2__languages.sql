-- Reference data for the "Select App Language" screen. Mirrors packages/i18n/src/languages.ts.

CREATE TABLE languages (
    code        varchar(8)  PRIMARY KEY,
    name        text        NOT NULL,
    native_name text        NOT NULL,
    rtl         boolean     NOT NULL DEFAULT false,
    sort_order  int         NOT NULL,
    enabled     boolean     NOT NULL DEFAULT true,
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_languages_updated_at
    BEFORE UPDATE ON languages
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

INSERT INTO languages (code, name, native_name, rtl, sort_order) VALUES
    ('en',  'English',   'English',  false,  1),
    ('hi',  'Hindi',     'हिन्दी',     false,  2),
    ('mr',  'Marathi',   'मराठी',     false,  3),
    ('bn',  'Bangla',    'বাংলা',     false,  4),
    ('doi', 'Dogri',     'डोगरी',     false,  5),
    ('gu',  'Gujarati',  'ગુજરાતી',   false,  6),
    ('ur',  'Urdu',      'اردو',      true,   7),
    ('ta',  'Tamil',     'தமிழ்',     false,  8),
    ('kn',  'Kannada',   'ಕನ್ನಡ',     false,  9),
    ('te',  'Telugu',    'తెలుగు',    false, 10),
    ('ml',  'Malayalam', 'മലയാളം',   false, 11),
    ('pa',  'Punjabi',   'ਪੰਜਾਬੀ',    false, 12),
    ('or',  'Odia',      'ଓଡ଼ିଆ',     false, 13),
    ('as',  'Assamese',  'অসমীয়া',   false, 14);
