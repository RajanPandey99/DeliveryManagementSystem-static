import React from 'react';
import { LanguageProvider, useLanguage } from './shared/context/LanguageContext';
import { DeliveryManagementPage } from './features/delivery-management';
import { Globe } from 'lucide-react';

const LanguageToggle: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  return (
    <button
      type="button"
      onClick={() => setLanguage(language === 'hi' ? 'en' : 'hi')}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black bg-white hover:bg-slate-50 text-[#0a4b8f] border border-slate-300 shadow-sm transition-all"
    >
      <Globe className="w-3.5 h-3.5" />
      <span>{language === 'hi' ? 'English' : 'हिन्दी'}</span>
    </button>
  );
};

export const AppContent: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#f4f7f4]">
      {/* Top Bar with Brand & Language Toggle */}
      <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-3 sticky top-0 z-30 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-1 rounded-full text-xs font-black bg-sky-100 text-[#0a4b8f] border border-sky-200">
            MPFSTS
          </span>
          <div className="leading-tight">
            <h1 className="text-sm sm:text-base font-extrabold text-slate-900 m-0">
              सामग्री वितरण प्रबंधन प्रणाली (DMS)
            </h1>
            <p className="text-[11px] text-slate-500 font-semibold m-0 hidden sm:block">
              उद्यानिकी एवं खाद्य प्रसंस्करण विभाग, मध्य प्रदेश
            </p>
          </div>
        </div>
        <LanguageToggle />
      </header>

      {/* Main Delivery Management Feature Page */}
      <main className="flex-1">
        <DeliveryManagementPage />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 px-6 text-center text-xs text-slate-500 font-medium">
        © 2026 उद्यानिकी एवं खाद्य प्रसंस्करण विभाग, मध्य प्रदेश शासन (MPFSTS Portal). All rights reserved.
      </footer>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;
