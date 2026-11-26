import React, { useState } from 'react';
import {
  Layers,
  Search,
} from 'lucide-react';
import type { FarmerApplication, StageId } from './types';
import { STAGE_CONFIGS } from './mockData';

interface HomeDashboardProps {
  farmers: FarmerApplication[];
  onSelectStage: (stageId: StageId) => void;
  onViewFarmer?: (farmer: FarmerApplication) => void;
  language: 'hi' | 'en';
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  farmers,
  onSelectStage,
  language,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [districtFilter, setDistrictFilter] = useState<string>('All');

  const stages = STAGE_CONFIGS.filter((s) => s.stageNumber > 0);
  const allDistricts = ['All', ...Array.from(new Set(farmers.map((f) => f.district))).sort()];

  const filteredFarmers = farmers.filter((f) => {
    const matchesDistrict = districtFilter === 'All' || f.district === districtFilter;
    const matchesSearch =
      f.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.farmerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.farmerNameHi.includes(searchQuery) ||
      f.block.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.vendorName.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesDistrict && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#0a4b8f] to-[#1f4d3a] rounded-3xl p-6 sm:p-7 text-white shadow-md relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="relative z-10 max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-emerald-300 text-xs font-black">
              <span>
                {language === 'hi'
                  ? 'उद्यानिकी एवं खाद्य प्रसंस्करण विभाग, मध्य प्रदेश'
                  : 'Dept. of Horticulture & Food Processing, MP'}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight leading-tight">
              {language === 'hi'
                ? 'सामग्री वितरण प्रबंधन प्रणाली (DMS)'
                : 'Delivery Management System (DMS)'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
              {language === 'hi'
                ? 'योजना आवेदन, घटक समीक्षा, वेंडर आवंटन, प्रेषण, जिला एवं ब्लॉक प्राप्ति, कृषक अंश, वितरण एवं अंतिम भुगतान का 10-चरणीय ऑनलाइन प्रबंधन।'
                : 'End-to-end 10-stage operational tracking from farmer application and vendor allocation to dual depot acceptance, distribution, and payment settlement.'}
            </p>
          </div>

          {/* Right Active Login Badge */}
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-white/20 text-white border border-white/25 shadow-xs shrink-0 self-start">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-black tracking-wide">
              {language === 'hi' ? 'प्रशासनिक लॉगिन' : 'Admin Login'}
            </span>
          </div>
        </div>
      </div>

      {/* Top 4 KPI Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs border-l-4 border-l-[#0a4b8f]">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {language === 'hi' ? 'कुल कृषक आवेदन' : 'Total Applications'}
          </span>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">{farmers.length}</div>
          <p className="text-[11px] text-slate-500 font-semibold mt-1">
            {language === 'hi' ? 'सभी योजनाओं में पंजीकृत' : 'Registered in portal'}
          </p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs border-l-4 border-l-amber-500">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {language === 'hi' ? 'वेंडर आवंटन व प्रेषण' : 'Vendor Allocation & Dispatch'}
          </span>
          <div className="text-2xl sm:text-3xl font-black text-amber-600 mt-1">
            {farmers.filter((f) => f.currentStage === 2 || f.currentStage === 3).length}
          </div>
          <p className="text-[11px] text-slate-500 font-semibold mt-1">
            {language === 'hi' ? 'कार्यादेश व चालान सृजन' : 'Work order & dispatch entry'}
          </p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs border-l-4 border-l-teal-600">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {language === 'hi' ? 'डिपो प्राप्ति' : 'Depot Inward'}
          </span>
          <div className="text-2xl sm:text-3xl font-black text-teal-700 mt-1">
            {farmers.filter((f) => f.currentStage === 4 || f.currentStage === 5).length}
          </div>
          <p className="text-[11px] text-slate-500 font-semibold mt-1">
            {language === 'hi' ? 'भौतिक सत्यापन व प्राप्ति' : 'Physical inward inspection'}
          </p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs border-l-4 border-l-emerald-600">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {language === 'hi' ? 'वितरित एवं पूर्ण' : 'Delivered & Settled'}
          </span>
          <div className="text-2xl sm:text-3xl font-black text-emerald-700 mt-1">
            {farmers.filter((f) => f.currentStage >= 7 || f.processCompleted).length}
          </div>
          <p className="text-[11px] text-slate-500 font-semibold mt-1">
            {language === 'hi' ? 'OTP सत्यापन व वेंडर भुगतान' : 'OTP verified & paid'}
          </p>
        </div>
      </div>

      {/* 10 Interactive Stage Cards Pipeline */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#0a4b8f]" />
            <h3 className="text-base font-black text-slate-900">
              {language === 'hi' ? 'प्रक्रिया लॉगिन' : 'Process Logins'}
            </h3>
          </div>
          <span className="text-xs font-semibold text-slate-400">
            {language === 'hi' ? 'चरणवार रिकॉर्ड' : 'Stage-wise records'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {stages.map((stg) => {
            const count = farmers.filter((f) => f.currentStage === stg.stageNumber).length;
            return (
              <div
                key={stg.id}
                onClick={() => onSelectStage(stg.id)}
                className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#0a4b8f] hover:bg-sky-50/50 cursor-pointer transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="w-6 h-6 rounded-lg bg-[#0a4b8f] text-white text-[11px] font-black flex items-center justify-center">
                      {stg.stageNumber}
                    </span>
                    <span
                      className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                        count > 0 ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {count}
                    </span>
                  </div>
                  <div className="text-xs font-black text-slate-900 leading-tight">
                    {language === 'hi' ? stg.shortTitleHi : stg.shortTitleEn}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filtered Farmer Directory Preview */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-base font-black text-slate-900">
              {language === 'hi' ? 'पंजीकृत कृषक सूची' : 'Registered Farmers Directory'}
            </h3>
            <p className="text-xs text-slate-500">
              {language === 'hi'
                ? `कुल प्रदर्शित रिकॉर्ड: ${filteredFarmers.length}`
                : `Showing ${filteredFarmers.length} records`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder={language === 'hi' ? 'खोजें...' : 'Search...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#0a4b8f]"
              />
            </div>

            <select
              value={districtFilter}
              onChange={(e) => setDistrictFilter(e.target.value)}
              className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 outline-none cursor-pointer"
            >
              {allDistricts.map((d) => (
                <option key={d} value={d}>
                  {d === 'All' ? (language === 'hi' ? 'सभी जिले' : 'All Districts') : d}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-100 text-slate-700 font-black uppercase text-[10px] tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-3">#</th>
                <th className="py-2.5 px-3">{language === 'hi' ? 'कृषक नाम' : 'Farmer Name'}</th>
                <th className="py-2.5 px-3">{language === 'hi' ? 'जिला / ब्लॉक' : 'District / Block'}</th>
                <th className="py-2.5 px-3">{language === 'hi' ? 'योजना / घटक' : 'Scheme / Component'}</th>
                <th className="py-2.5 px-3">{language === 'hi' ? 'मांग वजन/मात्रा' : 'Quantity'}</th>
                <th className="py-2.5 px-3">{language === 'hi' ? 'लागत' : 'Cost'}</th>
                <th className="py-2.5 px-3">{language === 'hi' ? 'वर्तमान चरण' : 'Current Stage'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-medium text-slate-800">
              {filteredFarmers.map((f, i) => (
                <tr key={f.id} className="hover:bg-slate-50 transition">
                  <td className="py-2.5 px-3 font-mono text-[11px] text-slate-400">{i + 1}</td>
                  <td className="py-2.5 px-3">
                    <div className="font-bold text-slate-900">
                      {language === 'hi' ? f.farmerNameHi : f.farmerName}
                    </div>
                    <div className="text-[10px] font-mono text-slate-400">{f.id}</div>
                  </td>
                  <td className="py-2.5 px-3">
                    <div>{f.district}</div>
                    <div className="text-[10px] text-slate-500">{f.block}</div>
                  </td>
                  <td className="py-2.5 px-3 max-w-xs">
                    <div className="truncate font-semibold">{f.scheme}</div>
                    <div className="text-[10px] text-slate-500 truncate">{f.subScheme}</div>
                  </td>
                  <td className="py-2.5 px-3 max-w-xs truncate">{f.weightOrQuantity}</td>
                  <td className="py-2.5 px-3 font-bold">{f.moneyNeeded}</td>
                  <td className="py-2.5 px-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-100 text-sky-800">
                      {language === 'hi' ? `चरण ${f.currentStage}` : `Stage ${f.currentStage}`}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
