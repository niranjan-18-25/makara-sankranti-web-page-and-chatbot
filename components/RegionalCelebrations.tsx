
import React, { useState } from 'react';
import { useLanguage } from '../App';

const RegionalCelebrations: React.FC = () => {
    const [expandedRegion, setExpandedRegion] = useState<string | null>(null);
    const { t } = useLanguage();
    const celebrations = t('traditions.celebrations');

    const handleToggle = (region: string) => {
        setExpandedRegion(prev => (prev === region ? null : region));
    };

  return (
    <section id="traditions" className="py-12 md:py-20">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-orange-600 mb-12">{t('traditions.title')}</h2>
        <div className="space-y-6">
          {celebrations.map((item: any, index: number) => (
            <div key={index} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
              <div 
                className="flex flex-col sm:flex-row items-center gap-6 p-6 cursor-pointer"
                onClick={() => handleToggle(item.region)}
                aria-expanded={expandedRegion === item.region}
                aria-controls={`details-${index}`}
              >
                <div className="text-5xl">{item.icon}</div>
                <div className="text-center sm:text-left flex-grow">
                  <h3 className="text-xl font-bold text-sky-800">{item.region}</h3>
                  <p className="mt-1 text-gray-600">{item.description}</p>
                </div>
                <div className={`transform transition-transform duration-300 ${expandedRegion === item.region ? 'rotate-180' : ''}`}>
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-sky-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                   </svg>
                </div>
              </div>
              <div
                id={`details-${index}`}
                className={`transition-all duration-500 ease-in-out ${expandedRegion === item.region ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}
              >
                {item.details && (
                  <div className="px-6 pb-6 pt-2 border-t border-gray-200">
                      <h4 className="text-lg font-semibold text-orange-700 mt-4 mb-2">{t('traditions.history')}</h4>
                      <p className="text-gray-600 mb-4">{item.details.history}</p>
                      <h4 className="text-lg font-semibold text-orange-700 mb-2">{t('traditions.style')}</h4>
                      <p className="text-gray-600 mb-4">{item.details.celebrationStyle}</p>
                      <h4 className="text-lg font-semibold text-orange-700 mb-2">{t('traditions.significance')}</h4>
                      <p className="text-gray-600">{item.details.significance}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RegionalCelebrations;
