import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Language = 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  getText: (en: string, es: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const STORAGE_KEY = 'lw-lang';

const initialLanguage = (): Language => {
  try {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'es' || param === 'en') return param;
    return localStorage.getItem(STORAGE_KEY) === 'es' ? 'es' : 'en';
  } catch {
    return 'en';
  }
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      /* storage unavailable (private mode); the choice just won't persist */
    }
  }, [language]);

  const toggleLanguage = () => setLanguage(language === 'en' ? 'es' : 'en');
  const getText = (en: string, es: string) => (language === 'en' ? en : es);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, getText }}>
      {children}
    </LanguageContext.Provider>
  );
};
