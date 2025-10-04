import React from 'react';
import { Language } from '../hooks/useLanguage';
import { translations } from '../translations';

interface FooterProps {
  onPrivacyClick?: () => void;
  onTermsClick?: () => void;
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({ onPrivacyClick, onTermsClick, language }) => {
  const t = translations[language];

  return (
    <footer className="relative z-50 py-12 px-6 border-t border-purple-500/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="text-white font-bold text-2xl tracking-wider mb-4">RM12</div>
            <p className="text-gray-400 text-sm leading-relaxed">
              {t.footer.description}
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold text-sm tracking-widest mb-4">{t.footer.services.title}</h4>
            <div className="space-y-2">
              <a href="#services" className="block text-gray-400 text-sm hover:text-purple-400 transition-colors duration-300">{t.footer.services.leadCapture}</a>
              <a href="#services" className="block text-gray-400 text-sm hover:text-purple-400 transition-colors duration-300">{t.footer.services.support}</a>
              <a href="#services" className="block text-gray-400 text-sm hover:text-purple-400 transition-colors duration-300">{t.footer.services.appointment}</a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold text-sm tracking-widest mb-4">{t.footer.company.title}</h4>
            <div className="space-y-2">
              <a href="#process" className="block text-gray-400 text-sm hover:text-purple-400 transition-colors duration-300">{t.footer.company.process}</a>
              <a href="#contact" className="block text-gray-400 text-sm hover:text-purple-400 transition-colors duration-300">{t.footer.company.contact}</a>
              <div className="flex flex-col items-center space-y-2">
                <button 
                  onClick={onPrivacyClick}
                  className="text-gray-400 text-sm hover:text-purple-400 transition-colors duration-300 text-center"
                >
                  {t.footer.company.privacy}
                </button>
                <button 
                  onClick={onTermsClick}
                  className="text-gray-400 text-sm hover:text-purple-400 transition-colors duration-300 text-center"
                >
                  {t.footer.company.terms}
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-purple-500/20 pt-8 text-center">
          <p className="text-gray-500 text-xs tracking-wider">
            {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};