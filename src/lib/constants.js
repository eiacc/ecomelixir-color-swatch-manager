// Dynamic native language management
// Note: Intl.supportedValuesOf('language') is not currently supported in most browsers.
// We use a comprehensive curated list of common global language codes instead.
const COMMON_LANGS = [
  'aa', 'af', 'am', 'ar', 'as', 'ay', 'az', 'be', 'bg', 'bh', 'bi', 'bn', 'bo', 'br', 'ca', 'co', 'cs', 'cy', 'da', 'de',
  'dz', 'el', 'en', 'eo', 'es', 'et', 'eu', 'fa', 'fi', 'fj', 'fo', 'fr', 'fy', 'ga', 'gd', 'gl', 'gn', 'gu', 'ha', 'hi',
  'hr', 'hu', 'hy', 'ia', 'id', 'ie', 'ik', 'is', 'it', 'iu', 'iw', 'ja', 'jw', 'ka', 'kk', 'kl', 'km', 'kn', 'ko', 'ks',
  'ku', 'ky', 'la', 'ln', 'lo', 'lt', 'lv', 'mg', 'mi', 'mk', 'ml', 'mn', 'mo', 'mr', 'ms', 'mt', 'my', 'na', 'ne', 'nl',
  'no', 'oc', 'om', 'or', 'pa', 'pl', 'ps', 'pt', 'qu', 'rm', 'rn', 'ro', 'ru', 'rw', 'sa', 'sd', 'sg', 'sh', 'si', 'sk',
  'sl', 'sm', 'sn', 'so', 'sq', 'sr', 'ss', 'st', 'su', 'sv', 'sw', 'ta', 'te', 'tg', 'th', 'ti', 'tk', 'tl', 'tn', 'to',
  'tr', 'ts', 'tt', 'tw', 'ug', 'uk', 'ur', 'uz', 'vi', 'vo', 'wo', 'xh', 'yi', 'yo', 'za', 'zh', 'zu'
];

const POPULAR_LANGS = ['en', 'de', 'it', 'es', 'fr', 'pt', 'ja', 'zh', 'ko'];

// DisplayNames instance for high-performance naming
const displayNames = new Intl.DisplayNames(['en'], { type: 'language' });

export const ISO_LANGUAGES = COMMON_LANGS.map(langCode => {
  let label = langCode;
  try {
    label = displayNames.of(langCode);
  } catch (e) {
    // Fallback if DisplayNames fails for a specific code
  }

  return {
    id: langCode,
    text: `${label} (${langCode})`,
    label: label,
    countryCode: langCode.toUpperCase(),
    languageCode: langCode.toUpperCase(),
    language: label,
    tag: langCode,
    isPopular: POPULAR_LANGS.includes(langCode)
  };
}).sort((a, b) => a.label.localeCompare(b.label));