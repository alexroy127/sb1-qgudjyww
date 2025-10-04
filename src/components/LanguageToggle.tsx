import React from 'react';
import { Globe } from 'lucide-react';
import { Language } from '../hooks/useLanguage';

interface LanguageToggleProps {
  language: Language;
  onToggle: () => void;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({ language, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className="flex items-center space-x-2 px-3 py-2 bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-lg text-white hover:border-purple-500/50 transition-all duration-300 hover:bg-purple-500/10"
      aria-label={`Switch to ${language === 'en' ? 'French' : 'English'}`}
    >
      <Globe className="w-4 h-4" />
      <span className="text-sm font-bold tracking-wider">
        {language === 'en' ? 'FR' : 'EN'}
      </span>
    </button>
  );
};