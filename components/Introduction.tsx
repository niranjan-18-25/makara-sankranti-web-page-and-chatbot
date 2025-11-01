
import React from 'react';
import { useLanguage } from '../App';

const Introduction: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="text-center py-12 md:py-20">
      <div className="max-w-3xl mx-auto">
        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
          {t('introduction.p1')}
        </p>
        <div className="bg-amber-100 border-l-4 border-amber-500 text-amber-800 p-4 rounded-r-lg inline-block">
          <p className="text-xl md:text-2xl font-semibold italic">{t('introduction.quote.line')}</p>
          <p className="text-sm md:text-base mt-1">{t('introduction.quote.meaning')}</p>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
