import React from 'react';
import {
  X,
  Package,
  FileText,
  MapPin,
  CheckCircle2,
  Receipt,
} from 'lucide-react';
import type { FarmerApplication } from './types';
import { STAGE_CONFIGS } from './mockData';

interface FarmerDetailModalProps {
  farmer: FarmerApplication | null;
  onClose: () => void;
  onViewEBill?: (farmer: FarmerApplication) => void;
  onViewPaymentProof?: (farmer: FarmerApplication) => void;
  onViewFarmerReceipt?: (farmer: FarmerApplication) => void;
  language: 'hi' | 'en';
}

export const FarmerDetailModal: React.FC<FarmerDetailModalProps> = ({
  farmer,
  onClose,
  onViewEBill,
  onViewPaymentProof,
  onViewFarmerReceipt,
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
                <span>
                  {language === 'hi'
                    ? `ग्राम: ${farmer.village}, विकासखंड: ${farmer.block}, जिला: ${farmer.district}`
                    : `Village: ${farmer.village}, Block: ${farmer.block}, District: ${farmer.district}`}
                </span>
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
        <div className="p-6 overflow-y-auto space-y-5">
          {/* 10-Stage Progress Tracker */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-black uppercase text-slate-500">
              <span>{language === 'hi' ? 'प्रक्रिया प्रगति (10 चरण)' : '10-Stage Progress Status'}</span>
              <span className="text-[#0a4b8f]">
                {language === 'hi'
                  ? `वर्तमान: चरण ${farmer.currentStage} / 10`
                  : `Current: Stage ${farmer.currentStage} of 10`}
              </span>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 pt-1">
              {stages.map((stg) => {
                const isPassed = farmer.currentStage > stg.stageNumber || farmer.processCompleted;
                const isCurrent = farmer.currentStage === stg.stageNumber && !farmer.processCompleted;

                return (
                  <div
                    key={stg.id}
                    title={language === 'hi' ? stg.shortTitleHi : stg.shortTitleEn}
                    className={`p-2 rounded-xl text-center border transition ${
                      isPassed
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : isCurrent
                        ? 'bg-[#0a4b8f] text-white border-[#0a4b8f] shadow-xs'
                        : 'bg-white text-slate-400 border-slate-200'
                    }`}
                  >
                    <div className="text-[10px] font-black">{stg.stageNumber}</div>
                    <div className="text-[8px] font-bold truncate mt-0.5">
                      {language === 'hi' ? stg.shortTitleHi.replace(/^\d+\.\s*/, '') : stg.shortTitleEn.replace(/^\d+\.\s*/, '')}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Key Metric Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'hi' ? 'रकबा' : 'Land Area'}
              </span>
              <div className="text-sm font-black text-[#0a4b8f] mt-0.5">{farmer.hectareArea}</div>
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'hi' ? 'मांग विवरण' : 'Required Quantity'}
              </span>
              <div className="text-xs font-black text-slate-900 mt-0.5 truncate" title={farmer.weightOrQuantity}>
                {farmer.weightOrQuantity}
              </div>
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'hi' ? 'कुल लागत' : 'Total Cost'}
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
          <div className="p-4 rounded-2xl bg-[#fcf9f2] border border-[#e6decb] space-y-2 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase block">
                  {language === 'hi' ? 'योजना का नाम' : 'Scheme Name'}
                </span>
                <span className="font-bold text-slate-900">{farmer.scheme}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase block">
                  {language === 'hi' ? 'घटक का नाम' : 'Component Name'}
                </span>
                <span className="font-bold text-slate-900">{farmer.subScheme}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase block">
                  {language === 'hi' ? 'योजना का प्रकार' : 'Scheme Type'}
                </span>
                <span className="font-bold text-slate-900">{farmer.schemeType}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[#e6decb]">
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase block">
                  {language === 'hi' ? 'कृषक अंश राशि' : 'Farmer Share'}
                </span>
                <span className="font-black text-amber-700">{farmer.farmerShare}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase block">
                  {language === 'hi' ? 'अधिकृत वेंडर' : 'Empanelled Vendor'}
                </span>
                <span className="font-bold text-slate-900">{farmer.vendorName}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase block">
                  {language === 'hi' ? 'कार्यादेश क्रमांक' : 'Work Order No'}
                </span>
                <span className="font-mono text-slate-900">{farmer.workOrderNo}</span>
              </div>
            </div>
          </div>

          {/* Operational Log & Audit Details */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
              {language === 'hi' ? 'प्रक्रिया एवं सत्यापन स्थिति' : 'Process & Verification Audit'}
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                <span className="text-[10px] text-slate-400 block">{language === 'hi' ? 'ADH समीक्षा' : 'ADH Review'}</span>
                <span className="font-bold text-slate-900">{farmer.adhChecked ? (language === 'hi' ? 'सत्यापित' : 'Verified') : (language === 'hi' ? 'लंबित' : 'Pending')}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                <span className="text-[10px] text-slate-400 block">{language === 'hi' ? 'ADH प्राप्ति' : 'ADH Receiving'}</span>
                <span className="font-bold text-slate-900">{farmer.adhStatus === 'Received' ? (language === 'hi' ? 'प्राप्त' : 'Received') : (language === 'hi' ? 'लंबित' : 'Pending')}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                <span className="text-[10px] text-slate-400 block">{language === 'hi' ? 'SDO प्राप्ति' : 'SDO Receiving'}</span>
                <span className="font-bold text-slate-900">{farmer.sdoStatus === 'Received' ? (language === 'hi' ? 'प्राप्त' : 'Received') : (language === 'hi' ? 'लंबित' : 'Pending')}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                <span className="text-[10px] text-slate-400 block">{language === 'hi' ? 'कृषक अंश रसीद' : 'Farmer Share Receipt'}</span>
                <span className="font-bold text-emerald-700">
                  {farmer.farmerShareReceiptUploaded || farmer.farmerSharePaid
                    ? (language === 'hi' ? 'जमा / रसीद संलग्न' : 'Paid & Verified')
                    : (language === 'hi' ? 'लंबित' : 'Pending')}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                <span className="text-[10px] text-slate-400 block">{language === 'hi' ? 'कृषक वितरण' : 'Farmer Delivery'}</span>
                <span className="font-bold text-slate-900">{farmer.delivered ? (language === 'hi' ? 'वितरित' : 'Delivered') : (language === 'hi' ? 'लंबित' : 'Pending')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            {(farmer.farmerShareReceiptUploaded || farmer.farmerSharePaid) && onViewFarmerReceipt && (
              <button
                type="button"
                onClick={() => onViewFarmerReceipt(farmer)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-700 text-white hover:bg-amber-800 transition cursor-pointer"
              >
                <Receipt className="w-3.5 h-3.5" />
                <span>{language === 'hi' ? 'कृषक अंश रसीद देखें' : 'View Farmer Receipt'}</span>
              </button>
            )}

            {farmer.eBillGenerated && onViewEBill && (
              <button
                type="button"
                onClick={() => onViewEBill(farmer)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#0a4b8f] text-white hover:bg-blue-800 transition cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{language === 'hi' ? 'ई-बिल चालान देखें' : 'View e-Bill'}</span>
              </button>
            )}

            {farmer.vendorPaid && onViewPaymentProof && (
              <button
                type="button"
                onClick={() => onViewPaymentProof(farmer)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-700 text-white hover:bg-emerald-800 transition cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{language === 'hi' ? 'भुगतान प्रमाण देखें' : 'View Payment Proof'}</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl text-xs font-bold bg-slate-200 hover:bg-slate-300 text-slate-800 transition cursor-pointer"
          >
            {language === 'hi' ? 'बंद करें' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
