import React from 'react';
import { Phone, Mail, ExternalLink } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const TopTicker: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-[#052c21] text-white text-[11px] font-medium py-3 sm:py-3.5 w-full shadow-sm border-b-2 border-[#006633]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between w-full">
        {/* Left Badge & Single Continuous Marquee */}
        <div className="flex items-center gap-3 overflow-hidden flex-1">
          <span className="shrink-0 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold px-3 py-1 rounded-full text-[11px] flex items-center gap-1 z-10">
            <span>📢</span>
            <span>{t('महत्वपूर्ण सूचना', 'Important notice')}</span>
          </span>
          <div className="overflow-hidden whitespace-nowrap w-full relative flex items-center">
            {/* Seamless 100% Infinite Continuous Loop */}
            <div className="animate-marquee-infinite flex items-center text-slate-100 text-xs sm:text-sm font-semibold">
              <div className="flex items-center gap-12 pr-12">
                <span>
                  {t(
                    'PDMC योजना के अंतर्गत आवेदन की अंतिम तिथि 31 मई 2026 तक बढ़ाई गई है!',
                    'The last date for applications under PDMC has been extended to 31 May 2026!'
                  )}
                </span>
                <span className="text-amber-400 font-extrabold">•</span>
                <span>
                  {t(
                    'PDMC योजना के अंतर्गत आवेदन की अंतिम तिथि 31 मई 2026 तक बढ़ाई गई है!',
                    'The last date for applications under PDMC has been extended to 31 May 2026!'
                  )}
                </span>
                <span className="text-amber-400 font-extrabold">•</span>
              </div>
              <div className="flex items-center gap-12 pr-12">
                <span>
                  {t(
                    'PDMC योजना के अंतर्गत आवेदन की अंतिम तिथि 31 मई 2026 तक बढ़ाई गई है!',
                    'The last date for applications under PDMC has been extended to 31 May 2026!'
                  )}
                </span>
                <span className="text-amber-400 font-extrabold">•</span>
                <span>
                  {t(
                    'ड्रिप एवं स्प्रिंकलर सिंचाई हेतु 50% से 70% तक अनुदान उपलब्ध!',
                    '50% to 70% subsidy available for Drip and Sprinkler Irrigation!'
                  )}
                </span>
                <span className="text-amber-400 font-extrabold">•</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Utility Items (Disabled static mock buttons/elements) */}
        <div className="hidden lg:flex items-center gap-3.5 shrink-0 text-slate-300 text-[11px] pl-6 select-none cursor-default">
          <div className="flex items-center gap-1">
            <Phone className="w-3 h-3 text-rose-500 shrink-0 fill-rose-500" />
            <span>0755-2555700</span>
          </div>
          <div className="flex items-center gap-1">
            <Mail className="w-3 h-3 text-slate-400 shrink-0" />
            <span>support@mpfsts.mp.gov.in</span>
          </div>
          <div className="flex items-center gap-1">
            <span>{t('सहायता', 'Helpdesk')}</span>
            <ExternalLink className="w-2.5 h-2.5 text-slate-400" />
          </div>

          <div className="h-3 w-[1px] bg-slate-700 mx-0.5"></div>

          {/* Social Icons (f, X, ▶, o) - Static Mock Badges */}
          <div className="flex items-center gap-1">
            <span className="w-4 h-4 bg-slate-800/80 rounded flex items-center justify-center text-[10px] font-bold">
              f
            </span>
            <span className="w-4 h-4 bg-slate-800/80 rounded flex items-center justify-center text-[10px] font-bold">
              𝕏
            </span>
            <span className="w-4 h-4 bg-slate-800/80 rounded flex items-center justify-center text-[10px] font-bold">
              ▶
            </span>
            <span className="w-4 h-4 bg-slate-800/80 rounded flex items-center justify-center text-[10px] font-bold">
              o
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
