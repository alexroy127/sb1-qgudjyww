import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LanguageToggle } from './LanguageToggle';
import { Language } from '../hooks/useLanguage';
import { translations } from '../translations';

interface NavbarProps {
  onHomeClick?: () => void;
  language: Language;
  onLanguageToggle: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onHomeClick, language, onLanguageToggle }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = translations[language];

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
    // Close mobile menu after navigation
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <button 
            onClick={onHomeClick}
            className="text-white font-bold text-2xl tracking-wider hover:text-purple-400 transition-colors duration-300"
          >
            RM12
          </button>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('services')} className="text-white hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-pink-500 hover:via-purple-500 hover:to-blue-500 transition-all duration-300 text-sm tracking-wider">{t.nav.services}</button>
            <button onClick={() => scrollToSection('process')} className="text-white hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-pink-500 hover:via-purple-500 hover:to-blue-500 transition-all duration-300 text-sm tracking-wider">{t.nav.process}</button>
            <button onClick={() => scrollToSection('results')} className="text-white hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-pink-500 hover:via-purple-500 hover:to-blue-500 transition-all duration-300 text-sm tracking-wider">{t.nav.results}</button>
            <button onClick={() => scrollToSection('contact')} className="text-white hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-pink-500 hover:via-purple-500 hover:to-blue-500 transition-all duration-300 text-sm tracking-wider">{t.nav.contact}</button>
            <LanguageToggle language={language} onToggle={onLanguageToggle} />
          </div>

          {/* Mobile Controls */}
          <div className="md:hidden flex items-center space-x-3">
            <LanguageToggle language={language} onToggle={onLanguageToggle} />
            <button
              onClick={toggleMobileMenu}
              className="text-white hover:text-purple-400 transition-colors duration-300 p-2"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Side Menu Overlay */}
      <div className={`fixed inset-0 z-40 md:hidden transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        
        {/* Side Menu Panel */}
        <div className={`absolute top-0 right-0 h-full w-80 max-w-[85vw] bg-black border-l border-purple-500/20 transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col h-full pt-20 px-8">
            {/* Navigation Links */}
            <div className="flex flex-col space-y-8">
              <button
                onClick={() => scrollToSection('services')}
                className="text-white text-xl font-bold tracking-wider text-left py-4 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-pink-500 hover:via-purple-500 hover:to-blue-500 transition-all duration-300"
              >
                {t.nav.services}
              </button>
              <button
                onClick={() => scrollToSection('process')}
                className="text-white text-xl font-bold tracking-wider text-left py-4 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-pink-500 hover:via-purple-500 hover:to-blue-500 transition-all duration-300"
              >
                {t.nav.process}
              </button>
              <button
                onClick={() => scrollToSection('results')}
                className="text-white text-xl font-bold tracking-wider text-left py-4 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-pink-500 hover:via-purple-500 hover:to-blue-500 transition-all duration-300"
              >
                {t.nav.results}
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-white text-xl font-bold tracking-wider text-left py-4 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-pink-500 hover:via-purple-500 hover:to-blue-500 transition-all duration-300"
              >
                {t.nav.contact}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Page Content Shift */}
      <div className={`md:hidden transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? '-translate-x-8' : 'translate-x-0'}`}>
        {/* This div will contain the page content and shift it slightly when menu is open */}
      </div>
    </>
  );
};