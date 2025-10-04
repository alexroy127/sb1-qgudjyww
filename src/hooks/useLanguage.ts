import { useState, useEffect } from 'react';

export type Language = 'en' | 'fr';

export const useLanguage = () => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('rm12-language');
    return (saved as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('rm12-language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'fr' : 'en');
  };

  return { language, setLanguage, toggleLanguage };
};