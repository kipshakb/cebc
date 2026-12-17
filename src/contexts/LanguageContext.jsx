import React, { createContext, useCallback, useEffect, useState, useContext } from 'react';
import { flushSync } from 'react-dom';

const LanguageContext = createContext();
const STORAGE_KEY = 'cebc-language';

const readSaved = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'cn';
  } catch {
    return 'cn';
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(readSaved); // 'cn' or 'en'

  useEffect(() => {
    document.documentElement.lang = language === 'en' ? 'en' : 'zh-CN';
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // хранилище недоступно (приватный режим): язык просто не запомнится
    }
  }, [language]);

  // Смена языка меняет длину всех строк, поэтому старый и новый кадр перетекают один в другой
  const setLanguage = useCallback((next) => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || calm) {
      setLanguageState(next);
      return;
    }
    document.startViewTransition(() => flushSync(() => setLanguageState(next)));
  }, []);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
