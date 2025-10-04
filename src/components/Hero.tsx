import React, { useEffect, useState } from 'react';
import { Language } from '../hooks/useLanguage';
import { translations } from '../translations';

interface HeroProps {
  language: Language;
}

export const Hero: React.FC<HeroProps> = ({ language }) => {
  const [isVisible, setIsVisible] = useState(false);
  const t = translations[language];

  // Smooth scroll to contact section
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative z-10 pt-20 text-center">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
        <div className={`transition-all duration-1000 text-center ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="mb-6">
            <span className="text-purple-400 text-sm md:text-base tracking-[0.3em] font-light text-center">
              {t.hero.tagline}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight text-white mb-6 text-center">
            <span className="block">{t.hero.title1}</span>
            <span 
              className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500"
            >
              {t.hero.title2}
            </span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-2xl leading-relaxed text-center mx-auto">
            {t.hero.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={scrollToContact}
              className="group relative px-8 py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-bold text-sm tracking-widest rounded-full hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10">{t.hero.cta}</span>
            </button>
          </div>
        </div>


      </div>
    </div>
  );
};