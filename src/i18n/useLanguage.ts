import { useParams } from 'react-router';
import { en, type TextKey } from './en';
import { ta } from './ta';
import type { Language, LocalizedText } from './types';

const dictionaries = { en, ta };

/** The language comes from the address: /en/... or /ta/... */
export function useLanguage() {
  const params = useParams();
  const language: Language = params.language === 'ta' ? 'ta' : 'en';

  return {
    language,
    t: (key: TextKey) => dictionaries[language][key],
    pick: (text: LocalizedText) => text[language],
    link: (page = '') => `/${language}${page ? `/${page}` : ''}`,
    formatDate: (isoDate: string) =>
      new Date(isoDate).toLocaleDateString(`${language}-IN`, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      }),
  };
}
