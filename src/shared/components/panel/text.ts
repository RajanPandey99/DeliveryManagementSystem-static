import { useLanguage } from '../../context/LanguageContext';

/**
 * Display text for panel components. A plain string renders the same in both languages
 * (registration numbers, amounts, names); a `{ hi, en }` pair follows the language toggle.
 */
export type Text = string | { hi: string; en: string };

export const bi = (hi: string, en: string): Text => ({ hi, en });

/** The string for one language, for building a new bilingual message from existing text. */
export const inLang = (value: Text, lang: 'hi' | 'en'): string =>
  typeof value === 'string' ? value : value[lang];

/** Returns a resolver that turns a `Text` into the string for the current language. */
export const useText = () => {
  const { t } = useLanguage();
  return (value?: Text | null): string => {
    if (value == null) return '';
    return typeof value === 'string' ? value : t(value.hi, value.en);
  };
};
