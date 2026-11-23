import React from 'react';
import {
  X,
  Package,
  Clock,
  FileText,
  MapPin,
  Check,
} from 'lucide-react';
import type { FarmerApplication } from './types';
import { STAGE_CONFIGS } from './mockData';

interface FarmerDetailModalProps {
  farmer: FarmerApplication | null;
  onClose: () => void;
  onViewEBill?: (farmer: FarmerApplication) => void;
  language: 'hi' | 'en';
}

export const FarmerDetailModal: React.FC<FarmerDetailModalProps> = ({
  farmer,
  onClose,
  onViewEBill,
  language,
}) => {
  if (!farmer) return null;

  const stages = STAGE_CONFIGS.filter((s) => s.stageNumber > 0);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold">
              <Package className="w-5 h-5" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black text-white">
                  {language === 'hi' ? farmer.farmerNameHi : farmer.farmerName}
                </h3>
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-white/10 text-emerald-300 font-bold border border-white/10">
                  {farmer.id}
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-400/20 text-amber-300 border border-amber-400/30">
                  {farmer.category}
                </span>
              </div>
              <p className="text-xs text-slate-300 font-medium mt-0.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                <span>ग्राम: {farmer.village}, विकासखंड: {farmer.block}, जिला: {farmer.district} (म.प्र.)</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Key Metric Highlights Grid (The 11 Required Attributes) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'hi' ? 'रकबा (Hectare / Area)' : 'Land Area'}
              </span>
              <div className="text-sm font-black text-[#0a4b8f] mt-0.5">{farmer.hectareArea}</div>
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'hi' ? 'मांग वजन/मात्रा (Weight/Qty)' : 'Weight / Qty'}
              </span>
              <div className="text-xs font-black text-slate-900 mt-0.5 truncate" title={farmer.weightOrQuantity}>
                {farmer.weightOrQuantity}
              </div>
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'hi' ? 'कुल लागत (Money Needed)' : 'Money Needed'}
              </span>
              <div className="text-sm font-black text-slate-900 mt-0.5">{farmer.moneyNeeded}</div>
            </div>
            <div>
              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider block">
                {language === 'hi' ? `अनुदान (${farmer.subsidyPercentage})` : `Subsidy (${farmer.subsidyPercentage})`}
              </span>
              <div className="text-sm font-black text-emerald-700 mt-0.5">{farmer.subsidyAmount}</div>
            </div>
          </div>

          {/* Scheme & Administrative Info Strip */}
          <div className="p-4 rounded-2xl bg-[#fcf9f2] border border-[#e6decb] space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900 block">
                  योजना (Scheme)
                </span>
                <strong className="text-sm font-black text-[#0a4b8f]">{farmer.scheme}</strong>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-black bg-sky-100 text-[#0a4b8f] border border-sky-300">
                {farmer.schemeType}
              </span>
            </div>
            <div className="text-xs text-slate-700">
              <span className="font-semibold text-slate-500">उप-योजना (Sub-Scheme):</span>{' '}
              <strong className="text-slate-900">{farmer.subScheme}</strong>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-amber-200/60 text-xs">
              <div><span className="text-slate-500">कृषक अंश (Farmer Share):</span> <strong>{farmer.farmerShare}</strong></div>
              <div><span className="text-slate-500">मोबाइल:</span> <strong className="font-mono">{farmer.mobile}</strong></div>
              <div><span className="text-slate-500">आधार:</span> <strong className="font-mono">{farmer.aadhaarMasked}</strong></div>
            </div>
          </div>

          {/* e-Bill / Dispatch Status Banner */}
          {farmer.eBill ? (
            <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-xs font-black text-indigo-950 uppercase tracking-wider">
                    {language === 'hi' ? 'e-Bill सृजित एवं सामग्री प्रेषित' : 'e-Bill Generated & Consignment Dispatched'}
                  </span>
                </div>
                <div className="text-xs text-slate-700 font-semibold">
                  e-Bill No: <span className="font-mono text-indigo-900 font-bold">{farmer.eBill.eBillNo}</span> | e-Way: <span className="font-mono">{farmer.eBill.eWayBillNo}</span> | वाहन: <span className="font-mono">{farmer.eBill.vehicleNo}</span>
                </div>
                <div className="text-[11px] text-slate-500">
                  वेंडर: {farmer.vendorName}
                </div>
              </div>

              {onViewEBill && (
                <button
                  type="button"
                  onClick={() => onViewEBill(farmer)}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer shadow-xs shrink-0"
                >
                  <FileText className="w-4 h-4" />
                  <span>{language === 'hi' ? 'e-Bill देखें (View e-Bill)' : 'View e-Bill'}</span>
                </button>
              )}
            </div>
          ) : (
            <div className="p-3.5 rounded-2xl bg-slate-100 border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-400" />
                <span>{language === 'hi' ? 'e-Bill स्थिति: चरण 3 (वेंडर स्तर) पर सृजित किया जाएगा।' : 'e-Bill Status: Generated at Stage 3 by Vendor.'}</span>
              </div>
              {farmer.vendorAssigned && (
                <span className="font-bold text-[#0a4b8f]">आवंटित वेंडर: {farmer.vendorName}</span>
              )}
            </div>
          )}

          {/* 7-Stage Visual Progress Tracker */}
          <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#0a4b8f]" />
                <span>
                  {language === 'hi'
                    ? '7-चरणीय प्रक्रिया प्रगति स्थिति (7-Stage Workflow Progress)'
                    : '7-Stage DMS Workflow Progress'}
                </span>
              </h4>
              <span className="text-xs font-black text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                वर्तमान: चरण {farmer.currentStage} / 7
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-7 gap-2 pt-2">
              {stages.map((stg) => {
                const isPassed = farmer.currentStage > stg.stageNumber;
                const isCurrent = farmer.currentStage === stg.stageNumber;

                return (
                  <div
                    key={stg.id}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      isPassed
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                        : isCurrent
                        ? 'bg-amber-50 border-amber-400 text-amber-950 ring-2 ring-amber-400/30'
                        : 'bg-white border-slate-200 text-slate-400 opacity-60'
                    }`}
                  >
                    <div className="flex items-center justify-center mb-1">
                      {isPassed ? (
                        <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-black">
                          <Check className="w-3 h-3" />
                        </div>
                      ) : isCurrent ? (
                        <div className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center text-[10px] font-black">
                          {stg.stageNumber}
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[10px] font-bold">
                          {stg.stageNumber}
                        </div>
                      )}
                    </div>
                    <div className="font-extrabold text-[10px] leading-tight truncate">
                      {language === 'hi' ? stg.shortTitleHi : stg.shortTitleEn}
                    </div>
                    <div className="text-[8px] font-semibold text-slate-400 mt-0.5">
                      {isPassed ? 'पूर्ण' : isCurrent ? 'प्रगति पर' : 'प्रतीक्षित'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Receiving & Forwarding Audit Trail */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* MP Agro Receiving Box */}
            <div className={`p-4 rounded-2xl border ${farmer.mpAgroStatus === 'Received' ? 'bg-purple-50/60 border-purple-200' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black uppercase text-purple-900">
                  {language === 'hi' ? '4. MP Agro केंद्रीय प्राप्ति स्थिति' : '4. MP Agro Inward Status'}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                  farmer.mpAgroStatus === 'Received'
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : 'bg-amber-100 text-amber-800 border border-amber-300'
                }`}>
                  {farmer.mpAgroStatus === 'Received' ? 'प्राप्त (Received)' : 'लंबित (Pending)'}
                </span>
              </div>
              <div className="text-xs text-slate-600 mt-2 space-y-1">
                <div>प्राप्ति तिथि: <strong>{farmer.mpAgroReceivedDate || 'प्रतीक्षित'}</strong></div>
                <div>टिप्पणी: <span className="text-slate-700">{farmer.mpAgroRemarks || 'प्रक्रियाधीन'}</span></div>
              </div>
            </div>

            {/* ADH Receiving Box */}
            <div className={`p-4 rounded-2xl border ${farmer.adhStatus === 'Received' ? 'bg-teal-50/60 border-teal-200' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black uppercase text-teal-900">
                  {language === 'hi' ? '5. जिला ADH प्राप्ति व ब्लॉक प्रेषण' : '5. District ADH Inward'}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                  farmer.adhStatus === 'Received'
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : 'bg-amber-100 text-amber-800 border border-amber-300'
                }`}>
                  {farmer.adhStatus === 'Received' ? 'प्राप्त (Received)' : 'लंबित (Pending)'}
                </span>
              </div>
              <div className="text-xs text-slate-600 mt-2 space-y-1">
                <div>ADH अधिकारी: <strong>{farmer.adhOfficerName}</strong></div>
                <div>ब्लॉक प्रेषण: <strong>{farmer.forwardedToBlock ? `प्रेषित (${farmer.block})` : 'लंबित'}</strong></div>
              </div>
            </div>
          </div>

          {/* Stage Notes */}
          {farmer.stageNotes && (
            <div className="p-3.5 bg-slate-100 rounded-xl text-xs text-slate-700">
              <span className="font-bold text-slate-900">विभागीय टिप्पणी (Stage Remarks):</span>{' '}
              {farmer.stageNotes}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
