import React, { useState } from 'react';
import {
  X,
  QrCode,
  Copy,
  Check,
  Building2,
  FileText,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import type { FarmerApplication } from '../types';

interface VendorPaymentQRModalProps {
  farmer: FarmerApplication | null;
  onClose: () => void;
  onConfirmPayment: (farmerId: string, txnId: string) => void;
  language: 'hi' | 'en';
}

export const VendorPaymentQRModal: React.FC<VendorPaymentQRModalProps> = ({
  farmer,
  onClose,
  onConfirmPayment,
  language,
}) => {
  if (!farmer) return null;

  const defaultTxnId = `UTR-SBIN-${new Date().getFullYear()}-${Math.floor(10000000 + Math.random() * 90000000)}`;
  const [txnId, setTxnId] = useState(farmer.vendorPaymentTxnId || defaultTxnId);
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Vendor sanitized UPI ID
  const vendorSlug = (farmer.vendorName || 'vendor')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 15);
  const upiId = `${vendorSlug}.settle@sbi`;
  const payeeName = farmer.vendorName || 'Empanelled Vendor Pvt Ltd';
  const amountToPay = farmer.billAmount || farmer.subsidyAmount || '₹ 49,200';
  const billRef = farmer.billNo || farmer.billFileName || `INV-${farmer.id}-2026`;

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
    }, 450);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 flex flex-col animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-[#0a4b8f] via-[#093c72] to-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-white/15 text-white flex items-center justify-center font-bold">
              <QrCode className="w-5 h-5 text-sky-200" />
            </span>
            <div>
              <h3 className="text-base font-black text-white">
                {language === 'hi'
                  ? 'वेंडर देय भुगतान (Bharat / UPI QR)'
                  : 'Vendor Bill Settlement (UPI QR)'}
              </h3>
              <p className="text-xs text-blue-200 font-mono truncate max-w-[280px]">
                {payeeName}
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
        <div className="p-6 space-y-4 text-slate-800 text-xs sm:text-sm">
          {/* Vendor & Bill Info Box */}
          <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-3.5 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase text-blue-800 tracking-wider flex items-center gap-1">
                <Building2 className="w-3 h-3 text-[#0a4b8f]" />
                {language === 'hi' ? 'प्राप्तकर्ता वेंडर विवरण' : 'Beneficiary Vendor'}
              </span>
              <span className="text-[10px] font-mono font-bold text-blue-700 bg-white px-2 py-0.5 rounded border border-blue-200">
                GSTIN: 23AAACJ1481H1ZG
              </span>
            </div>
            <div className="font-black text-slate-900 text-sm">{payeeName}</div>
            <div className="flex items-center justify-between text-xs text-slate-600 font-medium pt-1 border-t border-blue-200/60">
              <span className="flex items-center gap-1">
                <FileText className="w-3 h-3 text-slate-500" />
                {billRef}
              </span>
              <span className="font-mono text-slate-500">
                {farmer.id} • {farmer.farmerName}
              </span>
            </div>
          </div>

          {/* Amount Box */}
          <div className="text-center py-2.5 px-4 rounded-2xl bg-gradient-to-b from-emerald-50 to-teal-50 border border-emerald-200">
            <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
              {language === 'hi'
                ? 'देय वेंडर बिल राशि (Total Claim Payable)'
                : 'Vendor Claim Payable by MP Agro'}
            </span>
            <div className="text-2xl sm:text-3xl font-black text-emerald-700 mt-0.5">
              {amountToPay}
            </div>
          </div>

          {/* QR Code Graphic */}
          <div className="flex flex-col items-center justify-center space-y-2.5 pt-1">
            <div className="relative p-4 rounded-3xl bg-white border-2 border-[#0a4b8f] shadow-md">
              <svg
                className="w-44 h-44 sm:w-48 sm:h-48 text-slate-900"
                viewBox="0 0 160 160"
                fill="currentColor"
              >
                {/* Background */}
                <rect width="160" height="160" fill="white" />
                {/* Top-Left Corner Box */}
                <rect x="10" y="10" width="36" height="36" rx="4" fill="#0a4b8f" />
                <rect x="16" y="16" width="24" height="24" rx="2" fill="white" />
                <rect x="22" y="22" width="12" height="12" rx="1" fill="#0284c7" />

                {/* Top-Right Corner Box */}
                <rect x="114" y="10" width="36" height="36" rx="4" fill="#0a4b8f" />
                <rect x="120" y="16" width="24" height="24" rx="2" fill="white" />
                <rect x="126" y="22" width="12" height="12" rx="1" fill="#0284c7" />

                {/* Bottom-Left Corner Box */}
                <rect x="10" y="114" width="36" height="36" rx="4" fill="#0a4b8f" />
                <rect x="16" y="120" width="24" height="24" rx="2" fill="white" />
                <rect x="22" y="126" width="12" height="12" rx="1" fill="#0284c7" />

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

                {/* Center Badge */}
                <rect x="58" y="58" width="44" height="44" rx="8" fill="#0a4b8f" />
                <text
                  x="80"
                  y="77"
                  textAnchor="middle"
                  fill="white"
                  fontSize="9"
                  fontWeight="bold"
                  fontFamily="sans-serif"
                >
                  BHARAT
                </text>
                <text
                  x="80"
                  y="91"
                  textAnchor="middle"
                  fill="#7dd3fc"
                  fontSize="9"
                  fontWeight="bold"
                  fontFamily="sans-serif"
                >
                  QR / UPI
                </text>
              </svg>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold">
              <Smartphone className="w-4 h-4 text-[#0a4b8f]" />
              <span>
                {language === 'hi'
                  ? 'SBI YONO / PhonePe / GPay / Paytm / BHIM से स्कैन करें'
                  : 'Scan with SBI YONO, GPay, PhonePe, Paytm or BHIM'}
              </span>
            </div>
          </div>

          {/* Payee UPI & Virtual Settlement Account Information */}
          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 font-bold">
                {language === 'hi' ? 'वेंडर बैंक खाता:' : 'Vendor Bank Virtual A/c:'}
              </span>
              <span className="font-mono font-bold text-slate-800">
                SBIN0001429 • 38920194829
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 font-bold">
                {language === 'hi' ? 'वेंडर UPI आईडी:' : 'Vendor UPI ID:'}
              </span>
              <div className="flex items-center gap-1.5 font-mono font-bold text-[#0a4b8f] bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200/60">
                <span>{upiId}</span>
                <button
                  type="button"
                  onClick={handleCopyUpi}
                  className="hover:text-blue-900 cursor-pointer"
                  title="Copy UPI ID"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Transaction / UTR Entry */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
              {language === 'hi'
                ? 'बैंक UTR / लेनदेन क्रमांक (Txn Ref ID):'
                : 'Bank UTR / Transaction Reference ID:'}
            </label>
            <div className="relative">
              <input
                type="text"
                value={txnId}
                onChange={(e) => setTxnId(e.target.value)}
                placeholder="UTR-SBIN-2026-XXXXXXXX"
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-300 font-mono text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0a4b8f] focus:border-[#0a4b8f]"
              />
            </div>
            <p className="text-[10px] text-slate-400">
              {language === 'hi'
                ? '* वेंडर को भुगतान हस्तांतरण के पश्चात जनरेट हुआ बैंक UTR नंबर यहां दर्ज करें।'
                : '* Enter or verify the bank UTR reference number generated upon payment transfer.'}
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
            className="px-5 py-2 rounded-xl text-xs font-black bg-[#0a4b8f] hover:bg-blue-800 text-white shadow-md shadow-blue-900/20 transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>
              {language === 'hi' ? 'भुगतान पूर्ण दर्ज करें' : 'Confirm Payment Done'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
