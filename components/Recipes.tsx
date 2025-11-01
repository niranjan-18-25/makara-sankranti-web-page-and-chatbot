
import React, { useState } from 'react';
import { useLanguage } from '../App';

const Recipes: React.FC = () => {
  const [expandedRecipe, setExpandedRecipe] = useState<string | null>(null);
  const { t } = useLanguage();
  const recipes = t('recipes.data');

  const handleToggle = (name: string) => {
    setExpandedRecipe(prev => (prev === name ? null : name));
  };

  return (
    <section id="recipes" className="py-12 md:py-20">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-orange-600 mb-12">{t('recipes.title')}</h2>
        <div className="space-y-10">
          {recipes.map((recipe: any, index: number) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden transition-shadow duration-300">
              <img src={recipe.image} alt={recipe.name} className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-sky-800 mb-2">{recipe.name}</h3>
                <p className="text-gray-600 mb-4">{recipe.description}</p>
                <button
                  onClick={() => handleToggle(recipe.name)}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
                  aria-expanded={expandedRecipe === recipe.name}
                >
                  {expandedRecipe === recipe.name ? t('recipes.hide') : t('recipes.view')}
                   <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ml-2 transform transition-transform duration-300 ${expandedRecipe === recipe.name ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                   </svg>
                </button>
              </div>
              <div
                className={`transition-all duration-700 ease-in-out overflow-hidden ${expandedRecipe === recipe.name ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="px-6 pb-6 border-t border-gray-200 mt-4 pt-4">
                  <h4 className="text-lg font-semibold text-orange-700 mb-2">{t('recipes.ingredients')}</h4>
                  <ul className="list-disc list-inside text-gray-600 mb-4 space-y-1">
                    {recipe.ingredients.map((ing: string, i: number) => <li key={i}>{ing}</li>)}
                  </ul>

                  <h4 className="text-lg font-semibold text-orange-700 mb-2">{t('recipes.instructions')}</h4>
                  <ol className="list-decimal list-inside text-gray-600 space-y-2">
                    {recipe.instructions.map((step: string, i: number) => <li key={i}>{step}</li>)}
                  </ol>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Recipes;
