import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { strings } from './strings';

const KEY = 'astryx-lang';
const LangContext = createContext(null);

const firstLang = () => {
  const asked = new URLSearchParams(window.location.search).get('lang');
  if (asked === 'el' || asked === 'en') return asked;
  const saved = window.localStorage.getItem(KEY);
  if (saved === 'el' || saved === 'en') return saved;
  return (navigator.languages || [navigator.language]).some(l => l?.toLowerCase().startsWith('el')) ? 'el' : 'en';
};

const lookup = (table, path) => path.split('.').reduce((node, part) => (node == null ? node : node[part]), table);

export function LangProvider({ page, children }) {
  const [lang, setLang] = useState(firstLang);

  useEffect(() => {
    window.localStorage.setItem(KEY, lang);
    document.documentElement.lang = lang;
    document.title = strings[lang].meta[page];
  }, [lang, page]);

  // t('hero.meta', { version: '2.6.0' }) fills {version}. Arrays and objects come back as they are.
  const t = useCallback(
    (path, vars) => {
      const value = lookup(strings[lang], path) ?? lookup(strings.en, path) ?? path;
      if (typeof value !== 'string' || !vars) return value;
      return value.replace(/\{(\w+)\}/g, (_, name) => (vars[name] ?? `{${name}}`));
    },
    [lang]
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
