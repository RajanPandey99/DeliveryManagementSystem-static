import React, { useState } from 'react';
import {
  Layers,
  Search,
  Eye,
  X,
  FileText,
  ArrowRight,
  Filter,
} from 'lucide-react';
import type { FarmerApplication, StageId } from './types';
import { STAGE_CONFIGS } from './mockData';

interface HomeDashboardProps {
  farmers: FarmerApplication[];
  onSelectStage: (stageId: StageId) => void;
  onViewFarmer: (farmer: FarmerApplication) => void;
  onViewEBill: (farmer: FarmerApplication) => void;
  language: 'hi' | 'en';
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  farmers,
  onSelectStage,
  onViewFarmer,
  onViewEBill,
  language,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [schemeFilter, setSchemeFilter] = useState<string>('All');
  const [subSchemeFilter, setSubSchemeFilter] = useState<string>('All');
  const [schemeTypeFilter, setSchemeTypeFilter] = useState<string>('All');
  const [blockFilter, setBlockFilter] = useState<string>('All');

  const stages = STAGE_CONFIGS.filter((s) => s.stageNumber > 0);

  // Group farmers by stage
  const stageCounts = stages.map((stg) => {
    return {
      stage: stg,
      count: farmers.filter((f) => f.currentStage === stg.stageNumber).length,
    };
  });

  const allSchemes = ['All', ...Array.from(new Set(farmers.map((f) => f.scheme))).sort()];
  const allSubSchemes = ['All', ...Array.from(new Set(farmers.map((f) => f.subScheme))).sort()];
  const allSchemeTypes = ['All', ...Array.from(new Set(farmers.map((f) => f.schemeType))).sort()];
  const allBlocks = ['All', ...Array.from(new Set(farmers.map((f) => f.block))).sort()];

  const filteredFarmers = farmers.filter((f) => {
    const matchesScheme = schemeFilter === 'All' || f.scheme === schemeFilter;
    const matchesSubScheme = subSchemeFilter === 'All' || f.subScheme === subSchemeFilter;
    const matchesSchemeType = schemeTypeFilter === 'All' || f.schemeType === schemeTypeFilter;
    const matchesBlock = blockFilter === 'All' || f.block === blockFilter;

    const matchesSearch =
      f.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.farmerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.farmerNameHi.includes(searchQuery) ||
      f.block.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.scheme.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.subScheme.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesScheme && matchesSubScheme && matchesSchemeType && matchesBlock && matchesSearch;
  });

  const hasActiveFilters =
    schemeFilter !== 'All' ||
    subSchemeFilter !== 'All' ||
    schemeTypeFilter !== 'All' ||
    blockFilter !== 'All';

  const resetAllFilters = () => {
    setSchemeFilter('All');
    setSubSchemeFilter('All');
    setSchemeTypeFilter('All');
    setBlockFilter('All');
    setSearchQuery('');
  };

  return (
    <div className="space-y-6">
      {/* Executive Welcome & Context Banner */}
      <div className="bg-gradient-to-r from-[#0a4b8f] to-[#1f4d3a] rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-emerald-300 text-xs font-black border border-white/20">
            <span>MPFSTS • उद्यानिकी एवं खाद्य प्रसंस्करण विभाग, मध्य प्रदेश</span>
          </div>
          <h2 className="text-xl sm:text-3xl font-black tracking-tight leading-tight">
            {language === 'hi'
              ? 'सामग्री वितरण प्रबंधन प्रणाली (DMS) डैशबोर्ड'
              : 'Delivery Management System - Executive Overview'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
            {language === 'hi'
              ? 'कृषक आवेदन, ADH समीक्षा, MP Agro राज्य वेंडर आवंटन, वेंडर स्तर e-Bill सृजन, केंद्रीय MP Agro आमद (Received/Pending), जिला ADH प्रेषण (Received/Pending), SDHO ब्लॉक सत्यापन एवं कृषक अंतिम वितरण का संपूर्ण 7-चरणीय चक्र।'
              : 'End-to-end 7-stage operational tracking from Farmer application & ADH review to MP Agro vendor allocation, e-Bill generation, hub receipt, and verified delivery.'}
          </p>
        </div>
      </div>

      {/* Top 4 KPI Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs border-l-4 border-l-[#0a4b8f]">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {language === 'hi' ? 'कुल कृषक आवेदन' : 'Total Farmer Applications'}
          </span>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">{farmers.length}</div>
          <p className="text-[11px] text-slate-500 font-semibold mt-1">
            {language === 'hi' ? 'सभी योजनाओं में पंजीकृत' : 'Registered across all schemes'}
          </p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs border-l-4 border-l-amber-500">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {language === 'hi' ? 'MP Agro वेंडर प्रक्रिया' : 'MP Agro & Vendor Processing'}
          </span>
          <div className="text-2xl sm:text-3xl font-black text-amber-600 mt-1">
            {farmers.filter((f) => f.currentStage === 2 || f.currentStage === 3).length}
          </div>
          <p className="text-[11px] text-slate-500 font-semibold mt-1">
            {language === 'hi' ? 'वेंडर आवंटन व e-Bill सृजन' : 'Vendor assigned & e-Bill generated'}
          </p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs border-l-4 border-l-purple-600">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {language === 'hi' ? 'गोदाम आमद (MP Agro / ADH)' : 'Hub Receipts (MP Agro/ADH)'}
          </span>
          <div className="text-2xl sm:text-3xl font-black text-purple-700 mt-1">
            {farmers.filter((f) => f.currentStage === 4 || f.currentStage === 5).length}
          </div>
          <p className="text-[11px] text-slate-500 font-semibold mt-1">
            {language === 'hi' ? 'Received / Pending सत्यापन' : 'Received / Pending in depots'}
          </p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs border-l-4 border-l-emerald-600">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {language === 'hi' ? 'ब्लॉक सत्यापन व वितरण' : 'Block Verified & Delivered'}
          </span>
          <div className="text-2xl sm:text-3xl font-black text-emerald-700 mt-1">
            {farmers.filter((f) => f.currentStage === 6 || f.currentStage === 7).length}
          </div>
          <p className="text-[11px] text-slate-500 font-semibold mt-1">
            {language === 'hi' ? 'SDHO सत्यापित व OTP सुपुर्द' : 'SDHO verified & OTP delivered'}
          </p>
        </div>
      </div>

      {/* 7 Interactive Stage Cards */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#0a4b8f]" />
            <h3 className="text-base sm:text-lg font-black text-slate-900">
              {language === 'hi' ? 'आपूर्ति एवं वितरण के 7 चरण (7 Process Stages)' : '7 Process Stages Breakdown'}
            </h3>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            {language === 'hi' ? 'सीधे चरण पर जाने हेतु क्लिक करें' : 'Click any stage card to open'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {stageCounts.map(({ stage, count }) => (
            <button
              type="button"
              key={stage.id}
              onClick={() => onSelectStage(stage.id)}
              className="p-3.5 rounded-2xl border border-slate-200 hover:border-[#0a4b8f] hover:shadow-md transition text-left cursor-pointer flex flex-col justify-between group bg-slate-50/50 hover:bg-white"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="w-6 h-6 rounded-lg bg-[#0a4b8f]/10 text-[#0a4b8f] font-black text-xs flex items-center justify-center">
                    {stage.stageNumber}
                  </span>
                  <span className="text-xs font-black px-2 py-0.5 rounded-full bg-slate-200 text-slate-800 group-hover:bg-[#0a4b8f] group-hover:text-white transition">
                    {count} {language === 'hi' ? 'आवेदन' : 'Orders'}
                  </span>
                </div>
                <div className="font-extrabold text-xs text-slate-900 mt-2 line-clamp-1 group-hover:text-[#0a4b8f] transition">
                  {language === 'hi' ? stage.shortTitleHi : stage.shortTitleEn}
                </div>
                <div className="text-[10px] text-slate-500 font-medium line-clamp-2 mt-0.5">
                  {language === 'hi' ? stage.subtitleHi : stage.subtitleEn}
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] font-bold text-[#0a4b8f]">
                <span>{language === 'hi' ? 'विवरण देखें' : 'View Stage'}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Consolidated Master Applications Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 space-y-4">
        {/* Scheme, SubScheme, SchemeType, Block Selection Filters */}
        <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-200 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-[#0a4b8f]" />
              <span className="text-xs font-black text-slate-800 uppercase tracking-wider">
                {language === 'hi'
                  ? 'चयन फ़िल्टर (योजना, उप-योजना, प्रकार एवं ब्लॉक)'
                  : 'Selection Filters (Scheme, Sub-Scheme, Type & Block)'}
              </span>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>{language === 'hi' ? 'फ़िल्टर हटाएं (Reset)' : 'Reset Filters'}</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-600 block">
                {language === 'hi' ? 'योजना (Scheme):' : 'Scheme:'}
              </label>
              <select
                value={schemeFilter}
                onChange={(e) => setSchemeFilter(e.target.value)}
                className="w-full text-xs font-bold p-2 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0a4b8f] cursor-pointer"
              >
                {allSchemes.map((s) => (
                  <option key={s} value={s}>
                    {s === 'All' ? (language === 'hi' ? 'सभी योजनाएं (All Schemes)' : 'All Schemes') : s}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-600 block">
                {language === 'hi' ? 'उप-योजना (Sub-Scheme):' : 'Sub-Scheme:'}
              </label>
              <select
                value={subSchemeFilter}
                onChange={(e) => setSubSchemeFilter(e.target.value)}
                className="w-full text-xs font-bold p-2 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0a4b8f] cursor-pointer"
              >
                {allSubSchemes.map((ss) => (
                  <option key={ss} value={ss}>
                    {ss === 'All' ? (language === 'hi' ? 'सभी उप-योजनाएं (All Sub-Schemes)' : 'All Sub-Schemes') : ss}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-600 block">
                {language === 'hi' ? 'योजना का प्रकार (Scheme-Type):' : 'Scheme Type:'}
              </label>
              <select
                value={schemeTypeFilter}
                onChange={(e) => setSchemeTypeFilter(e.target.value)}
                className="w-full text-xs font-bold p-2 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0a4b8f] cursor-pointer"
              >
                {allSchemeTypes.map((st) => (
                  <option key={st} value={st}>
                    {st === 'All' ? (language === 'hi' ? 'सभी प्रकार (All Types)' : 'All Types') : st}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-[#0a4b8f] block">
                {language === 'hi' ? 'विकासखंड (Block):' : 'Block:'}
              </label>
              <select
                value={blockFilter}
                onChange={(e) => setBlockFilter(e.target.value)}
                className="w-full text-xs font-black p-2 rounded-xl border-2 border-[#0a4b8f]/40 bg-white text-[#0a4b8f] focus:outline-none focus:ring-2 focus:ring-[#0a4b8f] cursor-pointer"
              >
                {allBlocks.map((b) => (
                  <option key={b} value={b}>
                    {b === 'All' ? (language === 'hi' ? 'सभी विकासखंड (All Blocks)' : 'All Blocks') : b}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Master Table Header Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-black text-slate-900">
              {language === 'hi' ? 'समग्र कृषक आवेदन एवं आपूर्ति स्थिति' : 'Consolidated Applications Master Table'}
            </h3>
            <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
              {filteredFarmers.length} {language === 'hi' ? 'रिकॉर्ड' : 'Records'}
            </span>
          </div>

          <div className="relative w-48 sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder={language === 'hi' ? 'खोजें (आईडी, कृषक, ब्लॉक)...' : 'Search applications...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-300 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0a4b8f]"
            />
          </div>
        </div>

        {/* Master Table with the Exact 11 Columns Required */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
            <thead className="bg-[#f8fafc] text-slate-700 font-extrabold whitespace-nowrap">
              <tr>
                <th className="px-3 py-3 text-center">क्र.सं. (S.No)</th>
                <th className="px-3 py-3">कृषक का नाम (Farmer Name)</th>
                <th className="px-3 py-3">विकासखंड (Block)</th>
                <th className="px-3 py-3">योजना (Scheme)</th>
                <th className="px-3 py-3">उप-योजना (Sub-Scheme)</th>
                <th className="px-3 py-3">योजना का प्रकार (Scheme-Type)</th>
                <th className="px-3 py-3 text-center">रकबा / हेक्टेयर (Hectare)</th>
                <th className="px-3 py-3">मांग वजन/मात्रा (Weight/Qty)</th>
                <th className="px-3 py-3 text-right">कुल लागत (Money Needed)</th>
                <th className="px-3 py-3 text-center">अनुदान % (Subsidy %)</th>
                <th className="px-3 py-3 text-right">अनुदान राशि (Subsidy Amount)</th>
                <th className="px-3 py-3 text-center">वर्तमान चरण (Stage)</th>
                <th className="px-3 py-3 text-center">e-Bill / विवरण</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {filteredFarmers.map((f, index) => {
                const stageConfig = stages.find((s) => s.stageNumber === f.currentStage);
                return (
                  <tr key={f.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-3 py-3 text-center font-bold text-slate-500">
                      {index + 1}
                    </td>

                    <td className="px-3 py-3">
                      <div className="font-extrabold text-slate-900 leading-tight">
                        {language === 'hi' ? f.farmerNameHi : f.farmerName}
                      </div>
                      <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                        {f.id} • {f.mobile}
                      </div>
                    </td>

                    <td className="px-3 py-3 text-slate-700">
                      <div className="font-bold text-slate-900">{f.block}</div>
                      <div className="text-[11px] text-slate-400 font-semibold">{f.village}</div>
                    </td>

                    <td className="px-3 py-3 font-semibold text-[#0a4b8f] max-w-[180px]">
                      <div className="truncate" title={f.scheme}>{f.scheme}</div>
                    </td>

                    <td className="px-3 py-3 font-medium text-slate-800 max-w-[180px]">
                      <div className="truncate" title={f.subScheme}>{f.subScheme}</div>
                    </td>

                    <td className="px-3 py-3">
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-100 text-[#0a4b8f] border border-sky-200 whitespace-nowrap">
                        {f.schemeType}
                      </span>
                    </td>

                    <td className="px-3 py-3 text-center font-black text-slate-900 whitespace-nowrap">
                      {f.hectareArea}
                    </td>

                    <td className="px-3 py-3 text-slate-800 font-medium max-w-[170px]">
                      <div className="truncate" title={f.weightOrQuantity}>
                        {f.weightOrQuantity}
                      </div>
                    </td>

                    <td className="px-3 py-3 text-right font-mono font-bold text-slate-900 whitespace-nowrap">
                      {f.moneyNeeded}
                    </td>

                    <td className="px-3 py-3 text-center whitespace-nowrap">
                      <span className="font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                        {f.subsidyPercentage}
                      </span>
                    </td>

                    <td className="px-3 py-3 text-right font-mono font-black text-emerald-700 whitespace-nowrap">
                      {f.subsidyAmount}
                    </td>

                    <td className="px-3 py-3 text-center whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => stageConfig && onSelectStage(stageConfig.id)}
                        className="px-2.5 py-1 rounded-full text-[10px] font-black bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200 transition cursor-pointer"
                      >
                        चरण {f.currentStage}: {stageConfig?.shortTitleHi || `Stage ${f.currentStage}`}
                      </button>
                    </td>

                    <td className="px-3 py-3 text-center whitespace-nowrap">
                      <div className="flex items-center justify-center gap-1.5">
                        {f.eBill && (
                          <button
                            type="button"
                            onClick={() => onViewEBill(f)}
                            className="px-2 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-[10px] font-bold flex items-center gap-1 cursor-pointer transition"
                            title="e-Bill देखें"
                          >
                            <FileText className="w-3 h-3" />
                            <span>e-Bill</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onViewFarmer(f)}
                          className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold flex items-center gap-1 cursor-pointer transition"
                        >
                          <Eye className="w-3 h-3" />
                          <span>विवरण</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
