import { ru } from './ru';

/** The language the learner already speaks. Uzbek is the source text, so its strings are also the keys. */
export type Language = 'uz' | 'ru';

let current: Language = 'uz';

/** The app remounts its screens when the language changes, so a plain variable is enough here. */
export function applyLanguage(language: Language) {
  current = language;
}

export function t(text: string, values?: Record<string, string | number>) {
  const translated = current === 'ru' ? ru[text] ?? text : text;
  return values ? translated.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name] ?? '')) : translated;
}
