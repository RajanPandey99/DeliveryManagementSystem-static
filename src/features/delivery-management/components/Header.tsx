import React from 'react';
import { Menu, X, Globe, RotateCcw, Printer } from 'lucide-react';

interface HeaderProps {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  language: 'hi' | 'en';
  onToggleLanguage: () => void;
  onResetData: () => void;
  onPrint: () => void;
  currentLoginName?: string;
}

export const Header: React.FC<HeaderProps> = ({
  isSidebarOpen,
  onToggleSidebar,
  language,
  onToggleLanguage,
  onResetData,
  onPrint,
  currentLoginName,
}) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs px-4 sm:px-6 py-2.5 flex items-center justify-between h-[57px]">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-700 transition cursor-pointer lg:hidden"
          aria-label="Toggle Sidebar"
        >
          {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#0a4b8f] text-white flex items-center justify-center font-black text-xs tracking-wider shadow-xs">
            MP
          </div>
          <div className="leading-tight">
            <h1 className="text-sm sm:text-base font-black text-slate-900 m-0 leading-tight">
              {language === 'hi'
                ? 'सामग्री वितरण प्रबंधन प्रणाली'
                : 'Delivery Management System'}
            </h1>
            <p className="text-[10px] sm:text-[10.5px] text-slate-500 font-semibold m-0 leading-tight">
              {language === 'hi'
                ? 'उद्यानिकी एवं खाद्य प्रसंस्करण विभाग, मध्य प्रदेश'
                : 'Dept. of Horticulture & Food Processing, MP'}
            </p>
          </div>
        </div>
      </div>

      {/* Right Side: Current Active Login Pill + Action Buttons */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        {currentLoginName && (
          <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-black shadow-xs">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{currentLoginName}</span>
          </div>
        )}

        <button
          type="button"
          onClick={onResetData}
          title={language === 'hi' ? 'डेटा रीसेट करें' : 'Reset Data'}
          className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{language === 'hi' ? 'रीसेट' : 'Reset'}</span>
        </button>

        <button
          type="button"
          onClick={onPrint}
          title={language === 'hi' ? 'प्रिंट करें' : 'Print'}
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
