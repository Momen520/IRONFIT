
import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Search, Globe } from 'lucide-react';
import { APP_LOGO_URL } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

interface NavbarProps {
  cartItemCount: number;
  onCartClick: () => void;
  onNavigate: (page: 'home' | 'shop') => void;
  onAdminAccess: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartItemCount, onCartClick, onNavigate, onAdminAccess }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const { t, language, setLanguage } = useLanguage();
  
  // Secret Admin Logic
  const [clickCount, setClickCount] = useState(0);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  const handleLogoClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    
    if (newCount === 10) {
      onAdminAccess();
      setClickCount(0); // Reset after trigger
    }

    // Reset counter if no clicks for 3 seconds to avoid accidental triggering over long sessions
    setTimeout(() => {
        setClickCount(0);
    }, 3000);
    
    // Also navigate home
    onNavigate('home');
  };

  return (
    <nav className="sticky top-0 z-50 bg-black/95 border-b border-yellow-600/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo with Secret Click Handler */}
          <div className="flex-shrink-0 flex items-center cursor-pointer select-none" onClick={handleLogoClick}>
            <img className="h-16 w-auto object-contain" src={APP_LOGO_URL} alt="IronFit Logo" />
            <span className="ms-2 text-3xl font-bold text-white tracking-widest hidden sm:block" style={{ fontFamily: 'Teko' }}>
              IRON<span className="text-yellow-500">FIT</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ms-10 flex items-baseline space-x-8 rtl:space-x-reverse">
              <button onClick={() => onNavigate('home')} className="text-white hover:text-yellow-400 px-3 py-2 rounded-md text-lg font-medium transition-colors">{t('navbar.home')}</button>
              <button onClick={() => onNavigate('shop')} className="text-white hover:text-yellow-400 px-3 py-2 rounded-md text-lg font-medium transition-colors">{t('navbar.shop')}</button>
              <button className="text-gray-400 hover:text-yellow-400 px-3 py-2 rounded-md text-lg font-medium transition-colors cursor-not-allowed">{t('navbar.about')}</button>
            </div>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <button onClick={toggleLanguage} className="p-2 text-white hover:text-yellow-400 transition-colors flex items-center gap-1 font-['Teko'] text-xl uppercase">
              <Globe className="h-5 w-5" />
              <span>{language === 'en' ? 'AR' : 'EN'}</span>
            </button>
            <button className="p-2 text-gray-400 hover:text-yellow-400 transition-colors">
              <Search className="h-6 w-6" />
            </button>
            <button 
              onClick={onCartClick}
              className="p-2 text-white hover:text-yellow-400 transition-colors relative"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartItemCount > 0 && (
                <span className="absolute top-0 -right-1 rtl:-left-1 rtl:right-auto inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-black transform translate-x-1/4 -translate-y-1/4 bg-yellow-500 rounded-full">
                  {cartItemCount}
                </span>
              )}
            </button>
            
            {/* Mobile menu button */}
            <div className="-me-2 flex md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-zinc-900 border-b border-yellow-600/30">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <button onClick={() => { onNavigate('home'); setIsMenuOpen(false); }} className="text-white hover:text-yellow-400 block px-3 py-2 rounded-md text-base font-medium w-full text-start">{t('navbar.home')}</button>
            <button onClick={() => { onNavigate('shop'); setIsMenuOpen(false); }} className="text-white hover:text-yellow-400 block px-3 py-2 rounded-md text-base font-medium w-full text-start">{t('navbar.shop')}</button>
          </div>
        </div>
      )}
    </nav>
  );
};
