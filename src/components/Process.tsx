import React from 'react';
import { Search, Plug, Bot, TrendingUp } from 'lucide-react';
import { Language } from '../hooks/useLanguage';
import { translations } from '../translations';

interface ProcessProps {
  language: Language;
}

export const Process: React.FC<ProcessProps> = ({ language }) => {
  const t = translations[language];
  
  const steps = [
    {
      icon: Search,
      number: '01',
      title: t.process.steps.discover.title,
      description: t.process.steps.discover.description
    },
    {
      icon: Plug,
      number: '02',
      title: t.process.steps.integrate.title,
      description: t.process.steps.integrate.description
    },
    {
      icon: Bot,
      number: '03',
      title: t.process.steps.automate.title,
      description: t.process.steps.automate.description
    },
    {
      icon: TrendingUp,
      number: '04',
      title: t.process.steps.optimize.title,
      description: t.process.steps.optimize.description
    }
  ];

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

  return (
    <section id="process" className="py-20 px-6 relative z-10 text-center">
      <div className="max-w-7xl mx-auto text-center">
        <div className="text-center mb-16 flex flex-col items-center">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight text-center">
            {t.process.title.split(' ')[0]} <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">{t.process.title.split(' ').slice(1).join(' ')}</span>
          </h2>
          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto text-center">
            {t.process.subtitle}
          </p>
        </div>

        <div className="flex flex-col items-center justify-center text-center">
          <div className="space-y-8 max-w-4xl">
            {steps.map((step, index) => (
              <div key={index} className="group relative text-center">
                <div className="flex flex-col items-center text-center space-y-4 md:flex-row md:items-start md:space-x-6 md:space-y-0 md:text-left">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto">
                      <step.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  
                  <div className="flex-1 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start space-x-4 mb-3">
                      <span className="text-purple-400 font-bold text-sm tracking-widest text-center">{step.number}</span>
                    </div>
                    <h3 className="text-white font-bold text-xl mb-3 tracking-wide text-center md:text-left">{step.title}</h3>
                    <p className="text-gray-300 leading-relaxed text-center md:text-left">{step.description}</p>
                  </div>
                </div>
                
              </div>
            ))}
          </div>

          <div className="relative text-center mt-12">
                <button 
                  onClick={scrollToContact}
                  className="px-8 py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-bold text-sm tracking-widest rounded-full hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 mx-auto"
                >
                  {t.process.cta}
                </button>
          </div>
        </div>
      </div>
    </section>
  );
};