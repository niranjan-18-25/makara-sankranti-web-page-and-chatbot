
import React from 'react';
import { useLanguage } from '../App';

const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(e.target.value as 'en' | 'kn');
  };

  return (
    <header className="bg-orange-400/80 shadow-md backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="text-white">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{t('header.title')}</h1>
            <p className="text-sm md:text-base opacity-90">{t('header.subtitle')}</p>
          </div>
          <div className="flex items-center space-x-6">
            <nav className="hidden md:flex space-x-6 text-white font-medium">
              <a href="#home" className="hover:text-amber-200 transition-colors">{t('header.nav.home')}</a>
              <a href="#videos" className="hover:text-amber-200 transition-colors">{t('header.nav.videos')}</a>
              <a href="#traditions" className="hover:text-amber-200 transition-colors">{t('header.nav.traditions')}</a>
              <a href="#footer" className="hover:text-amber-200 transition-colors">{t('header.nav.contact')}</a>
            </nav>
            <div className="relative">
              <select 
                value={language} 
                onChange={handleLanguageChange} 
                className="bg-white/20 text-white rounded-md py-1 pl-2 pr-8 border border-transparent focus:outline-none focus:ring-2 focus:ring-white appearance-none cursor-pointer"
                aria-label="Select language"
              >
                <option value="en" className="text-black">English</option>
                <option value="kn" className="text-black">ಕನ್ನಡ</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
