
import React, { createContext, useState, useContext, ReactNode } from 'react';
import Header from './components/Header';
import Introduction from './components/Introduction';
import VideoGallery from './components/VideoGallery';
import RegionalCelebrations from './components/RegionalCelebrations';
import Recipes from './components/Recipes';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import { translations } from './types';

// 1. Define types and context
type Language = 'en' | 'kn';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, options?: { [key: string]: string | number }) => any;
}

// Create a context with a default value
export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// 2. Create a provider component
// FIX: Refactored LanguageProvider's signature to use a standard interface and React.FC, resolving a TypeScript error about the missing 'children' prop.
interface LanguageProviderProps {
  children: ReactNode;
}
const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string, options?: { [key: string]: string | number }) => {
    const keys = key.split('.');
    let result = (translations as any)[language];
    try {
      for (const k of keys) {
        result = result[k];
      }
      if (typeof result === 'string' && options) {
        return result.replace(/{{(\w+)}}/g, (_, key) => options[key]?.toString() || '');
      }
      return result || key; // Fallback to key if not found
    } catch (e) {
      // Attempt fallback to English for robustness
      try {
        let fallbackResult = (translations as any)['en'];
        for (const k of keys) {
          fallbackResult = fallbackResult[k];
        }
        return fallbackResult || key;
      } catch (fallbackError) {
        return key;
      }
    }
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// 3. Create a custom hook for easy consumption
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// 4. Main App content component
const AppContent: React.FC = () => {
  return (
    <div className="bg-white min-h-screen text-gray-800 font-sans relative">
      <div 
        className="absolute inset-0 opacity-10 overflow-hidden"
        style={{ zIndex: 0 }}
      >
         <iframe
          src="https://www.youtube.com/embed/hENx1wwzjWQ?autoplay=1&mute=1&loop=1&playlist=hENx1wwzjWQ&controls=0&showinfo=0&autohide=1&modestbranding=1&rel=0"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
          title="background-video"
          className="absolute top-1/2 left-1/2 w-auto min-w-full min-h-full max-w-none transform -translate-x-1/2 -translate-y-1/2"
          style={{ pointerEvents: 'none' }}
        ></iframe>
      </div>
      <div className="relative z-10 bg-gradient-to-b from-sky-100/70 via-amber-50/70 to-orange-100/70">
        <Header />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Introduction />
          <VideoGallery />
          <RegionalCelebrations />
          <Recipes />
        </main>
        <Footer />
      </div>
      <Chatbot />
    </div>
  );
};

// 5. Root App component that includes the provider
const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};


export default App;