import React, { useState } from 'react';
import {
  X,
  QrCode,
  Copy,
  Check,
  Smartphone,
  CheckCircle2,
} from 'lucide-react';
import type { FarmerApplication } from '../types';

interface KrishakPaymentQRModalProps {
  farmer: FarmerApplication | null;
  onClose: () => void;
  onConfirmPayment: (farmerId: string, txnId: string) => void;
  language: 'hi' | 'en';
}

export const KrishakPaymentQRModal: React.FC<KrishakPaymentQRModalProps> = ({
  farmer,
  onClose,
  onConfirmPayment,
  language,
}) => {
  if (!farmer) return null;

  const defaultTxnId = `UPI-${new Date().getFullYear()}-${Math.floor(10000000 + Math.random() * 90000000)}`;
  const [txnId, setTxnId] = useState(farmer.farmerShareTxnId || defaultTxnId);
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const upiId = 'mpfsts.krishak@sbi';
  const payeeName = 'MP State Agro - Horticulture Dept (MPFSTS)';

  const handleCopyUpi = () => {
    navigator.clipboard?.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleConfirm = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      onConfirmPayment(farmer.id, txnId || defaultTxnId);
      setIsSubmitting(false);
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 flex flex-col animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-emerald-800 to-teal-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-white/15 text-white flex items-center justify-center font-bold">
              <QrCode className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-base font-black text-white">
                {language === 'hi' ? 'कृषक अंश भुगतान (UPI QR कोड)' : 'Farmer Share Payment (UPI QR)'}
              </h3>
              <p className="text-xs text-emerald-200 font-mono">
                {farmer.id} • {farmer.farmerName}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 text-slate-800 text-xs sm:text-sm">
          {/* Scheme Banner */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 space-y-1">
            <div className="text-[10px] font-black uppercase text-emerald-700 tracking-wider">
              {language === 'hi' ? 'लागू योजना एवं घटक' : 'Applied Scheme & Component'}
            </div>
            <div className="font-bold text-slate-900">{farmer.scheme}</div>
            <div className="text-xs text-slate-600 font-medium">{farmer.subScheme}</div>
          </div>

          {/* Amount Box */}
          <div className="text-center py-2 px-4 rounded-2xl bg-amber-50 border border-amber-200">
            <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider block">
              {language === 'hi' ? 'देय कृषक अंश राशि (Farmer Share Payable)' : 'Total Farmer Share to Pay'}
            </span>
            <div className="text-2xl sm:text-3xl font-black text-amber-700 mt-0.5">
              {farmer.farmerShare}
            </div>
          </div>

          {/* QR Code Graphic */}
          <div className="flex flex-col items-center justify-center space-y-3">
            <div className="relative p-4 rounded-3xl bg-white border-2 border-emerald-500 shadow-md">
              <svg
                className="w-48 h-48 sm:w-52 sm:h-52 text-slate-900"
                viewBox="0 0 160 160"
                fill="currentColor"
              >
                {/* Background */}
                <rect width="160" height="160" fill="white" />
                {/* Top-Left Corner Box */}
                <rect x="10" y="10" width="36" height="36" rx="4" fill="#0f172a" />
                <rect x="16" y="16" width="24" height="24" rx="2" fill="white" />
                <rect x="22" y="22" width="12" height="12" rx="1" fill="#059669" />

                {/* Top-Right Corner Box */}
                <rect x="114" y="10" width="36" height="36" rx="4" fill="#0f172a" />
                <rect x="120" y="16" width="24" height="24" rx="2" fill="white" />
                <rect x="126" y="22" width="12" height="12" rx="1" fill="#059669" />

                {/* Bottom-Left Corner Box */}
                <rect x="10" y="114" width="36" height="36" rx="4" fill="#0f172a" />
                <rect x="16" y="120" width="24" height="24" rx="2" fill="white" />
                <rect x="22" y="126" width="12" height="12" rx="1" fill="#059669" />

                {/* Timing patterns & Data Dots */}
                <rect x="52" y="14" width="8" height="8" fill="#1e293b" />
                <rect x="66" y="14" width="8" height="8" fill="#1e293b" />
                <rect x="80" y="14" width="8" height="8" fill="#1e293b" />
                <rect x="94" y="14" width="8" height="8" fill="#1e293b" />

                <rect x="14" y="52" width="8" height="8" fill="#1e293b" />
                <rect x="14" y="66" width="8" height="8" fill="#1e293b" />
                <rect x="14" y="80" width="8" height="8" fill="#1e293b" />
                <rect x="14" y="94" width="8" height="8" fill="#1e293b" />

                <rect x="52" y="32" width="6" height="6" fill="#1e293b" />
                <rect x="64" y="32" width="8" height="6" fill="#1e293b" />
                <rect x="80" y="32" width="6" height="6" fill="#1e293b" />
                <rect x="92" y="32" width="10" height="6" fill="#1e293b" />

                <rect x="52" y="48" width="8" height="8" fill="#1e293b" />
                <rect x="68" y="48" width="6" height="8" fill="#1e293b" />
                <rect x="82" y="48" width="8" height="8" fill="#1e293b" />
                <rect x="114" y="52" width="8" height="8" fill="#1e293b" />
                <rect x="130" y="52" width="8" height="8" fill="#1e293b" />
                <rect x="142" y="52" width="8" height="8" fill="#1e293b" />

                <rect x="52" y="104" width="8" height="8" fill="#1e293b" />
                <rect x="68" y="104" width="8" height="8" fill="#1e293b" />
                <rect x="84" y="104" width="8" height="8" fill="#1e293b" />
                <rect x="100" y="104" width="8" height="8" fill="#1e293b" />

                <rect x="52" y="120" width="8" height="8" fill="#1e293b" />
                <rect x="68" y="120" width="8" height="8" fill="#1e293b" />
                <rect x="84" y="120" width="8" height="8" fill="#1e293b" />
                <rect x="100" y="120" width="8" height="8" fill="#1e293b" />
                <rect x="116" y="120" width="8" height="8" fill="#1e293b" />
                <rect x="132" y="120" width="8" height="8" fill="#1e293b" />
                <rect x="144" y="120" width="6" height="8" fill="#1e293b" />

                <rect x="52" y="136" width="8" height="8" fill="#1e293b" />
                <rect x="70" y="136" width="8" height="8" fill="#1e293b" />
                <rect x="90" y="136" width="8" height="8" fill="#1e293b" />
                <rect x="110" y="136" width="8" height="8" fill="#1e293b" />
                <rect x="130" y="136" width="8" height="8" fill="#1e293b" />

                {/* Center UPI Badge */}
                <rect x="60" y="60" width="40" height="40" rx="8" fill="#047857" />
                <text
                  x="80"
                  y="78"
                  textAnchor="middle"
                  fill="white"
                  fontSize="9"
                  fontWeight="bold"
                  fontFamily="sans-serif"
                >
                  BHIM
                </text>
                <text
                  x="80"
                  y="91"
                  textAnchor="middle"
                  fill="#a7f3d0"
                  fontSize="8"
                  fontWeight="bold"
                  fontFamily="sans-serif"
                >
                  UPI
                </text>
              </svg>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold">
              <Smartphone className="w-4 h-4 text-emerald-600" />
              <span>
                {language === 'hi'
                  ? 'PhonePe / GPay / Paytm / BHIM से स्कैन करें'
                  : 'Scan with PhonePe, GPay, Paytm or BHIM'}
              </span>
            </div>
          </div>

          {/* Payee UPI Information */}
          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 font-bold">
                {language === 'hi' ? 'प्राप्तकर्ता:' : 'Payee Beneficiary:'}
              </span>
              <span className="font-bold text-slate-800 text-right truncate max-w-[240px]">
                {payeeName}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 font-bold">
                {language === 'hi' ? 'UPI आईडी:' : 'UPI ID:'}
              </span>
              <div className="flex items-center gap-1.5 font-mono font-bold text-emerald-700 bg-emerald-100/60 px-2 py-0.5 rounded-md">
                <span>{upiId}</span>
                <button
                  type="button"
                  onClick={handleCopyUpi}
                  className="hover:text-emerald-900 cursor-pointer"
                  title="Copy UPI ID"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Transaction / UTR Entry */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
              {language === 'hi' ? 'बैंक UTR / लेनदेन क्रमांक (Txn ID):' : 'Bank UTR / Transaction ID:'}
            </label>
            <div className="relative">
              <input
                type="text"
                value={txnId}
                onChange={(e) => setTxnId(e.target.value)}
                placeholder="UPI-2026-XXXXXXXX"
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-300 font-mono text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
            <p className="text-[10px] text-slate-400">
              {language === 'hi'
                ? '* भुगतान उपरांत प्राप्त 12-अंकों का UTR या रेफरेंस नंबर यहां दर्ज करें।'
                : '* Enter the 12-digit UTR or reference number received after payment.'}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-200 hover:bg-slate-300 text-slate-800 transition cursor-pointer"
          >
            {language === 'hi' ? 'रद्द करें' : 'Cancel'}
          </button>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleConfirm}
            className="px-5 py-2 rounded-xl text-xs font-black bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20 transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {language === 'hi' ? 'भुगतान पूर्ण दर्ज करें' : 'Confirm Payment Done'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
