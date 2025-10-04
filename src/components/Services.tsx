import React from 'react';
import { Users, Headphones, Calendar } from 'lucide-react';
import { Language } from '../hooks/useLanguage';
import { translations } from '../translations';

interface ServicesProps {
  language: Language;
}

export const Services: React.FC<ServicesProps> = ({ language }) => {
  const t = translations[language];
  
  const services = [
    {
      icon: Users,
      title: t.services.leadCapture.title,
      description: t.services.leadCapture.description,
      features: t.services.leadCapture.features
    },
    {
      icon: Headphones,
      title: t.services.support.title,
      description: t.services.support.description,
      features: t.services.support.features
    },
    {
      icon: Calendar,
      title: t.services.appointment.title,
      description: t.services.appointment.description,
      features: t.services.appointment.features
    }
  ];

  return (
    <section id="services" className="py-20 px-6 relative z-10 text-center">
      <div className="max-w-7xl mx-auto text-center">
        <div className="text-center mb-16 flex flex-col items-center">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight text-center">
            {t.services.title.split(' ')[0]} <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">{t.services.title.split(' ').slice(1).join(' ')}</span>
          </h2>
          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto text-center">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group relative bg-black/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105 text-center"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 via-pink-600/5 to-blue-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10 text-center">
                <div className="mb-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-white font-bold text-xl mb-3 tracking-wide text-center">{service.title}</h3>
                  <p className="text-gray-300 mb-6 leading-relaxed text-center">{service.description}</p>
                </div>

                <div className="space-y-2 text-center">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center justify-center space-x-3">
                      <div className="w-2 h-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex-shrink-0"></div>
                      <span className="text-gray-400 text-sm text-center">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};