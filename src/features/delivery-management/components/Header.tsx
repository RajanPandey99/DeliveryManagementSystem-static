import React from 'react';
import { Menu, X, Globe, RotateCcw, Printer } from 'lucide-react';

interface HeaderProps {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  language: 'hi' | 'en';
  onToggleLanguage: () => void;
  onResetData: () => void;
  onPrint: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isSidebarOpen,
  onToggleSidebar,
  language,
  onToggleLanguage,
  onResetData,
  onPrint,
}) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs px-4 sm:px-6 py-2.5 flex items-center justify-between h-[57px]">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-700 transition cursor-pointer lg:hidden"
          aria-label="Toggle Navigation Sidebar"
        >
          {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#0a4b8f] text-white flex items-center justify-center font-black text-xs tracking-wider shadow-xs">
            MP
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-black text-slate-900 m-0 leading-tight">
                {language === 'hi'
                  ? 'सामग्री वितरण प्रबंधन प्रणाली (DMS)'
                  : 'Delivery Management System (DMS)'}
              </h1>
              <span className="hidden sm:inline-block text-[10px] font-black px-2 py-0.2 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                PROTOTYPE
              </span>
            </div>
            <p className="text-[10.5px] text-slate-500 font-semibold m-0 leading-tight">
              {language === 'hi'
                ? 'उद्यानिकी एवं खाद्य प्रसंस्करण विभाग, मध्य प्रदेश शासन (MPFSTS)'
                : 'Dept. of Horticulture & Food Processing, Govt. of MP (MPFSTS)'}
            </p>
          </div>
        </div>
      </div>

      {/* Right Utility Buttons */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        <button
          type="button"
          onClick={onResetData}
          title={language === 'hi' ? 'डेमो डेटा रीसेट करें' : 'Reset Mock Demo'}
          className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{language === 'hi' ? 'रीसेट डेटा' : 'Reset'}</span>
        </button>

        <button
          type="button"
          onClick={onPrint}
          title={language === 'hi' ? 'प्रिंट करें' : 'Print View'}
          className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>{language === 'hi' ? 'प्रिंट' : 'Print'}</span>
        </button>

        <button
          type="button"
          onClick={onToggleLanguage}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black bg-sky-50 text-[#0a4b8f] hover:bg-sky-100 border border-sky-200 transition cursor-pointer shadow-xs"
        >
          <Globe className="w-3.5 h-3.5" />
          <span>{language === 'hi' ? 'English' : 'हिन्दी'}</span>
        </button>
      </div>
    </header>
  );
};
