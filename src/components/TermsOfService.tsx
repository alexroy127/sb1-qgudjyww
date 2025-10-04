import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Language } from '../hooks/useLanguage';
import { translations } from '../translations';

interface TermsOfServiceProps {
  onHomeClick?: () => void;
  language: Language;
}

export const TermsOfService: React.FC<TermsOfServiceProps> = ({ onHomeClick, language }) => {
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
            <span className="text-sm tracking-wider">{t.terms.backButton}</span>
          </button>

          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
              {t.terms.title.split(' ').slice(0, -1).join(' ')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">{t.terms.title.split(' ').slice(-1)[0]}</span>
            </h1>
            <p className="text-purple-400 text-sm tracking-widest">
              {t.terms.effectiveDate}
            </p>
          </div>

          {/* Content */}
          <div className="space-y-12">
            
            {/* Section 1 */}
            <div className="bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
                {t.terms.sections.acceptance.title}
              </h2>
              <p className="text-gray-300 leading-relaxed">
                {t.terms.sections.acceptance.content}
              </p>
            </div>

            {/* Section 2 */}
            <div className="bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
                {t.terms.sections.services.title}
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>{t.terms.sections.services.content}</p>
                <ul className="space-y-2 ml-4">
                  {t.terms.sections.services.items.map((item, index) => (
                    <li key={index}>• {item}</li>
                  ))}
                </ul>
                <p>{t.terms.sections.services.note}</p>
              </div>
            </div>

            {/* Section 3 */}
            <div className="bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
                {t.terms.sections.use.title}
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>{t.terms.sections.use.content}</p>
                <ul className="space-y-2 ml-4">
                  {t.terms.sections.use.items.map((item, index) => (
                    <li key={index}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Section 4 */}
            <div className="bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
                {t.terms.sections.intellectual.title}
              </h2>
              <p className="text-gray-300 leading-relaxed">
                {t.terms.sections.intellectual.content}
              </p>
            </div>

            {/* Section 5 */}
            <div className="bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
                {t.terms.sections.payment.title}
              </h2>
              <p className="text-gray-300 leading-relaxed">
                {t.terms.sections.payment.content}
              </p>
            </div>

            {/* Section 6 */}
            <div className="bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
                {t.terms.sections.liability.title}
              </h2>
              <p className="text-gray-300 leading-relaxed">
                {t.terms.sections.liability.content}
              </p>
            </div>

            {/* Section 7 */}
            <div className="bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
                {t.terms.sections.warranties.title}
              </h2>
              <p className="text-gray-300 leading-relaxed">
                {t.terms.sections.warranties.content}
              </p>
            </div>

            {/* Section 8 */}
            <div className="bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
                {t.terms.sections.termination.title}
              </h2>
              <p className="text-gray-300 leading-relaxed">
                {t.terms.sections.termination.content}
              </p>
            </div>

            {/* Section 9 */}
            <div className="bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
                {t.terms.sections.governing.title}
              </h2>
              <p className="text-gray-300 leading-relaxed">
                {t.terms.sections.governing.content}
              </p>
            </div>

            {/* Section 10 */}
            <div className="bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
                {t.terms.sections.changes.title}
              </h2>
              <p className="text-gray-300 leading-relaxed">
                {t.terms.sections.changes.content}
              </p>
            </div>

            {/* Section 11 */}
            <div className="bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
                {t.terms.sections.contact.title}
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>{t.terms.sections.contact.content}</p>
                <div className="ml-4">
                  <p><strong className="text-purple-400">{t.terms.sections.contact.email}</strong></p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};