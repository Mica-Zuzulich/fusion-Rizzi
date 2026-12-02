import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ui } from '../data/ui';

export const LANGS = ['es', 'en'];
const STORAGE_KEY = 'rizzi-lang';

const LanguageContext = createContext({ lang: 'es', setLang: () => {}, t: ui.es });

const detectLang = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch {
    // localStorage no disponible: se usa el idioma del navegador
  }
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'es';
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(detectLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = ui[lang].meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', ui[lang].meta.description);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // se ignora: la preferencia simplemente no se persiste
    }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: ui[lang] }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLang = () => useContext(LanguageContext);
