import React from 'react';
import {
  X,
  Printer,
  FileText,
  ShieldCheck,
  Receipt,
} from 'lucide-react';
import type { FarmerApplication } from '../types';

interface FarmerReceiptModalProps {
  farmer: FarmerApplication | null;
  onClose: () => void;
  language: 'hi' | 'en';
}

export const FarmerReceiptModal: React.FC<FarmerReceiptModalProps> = ({
  farmer,
  onClose,
  language,
}) => {
  if (!farmer) return null;

  const receiptNo =
    farmer.farmerShareReceiptNo ||
    `REC-FS-${farmer.id.replace('MP-2026-FST-', '')}-2026`;
  const paymentDate =
    farmer.farmerSharePaymentDate || new Date().toISOString().split('T')[0];
  const txnId =
    farmer.farmerShareTxnId ||
    `UPI-2026-${farmer.id.replace('MP-2026-FST-', '')}8921`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 flex flex-col animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-white/20 text-white flex items-center justify-center font-bold">
              <Receipt className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-base font-black text-white">
                {language === 'hi'
                  ? 'कृषक अंशदान भुगतान पावती एवं रसीद'
                  : 'Farmer Share Payment Receipt & Proof'}
              </h3>
              <p className="text-xs text-amber-200 font-mono">
                {receiptNo}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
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
        <div className="p-6 space-y-5 text-slate-800 text-xs sm:text-sm overflow-y-auto max-h-[75vh]">
          {/* Letterhead */}
          <div className="text-center pb-3 border-b border-slate-200 space-y-1">
            <div className="text-[10px] font-black uppercase text-amber-800 tracking-wider">
              {language === 'hi'
                ? 'उद्यानिकी एवं खाद्य प्रसंस्करण विभाग, मध्य प्रदेश शासन'
                : 'Dept. of Horticulture & Food Processing, Govt. of Madhya Pradesh'}
            </div>
            <h2 className="text-base sm:text-lg font-black text-slate-900">
              {language === 'hi'
                ? 'मध्य प्रदेश फार्म सब्सिडी एवं सामग्री ट्रैकिंग प्रणाली (MPFSTS)'
                : 'MP Farm Subsidy & Material Delivery Tracking System (MPFSTS)'}
            </h2>
            <p className="text-xs text-slate-500">
              {language === 'hi'
                ? 'कृषक अंश ऑनलाइन भुगतान पावती - अधिकृत प्रमाण'
                : 'Official Farmer Beneficiary Share Payment Voucher'}
            </p>
          </div>

          {/* Farmer & Scheme Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'hi' ? 'कृषक का नाम एवं पिता' : 'Farmer / Applicant Name'}
              </span>
              <div className="text-sm font-black text-slate-900 mt-0.5">
                {language === 'hi' ? farmer.farmerNameHi : farmer.farmerName}
              </div>
              <div className="text-[11px] text-slate-500">
                {language === 'hi' ? `आत्मज: ${farmer.fatherName}` : `S/o ${farmer.fatherName}`}
              </div>
            </div>

            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'hi' ? 'आवेदन क्रमांक / आधार' : 'Application No / Aadhaar'}
              </span>
              <div className="text-xs font-mono font-bold text-[#0a4b8f] mt-0.5">
                {farmer.id}
              </div>
              <div className="text-[11px] text-slate-500 font-mono">
                {farmer.aadhaarMasked} • {farmer.mobile}
              </div>
            </div>

            <div className="sm:col-span-2 pt-2 border-t border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'hi' ? 'योजना एवं घटक विवरण' : 'Scheme & Applied Component'}
              </span>
              <div className="text-xs font-bold text-slate-900 mt-0.5">
                {farmer.scheme}
              </div>
              <div className="text-xs text-slate-600">
                {farmer.subScheme} ({farmer.hectareArea || farmer.weightOrQuantity})
              </div>
            </div>

            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'hi' ? 'स्थान (जिला एवं विकासखंड)' : 'Location'}
              </span>
              <div className="text-xs font-semibold text-slate-800 mt-0.5">
                {farmer.district}, {farmer.block} ({farmer.village})
              </div>
            </div>

            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'hi' ? 'आवंटित वेंडर' : 'Empanelled Vendor'}
              </span>
              <div className="text-xs font-semibold text-slate-800 mt-0.5">
                {farmer.vendorName}
              </div>
            </div>
          </div>

          {/* Payment Details Box */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-amber-50/70 p-4 rounded-2xl border border-amber-200">
            <div>
              <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                {language === 'hi' ? 'भुगतान राशि' : 'Paid Amount'}
              </span>
              <div className="text-base sm:text-lg font-black text-amber-700 mt-0.5">
                {farmer.farmerShare}
              </div>
            </div>

            <div>
              <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                {language === 'hi' ? 'भुगतान माध्यम' : 'Payment Mode'}
              </span>
              <div className="text-xs font-bold text-slate-900 mt-1">
                UPI QR Code (ऑनलाइन)
              </div>
            </div>

            <div>
              <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                {language === 'hi' ? 'लेनदेन ID / UTR' : 'Txn ID / UTR'}
              </span>
              <div className="text-xs font-mono font-bold text-[#0a4b8f] mt-1 truncate">
                {txnId}
              </div>
            </div>

            <div>
              <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                {language === 'hi' ? 'भुगतान दिनांक' : 'Payment Date'}
              </span>
              <div className="text-xs font-bold text-slate-900 mt-1">
                {paymentDate}
              </div>
            </div>
          </div>

          {/* Uploaded Receipt Document Display */}
          <div className="space-y-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 block">
              {language === 'hi'
                ? 'कृषक द्वारा अपलोड की गई भुगतान रसीद (Uploaded Receipt Document)'
                : 'Uploaded Payment Receipt Document'}
            </span>

            {farmer.farmerShareReceiptUrl ? (
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col items-center justify-center">
                <div className="w-full max-h-72 overflow-hidden rounded-xl border border-slate-200 bg-white flex items-center justify-center p-2">
                  <img
                    src={farmer.farmerShareReceiptUrl}
                    alt="Farmer Share Receipt"
                    className="max-h-64 object-contain rounded-lg"
                  />
                </div>
                {farmer.farmerShareReceiptFileName && (
                  <div className="text-xs font-mono text-slate-500 mt-2 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-slate-400" />
                    <span>{farmer.farmerShareReceiptFileName}</span>
                  </div>
                )}
              </div>
            ) : (
              /* Official Digital Receipt Slip when simulated */
              <div className="p-4 bg-gradient-to-br from-amber-50/40 via-white to-amber-50/30 rounded-2xl border-2 border-dashed border-amber-300 relative overflow-hidden space-y-3">
                <div className="flex items-center justify-between border-b border-amber-200/60 pb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-amber-600 text-white flex items-center justify-center font-bold text-xs">
                      MP
                    </div>
                    <div>
                      <div className="text-xs font-black text-slate-900">
                        {language === 'hi' ? 'स्टेट बैंक ऑफ इंडिया - ई-चालान पावती' : 'State Bank of India - e-Challan Receipt'}
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono">
                        Merchant: MP STATE AGRO INDUSTRIES INDORE AC # 3012984129
                      </div>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300">
                    PAID / सफल
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Challan Ref:</span>
                    <span className="font-bold text-slate-800">{receiptNo}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">Bank Ref / UTR:</span>
                    <span className="font-bold text-[#0a4b8f]">{txnId}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">Amount Paid:</span>
                    <span className="font-bold text-emerald-700">{farmer.farmerShare}</span>
                  </div>
                </div>

                <div className="text-[10px] text-slate-500 italic pt-1 border-t border-amber-100 flex items-center justify-between">
                  <span>
                    {language === 'hi'
                      ? 'कृषक द्वारा पोर्टल पर संलग्न एवं प्रमाणित डिजिटल प्रति।'
                      : 'Digitally uploaded & attested payment receipt by Krishak.'}
                  </span>
                  <span className="font-mono text-emerald-700 font-bold">✓ SECURED BY MPFSTS</span>
                </div>
              </div>
            )}
          </div>

          {/* Visibility to ADH & SDO Notification Banner */}
          <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-200 text-xs text-sky-950 space-y-1">
            <div className="font-bold flex items-center gap-1.5 text-sky-900">
              <ShieldCheck className="w-4 h-4 text-[#0a4b8f]" />
              <span>
                {language === 'hi'
                  ? 'ADH एवं SDO सत्यापन हेतु उपलब्ध'
                  : 'Visible & Available to ADH and SDO in Next Steps'}
              </span>
            </div>
            <p className="text-[11px] text-sky-800 leading-relaxed">
              {language === 'hi'
                ? `यह रसीद SDO (चरण 7: सामग्री वितरण) तथा सहायक संचालक उद्यान (ADH) को सत्यापन एवं भौतिक वितरण के लिए उपलब्ध है।`
                : `This payment receipt is now officially visible to SDO (Stage 7: Material Distribution) and ADH for verification and consignment clearance.`}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-200 hover:bg-slate-300 text-slate-800 transition cursor-pointer"
          >
            {language === 'hi' ? 'बंद करें' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
