// Language list and the one small helper behind useT().
// Every visible string is written in all three languages at its call site:
// t('Uzbekistan text', 'Russian text', 'English text').
export const LANGS = [
  { code: 'uz', label: "O'zbekcha", short: 'UZ' },
  { code: 'ru', label: 'Русский', short: 'RU' },
  { code: 'en', label: 'English', short: 'EN' },
]

export function pick(lang, uz, ru, en) {
  return ({ uz, ru, en })[lang] ?? uz
}

export function pickFrom(lang, value, fallback = 'uz') {
  if (!value) return ''
  return value[lang] ?? value[fallback] ?? ''
}
