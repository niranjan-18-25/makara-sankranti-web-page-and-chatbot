
import React from 'react';
import { useLanguage } from '../App';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer id="footer" className="bg-orange-500/80 text-white mt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <p className="font-semibold">{t('footer.developedBy')}</p>
        <div className="flex justify-center space-x-6 mt-4">
          <a href="#" className="hover:text-amber-200 transition-colors">{t('footer.youtube')}</a>
          <a href="#" className="hover:text-amber-200 transition-colors">{t('footer.instagram')}</a>
          <a href="#" className="hover:text-amber-200 transition-colors">{t('footer.contact')}</a>
        </div>
        <p className="text-sm mt-6 opacity-80">{t('footer.copyright', { year: new Date().getFullYear() })}</p>
      </div>
    </footer>
  );
};

export default Footer;
