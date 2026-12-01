import React from 'react';
import { X, Printer, CheckCircle2 } from 'lucide-react';
import type { FarmerApplication } from '../types';

interface PaymentProofModalProps {
  farmer: FarmerApplication | null;
  onClose: () => void;
  language: 'hi' | 'en';
}

export const PaymentProofModal: React.FC<PaymentProofModalProps> = ({
  farmer,
  onClose,
  language,
}) => {
  if (!farmer) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 flex flex-col animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-base font-black text-white">
                {language === 'hi' ? 'आधिकारिक भुगतान प्रमाण रसीद' : 'Official Payment Proof Receipt'}
              </h3>
              <p className="text-xs text-slate-300 font-mono">
                {farmer.vendorPaymentProofReceiptNo || farmer.farmerShareReceiptNo || 'PAY-REF-MPAGRO'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{language === 'hi' ? 'प्रिंट' : 'Print'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 text-slate-800 text-xs sm:text-sm">
          {/* Letterhead */}
          <div className="text-center pb-3 border-b border-slate-200 space-y-1">
            <div className="text-[10px] font-black uppercase text-slate-400 tracking-wider">
              {language === 'hi'
                ? 'मध्य प्रदेश स्टेट एग्रो इंडस्ट्रीज डेवलपमेंट कॉर्पोरेशन लिमिटेड'
                : 'MP State Agro Industries Development Corporation Ltd.'}
            </div>
            <h2 className="text-lg font-black text-slate-900">
              {language === 'hi' ? 'ई-भुगतान पावती एवं सत्यापन प्रमाण' : 'e-Disbursement Voucher & Verification Proof'}
            </h2>
            <p className="text-xs text-slate-500">
              {language === 'hi' ? 'उद्यानिकी एवं खाद्य प्रसंस्करण विभाग (MPFSTS)' : 'Dept. of Horticulture (MPFSTS)'}
            </p>
          </div>

          {/* Transaction Metadata Grid */}
          <div className="grid grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'hi' ? 'लाभार्थी / वेंडर' : 'Payee Beneficiary'}
              </span>
              <div className="text-xs font-black text-slate-900 mt-0.5">{farmer.vendorName}</div>
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'hi' ? 'बैंक UTR क्रमांक' : 'Bank UTR Transaction No'}
              </span>
              <div className="text-xs font-mono font-bold text-[#0a4b8f] mt-0.5">
                {farmer.vendorPaymentTxnId || 'UTR-SBIN-2026-8891024'}
              </div>
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'hi' ? 'भुगतान दिनांक' : 'Disbursement Date'}
              </span>
              <div className="text-xs font-bold text-slate-900 mt-0.5">
                {farmer.vendorPaymentDate || new Date().toISOString().split('T')[0]}
              </div>
            </div>
            <div>
              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider block">
                {language === 'hi' ? 'भुगतान राशि' : 'Paid Amount'}
              </span>
              <div className="text-sm font-black text-emerald-700 mt-0.5">
                {farmer.subsidyAmount}
              </div>
            </div>
            {farmer.vendorPaymentProofFileName && (
              <div className="col-span-2 flex items-center justify-between text-xs pt-2 border-t border-slate-200">
                <span className="text-slate-500 font-bold">
                  {language === 'hi' ? 'संलग्न भुगतान बिल / रसीद:' : 'Attached Payment Proof Bill:'}
                </span>
                <span className="font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  {farmer.vendorPaymentProofFileName}
                </span>
              </div>
            )}
          </div>

          {/* Audit Verification Trail */}
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-1">
            <div className="font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{language === 'hi' ? 'सत्यापन संपन्न' : 'Verification Completed'}</span>
            </div>
            <p className="text-[11px] text-emerald-800">
              {language === 'hi'
                ? `यह भुगतान बिल ${farmer.billNo || 'INV-2026'} एवं भौतिक वितरण पावती ${farmer.acknowledgementNo || farmer.id} के सफल सत्यापन उपरांत जारी किया गया है।`
                : `This disbursement has been released against invoice ${farmer.billNo || 'INV-2026'} and verified distribution acknowledgement.`}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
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
