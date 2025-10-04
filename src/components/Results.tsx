import React from 'react';
import { TrendingUp, Clock, DollarSign, Users } from 'lucide-react';
import { Language } from '../hooks/useLanguage';
import { translations } from '../translations';

interface ResultsProps {
  language: Language;
}

export const Results: React.FC<ResultsProps> = ({ language }) => {
  const t = translations[language];
  
  const stats = [
    {
      icon: TrendingUp,
      value: '300%',
      label: t.results.stats.roi.label,
      description: t.results.stats.roi.description
    },
    {
      icon: Clock,
      value: '40hrs',
      label: t.results.stats.time.label,
      description: t.results.stats.time.description
    },
    {
      icon: DollarSign,
      value: '$2.5M',
      label: t.results.stats.savings.label,
      description: t.results.stats.savings.description
    },
    {
      icon: Users,
      value: '50+',
      label: t.results.stats.businesses.label,
      description: t.results.stats.businesses.description
    }
  ];

  return (
    <section id="results" className="py-20 px-6 relative z-10 text-center">
      <div className="max-w-7xl mx-auto text-center">
        <div className="text-center mb-16 flex flex-col items-center">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight text-center">
            {t.results.title.split(' ')[0]} <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">{t.results.title.split(' ').slice(1).join(' ')}</span>
          </h2>
          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto text-center">
            {t.results.subtitle}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="group relative bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 text-center hover:border-purple-500/50 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 via-pink-600/5 to-blue-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-black text-white mb-2 text-center">{stat.value}</div>
                <div className="text-purple-400 font-bold text-sm tracking-widest mb-3 text-center">{stat.label}</div>
                <p className="text-gray-400 text-sm leading-relaxed text-center">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};