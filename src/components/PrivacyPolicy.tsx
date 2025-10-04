import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Language } from '../hooks/useLanguage';
import { translations } from '../translations';

interface PrivacyPolicyProps {
  onHomeClick?: () => void;
  language: Language;
}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onHomeClick, language }) => {
  const [isVisible, setIsVisible] = useState(false);
  const t = translations[language];

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  const handleBackToHome = () => {
    if (onHomeClick) {
      onHomeClick();
    }
  };

  return (
    <div className="min-h-screen bg-black relative z-10 pt-24 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          
          {/* Back Button */}
          <button 
            onClick={handleBackToHome}
            className="group flex items-center space-x-2 text-purple-400 hover:text-white transition-colors duration-300 mb-8"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
            <span className="text-sm tracking-wider">{t.privacy.backButton}</span>
          </button>

          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
              {t.privacy.title.split(' ')[0]} <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">{t.privacy.title.split(' ').slice(1).join(' ')}</span>
            </h1>
            <p className="text-purple-400 text-sm tracking-widest">
              {t.privacy.effectiveDate}
            </p>
          </div>

          {/* Content */}
          <div className="space-y-12">
            
            {/* Introduction */}
            <div className="bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <p className="text-gray-300 text-lg leading-relaxed">
                {t.privacy.sections.intro}
              </p>
            </div>

            {/* Section 1 */}
            <div className="bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
                {t.privacy.sections.infoCollected.title}
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>{t.privacy.sections.infoCollected.content}</p>
                <div className="space-y-3 ml-4">
                  <p><strong className="text-purple-400">{t.privacy.sections.infoCollected.personal.split(':')[0]}:</strong> {t.privacy.sections.infoCollected.personal.split(':')[1]}</p>
                  <p><strong className="text-purple-400">{t.privacy.sections.infoCollected.usage.split(':')[0]}:</strong> {t.privacy.sections.infoCollected.usage.split(':')[1]}</p>
                  <p><strong className="text-purple-400">{t.privacy.sections.infoCollected.cookies.split(':')[0]}:</strong> {t.privacy.sections.infoCollected.cookies.split(':')[1]}</p>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
                {t.privacy.sections.howWeUse.title}
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>{t.privacy.sections.howWeUse.content}</p>
                <ul className="space-y-2 ml-4">
                  {t.privacy.sections.howWeUse.items.map((item, index) => (
                    <li key={index}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div className="bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
                {t.privacy.sections.sharing.title}
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>{t.privacy.sections.sharing.content}</p>
                <div className="space-y-3 ml-4">
                  <p><strong className="text-purple-400">{t.privacy.sections.sharing.providers.split(' ')[0]} {t.privacy.sections.sharing.providers.split(' ')[1]}</strong> {t.privacy.sections.sharing.providers.split(' ').slice(2).join(' ')}</p>
                  <p><strong className="text-purple-400">{t.privacy.sections.sharing.legal.split(' ')[0]} {t.privacy.sections.sharing.legal.split(' ')[1]}</strong> {t.privacy.sections.sharing.legal.split(' ').slice(2).join(' ')}</p>
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
                {t.privacy.sections.security.title}
              </h2>
              <p className="text-gray-300">
                {t.privacy.sections.security.content}
              </p>
            </div>

            {/* Section 5 */}
            <div className="bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
                {t.privacy.sections.rights.title}
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>{t.privacy.sections.rights.content}</p>
                <ul className="space-y-2 ml-4">
                  {t.privacy.sections.rights.items.map((item, index) => (
                    <li key={index}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Section 6 */}
            <div className="bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
                {t.privacy.sections.thirdParty.title}
              </h2>
              <p className="text-gray-300">
                {t.privacy.sections.thirdParty.content}
              </p>
            </div>

            {/* Section 7 */}
            <div className="bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
                {t.privacy.sections.updates.title}
              </h2>
              <p className="text-gray-300">
                {t.privacy.sections.updates.content}
              </p>
            </div>

            {/* Section 8 */}
            <div className="bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
               {t.privacy.sections.contact.title}
              </h2>
              <div className="space-y-4 text-gray-300">
               <p>{t.privacy.sections.contact.content}</p>
                <div className="space-y-2 ml-4">
                 <p><strong className="text-purple-400">{t.privacy.sections.contact.company}</strong></p>
                 <p><strong className="text-purple-400">{t.privacy.sections.contact.email}</strong></p>
                 <p><strong className="text-purple-400">{t.privacy.sections.contact.location}</strong></p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};