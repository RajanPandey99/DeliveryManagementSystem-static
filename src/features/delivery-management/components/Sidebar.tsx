import React from 'react';
import {
  LayoutDashboard,
  Building2,
  Package,
  Truck,
  Warehouse,
  ShieldCheck,
  CreditCard,
  UserCheck,
  Receipt,
  CheckCircle,
} from 'lucide-react';
import type { StageId, FarmerApplication } from '../types';
import { STAGE_CONFIGS } from '../mockData';

interface SidebarProps {
  activeStageId: StageId;
  onSelectStage: (id: StageId) => void;
  farmers: FarmerApplication[];
  language: 'hi' | 'en';
  isOpen: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeStageId,
  onSelectStage,
  farmers,
  language,
  isOpen,
}) => {
  const getStageIcon = (stageNum: number) => {
    switch (stageNum) {
      case 0:
        return LayoutDashboard;
      case 1:
        return Building2;
      case 2:
        return Package;
      case 3:
        return Truck;
      case 4:
        return Warehouse;
      case 5:
        return ShieldCheck;
      case 6:
        return CreditCard;
      case 7:
        return UserCheck;
      case 8:
        return Receipt;
      case 9:
        return CheckCircle;
      default:
        return LayoutDashboard;
    }
  };

  const stageList = STAGE_CONFIGS.filter((s) => s.stageNumber > 0);

  return (
    <aside
      className={`${
        isOpen ? 'w-64 sm:w-72' : 'w-0 -translate-x-full lg:w-0'
      } bg-white border-r border-slate-200 flex flex-col justify-between shrink-0 transition-all duration-300 overflow-hidden select-none z-20 shadow-xs h-[calc(100vh-57px)] sticky top-[57px]`}
    >
      {/* Scrollable Stage Navigation */}
      <div className="flex-1 overflow-y-auto p-2 sm:p-2.5 space-y-2">
        {/* Section: Overview */}
        <div className="space-y-1">
          <div className="text-[10px] font-black uppercase tracking-wider text-slate-400 px-2 py-0.5">
            {language === 'hi' ? 'अवलोकन' : 'Overview'}
          </div>
          <button
            type="button"
            onClick={() => onSelectStage('home')}
            className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-black transition cursor-pointer ${
              activeStageId === 'home'
                ? 'bg-[#0a4b8f] text-white shadow-xs'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center gap-2">
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              <span className="text-xs">{language === 'hi' ? 'मुख्य डैशबोर्ड' : 'Dashboard Overview'}</span>
            </div>
            <span
              className={`text-[10px] font-black px-1.5 py-0.5 rounded-full ${
                activeStageId === 'home' ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {farmers.length}
            </span>
          </button>
        </div>

        {/* Section: 10 Delivery Stages (Clean login titles without subtitles) */}
        <div className="pt-2 border-t border-slate-100 space-y-1">
          <div className="text-[10px] font-black uppercase tracking-wider text-slate-400 px-2 mb-1">
            {language === 'hi' ? 'प्रक्रिया लॉगिन' : 'Process Logins'}
          </div>

          <div className="space-y-1">
            {stageList.map((stg) => {
              const Icon = getStageIcon(stg.stageNumber);
              const isActive = activeStageId === stg.id;
              const count = farmers.filter((f) => f.currentStage === stg.stageNumber).length;

              return (
                <button
                  type="button"
                  key={stg.id}
                  onClick={() => onSelectStage(stg.id)}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer text-left ${
                    isActive
                      ? 'bg-[#1f4d3a] text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-black shrink-0 ${
                        isActive
                          ? 'bg-amber-400 text-slate-950 font-black'
                          : 'bg-slate-100 text-[#0a4b8f]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <div className="truncate font-black text-[11.5px]">
                      {language === 'hi' ? stg.shortTitleHi : stg.shortTitleEn}
                    </div>
                  </div>

                  <span
                    className={`text-[9px] font-black px-1.5 py-0.5 rounded-full shrink-0 ml-1 ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : count > 0
                        ? 'bg-amber-100 text-amber-900 border border-amber-300'
                        : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Pinned Footer */}
      <div className="p-2 sm:p-2.5 border-t border-slate-200 bg-slate-50 text-[10px] text-slate-500 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-bold text-slate-800">
            {language === 'hi' ? 'मध्य प्रदेश शासन' : 'Govt. of Madhya Pradesh'}
          </span>
        </div>
        <div className="text-[9px] text-slate-400 mt-0.5 truncate">
          {language === 'hi' ? 'उद्यानिकी एवं खाद्य प्रसंस्करण विभाग' : 'Dept. of Horticulture & Food Processing'}
        </div>
      </div>
    </aside>
  );
};
