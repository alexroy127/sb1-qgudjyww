import React from 'react';
import { useState } from 'react';
import { useLanguage } from './hooks/useLanguage';
import { ParticleBackground } from './components/ParticleBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { Results } from './components/Results';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { TermsOfService } from './components/TermsOfService';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'privacy' | 'terms'>('home');
  const { language, toggleLanguage } = useLanguage();

  const handlePrivacyClick = () => {
    setCurrentPage('privacy');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTermsClick = () => {
    setCurrentPage('terms');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHomeClick = () => {
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (currentPage === 'privacy') {
    return (
      <div className={`bg-black min-h-screen relative overflow-hidden transition-transform duration-300 ease-in-out md:transform-none`}>
        <ParticleBackground />
        <Navbar onHomeClick={handleHomeClick} language={language} onLanguageToggle={toggleLanguage} />
        <PrivacyPolicy onHomeClick={handleHomeClick} language={language} />
        <Footer onPrivacyClick={handlePrivacyClick} onTermsClick={handleTermsClick} language={language} />
        
        {/* Gradient overlay for depth */}
        <div className="fixed inset-0 bg-gradient-radial from-transparent via-black/5 to-black/20 pointer-events-none z-5"></div>
      </div>
    );
  }

  if (currentPage === 'terms') {
    return (
      <div className={`bg-black min-h-screen relative overflow-hidden transition-transform duration-300 ease-in-out md:transform-none`}>
        <ParticleBackground />
        <Navbar onHomeClick={handleHomeClick} language={language} onLanguageToggle={toggleLanguage} />
        <TermsOfService onHomeClick={handleHomeClick} language={language} />
        <Footer onPrivacyClick={handlePrivacyClick} onTermsClick={handleTermsClick} language={language} />
        
        {/* Gradient overlay for depth */}
        <div className="fixed inset-0 bg-gradient-radial from-transparent via-black/5 to-black/20 pointer-events-none z-5"></div>
      </div>
    );
  }

  return (
    <div className={`bg-black min-h-screen relative overflow-hidden transition-transform duration-300 ease-in-out md:transform-none`}>
      <ParticleBackground />
      <Navbar onHomeClick={handleHomeClick} language={language} onLanguageToggle={toggleLanguage} />
      <Hero language={language} />
      <Services language={language} />
      <Process language={language} />
      <Results language={language} />
      <Contact language={language} />
      <Footer onPrivacyClick={handlePrivacyClick} onTermsClick={handleTermsClick} language={language} />
      
      {/* Gradient overlay for depth */}
      <div className="fixed inset-0 bg-gradient-radial from-transparent via-black/5 to-black/20 pointer-events-none z-5"></div>
    </div>
  );
}

export default App;