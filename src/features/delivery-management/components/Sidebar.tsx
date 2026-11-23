import React from 'react';
import {
  LayoutDashboard,
  FileCheck2,
  Building2,
  Package,
  Warehouse,
  Landmark,
  ShieldCheck,
  UserCheck,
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
        return FileCheck2;
      case 2:
        return Building2;
      case 3:
        return Package;
      case 4:
        return Warehouse;
      case 5:
        return Landmark;
      case 6:
        return ShieldCheck;
      case 7:
        return UserCheck;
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
      {/* Top Part: Overview + 7 Stages (Strictly non-scrollable) */}
      <div className="flex-1 flex flex-col justify-start p-2 sm:p-2.5 space-y-1">
        {/* Section: Overview */}
        <div className="pb-1 border-b border-slate-100">
          <div className="text-[10px] font-black uppercase tracking-wider text-slate-400 px-2 py-0.5">
            {language === 'hi' ? 'मुख्य अवलोकन' : 'Overview'}
          </div>
          <button
            type="button"
            onClick={() => onSelectStage('home')}
            className={`w-full flex items-center justify-between px-2.5 py-1.5 sm:py-2 rounded-xl text-xs font-black transition cursor-pointer ${
              activeStageId === 'home'
                ? 'bg-[#0a4b8f] text-white shadow-xs'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center gap-2">
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              <span className="text-xs">{language === 'hi' ? 'समग्र डैशबोर्ड (Home)' : 'Executive Dashboard'}</span>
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

        {/* Section: 7 Exact Delivery Stages */}
        <div className="flex-1 flex flex-col justify-between pt-0.5">
          <div className="text-[10px] font-black uppercase tracking-wider text-slate-400 px-2 mb-0.5">
            {language === 'hi' ? 'आपूर्ति एवं वितरण के 7 चरण' : '7 Process Stages'}
          </div>

          <div className="flex-1 flex flex-col justify-between space-y-0.5">
            {stageList.map((stg) => {
              const Icon = getStageIcon(stg.stageNumber);
              const isActive = activeStageId === stg.id;
              const count = farmers.filter((f) => f.currentStage === stg.stageNumber).length;

              return (
                <button
                  type="button"
                  key={stg.id}
                  onClick={() => onSelectStage(stg.id)}
                  className={`w-full flex items-center justify-between px-2 py-1 sm:py-1.5 rounded-xl text-xs font-bold transition cursor-pointer text-left ${
                    isActive
                      ? 'bg-[#1f4d3a] text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-black shrink-0 ${
                        isActive
                          ? 'bg-amber-400 text-slate-950 font-black'
                          : 'bg-slate-100 text-[#0a4b8f]'
                      }`}
                    >
                      <Icon className="w-3 h-3" />
                    </span>
                    <div className="min-w-0 leading-tight">
                      <div className="truncate font-extrabold text-[11px] sm:text-[11.5px]">
                        {language === 'hi' ? stg.shortTitleHi : stg.shortTitleEn}
                      </div>
                      <div
                        className={`truncate text-[9px] ${
                          isActive ? 'text-emerald-200' : 'text-slate-400'
                        }`}
                      >
                        {stg.roleEn}
                      </div>
                    </div>
                  </div>

                  <span
                    className={`text-[9px] font-black px-1.5 py-0.2 rounded-full shrink-0 ml-1 ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : count > 0
                        ? 'bg-amber-100 text-amber-900 font-extrabold border border-amber-300'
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

      {/* Bottom Pinned Footer: System Identity (Non-scrollable, compact) */}
      <div className="p-2 sm:p-2.5 border-t border-slate-200 bg-slate-50 text-[10px] text-slate-500">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="font-bold text-slate-800">MPFSTS DMS Live Pipeline</span>
        </div>
        <div className="text-[9px] text-slate-400 mt-0.5 truncate">
          {language === 'hi' ? 'उद्यानिकी एवं खाद्य प्रसंस्करण म.प्र.' : 'Dept. of Horticulture, MP'}
        </div>
      </div>
    </aside>
  );
};
