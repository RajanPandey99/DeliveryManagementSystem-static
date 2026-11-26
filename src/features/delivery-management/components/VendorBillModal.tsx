import React, { useState, useEffect } from 'react';
import {
  X,
  Printer,
  FileText,
  UploadCloud,
  CheckCircle2,
  Package,
  AlertCircle,
  FileCheck,
  Eye,
} from 'lucide-react';
import type { FarmerApplication } from '../types';

interface VendorBillModalProps {
  farmer: FarmerApplication | null;
  mode?: 'upload' | 'view';
  onClose: () => void;
  onSubmitBill?: (
    farmerId: string,
    billData: {
      billNo: string;
      billDate: string;
      billAmount: string;
      billFileName?: string;
      billFileUrl?: string;
    }
  ) => void;
  language: 'hi' | 'en';
}

export const VendorBillModal: React.FC<VendorBillModalProps> = ({
  farmer,
  mode = 'upload',
  onClose,
  onSubmitBill,
  language,
}) => {
  if (!farmer) return null;

  const today = new Date().toISOString().split('T')[0];
  const [currentMode, setCurrentMode] = useState<'upload' | 'view'>(mode);

  // Form states
  const [billNo, setBillNo] = useState<string>(
    farmer.billNo || `INV-VEND-${farmer.id.replace('MP-2026-FST-', '')}-2026`
  );
  const [billDate, setBillDate] = useState<string>(farmer.billDate || today);
  const [billAmount, setBillAmount] = useState<string>(
    farmer.billAmount || farmer.subsidyAmount || '₹ 49,200'
  );
  const [fileName, setFileName] = useState<string>(
    farmer.billFileName || (farmer.billUploaded ? `Tax_Invoice_${farmer.id}.pdf` : '')
  );
  const [fileUrl, setFileUrl] = useState<string>(farmer.billFileUrl || '');
  const [notes, setNotes] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setCurrentMode(mode);
    setBillNo(farmer.billNo || `INV-VEND-${farmer.id.replace('MP-2026-FST-', '')}-2026`);
    setBillDate(farmer.billDate || today);
    setBillAmount(farmer.billAmount || farmer.subsidyAmount || '₹ 49,200');
    setFileName(farmer.billFileName || (farmer.billUploaded ? `Tax_Invoice_${farmer.id}.pdf` : ''));
    setFileUrl(farmer.billFileUrl || '');
  }, [farmer, mode]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMsg(null);
    const reader = new FileReader();
    reader.onload = (loadEvent) => {
      const result = loadEvent.target?.result as string;
      setFileName(file.name);
      setFileUrl(result);
    };
    reader.readAsDataURL(file);
  };

  const handleUseSampleInvoice = () => {
    setErrorMsg(null);
    setFileName(`Tax_Invoice_${farmer.vendorName.substring(0, 4).toUpperCase()}_${farmer.id}.pdf`);
    setFileUrl('data:application/pdf;base64,sample-tax-invoice');
    if (!billNo) {
      setBillNo(`INV-MPAGRO-${farmer.id.replace('MP-2026-FST-', '')}-2026`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!billNo.trim()) {
      setErrorMsg(language === 'hi' ? 'कृपया बिल / इनवॉइस नंबर दर्ज करें।' : 'Please enter Bill / Invoice Number.');
      return;
    }
    if (!billDate) {
      setErrorMsg(language === 'hi' ? 'कृपया बिल दिनांक दर्ज करें।' : 'Please enter Bill Date.');
      return;
    }
    if (!fileName) {
      setErrorMsg(language === 'hi' ? 'कृपया बिल दस्तावेज फाइल अपलोड करें।' : 'Please attach the bill document file.');
      return;
    }

    if (onSubmitBill) {
      onSubmitBill(farmer.id, {
        billNo: billNo.trim(),
        billDate,
        billAmount,
        billFileName: fileName,
        billFileUrl: fileUrl,
      });
    }
    onClose();
  };

  // Tax calculations
  const numericAmount = Number(billAmount.replace(/[^0-9.-]+/g, '')) || 49200;
  const taxableValue = Math.round(numericAmount / 1.12);
  const gstAmount = numericAmount - taxableValue;
  const cgstAmount = Math.round(gstAmount / 2);
  const sgstAmount = gstAmount - cgstAmount;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[94vh] overflow-hidden shadow-2xl border border-slate-300 flex flex-col animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-base font-black text-white">
                {currentMode === 'upload'
                  ? language === 'hi'
                    ? 'चरण 8: वेंडर सामग्री टैक्स बिल अपलोड'
                    : 'Stage 8: Vendor Material Tax Bill Upload'
                  : language === 'hi'
                  ? 'आधिकारिक वेंडर टैक्स इनवॉइस (बीजक)'
                  : 'Official Vendor Tax Invoice'}
              </h3>
              <p className="text-xs text-blue-200 font-mono">
                {farmer.vendorName} • {farmer.workOrderNo}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {currentMode === 'view' ? (
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{language === 'hi' ? 'प्रिंट' : 'Print'}</span>
              </button>
            ) : null}

            {farmer.billUploaded && (
              <button
                type="button"
                onClick={() => setCurrentMode(currentMode === 'upload' ? 'view' : 'upload')}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>
                  {currentMode === 'upload'
                    ? language === 'hi'
                      ? 'बिल देखें'
                      : 'View Bill'
                    : language === 'hi'
                    ? 'अपलोड फॉर्म'
                    : 'Upload Form'}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5 text-slate-800 text-xs sm:text-sm">

          {/* Consignment & Beneficiary Top Info Strip */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'hi' ? 'कृषक नाम / आईडी' : 'Farmer Name / ID'}
              </span>
              <div className="font-bold text-slate-900 mt-0.5">
                {language === 'hi' ? farmer.farmerNameHi : farmer.farmerName}
              </div>
              <div className="font-mono text-[10px] text-slate-500">{farmer.id}</div>
            </div>

            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'hi' ? 'स्थान' : 'Location'}
              </span>
              <div className="font-bold text-slate-900 mt-0.5">{farmer.district}</div>
              <div className="text-[10px] text-slate-500">{farmer.block}, {farmer.village}</div>
            </div>

            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'hi' ? 'कार्य आदेश / दिनांक' : 'Work Order / Date'}
              </span>
              <div className="font-mono font-bold text-blue-900 mt-0.5">{farmer.workOrderNo}</div>
              <div className="text-[10px] text-slate-500">{farmer.workOrderDate || farmer.dispatchDate}</div>
            </div>

            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'hi' ? 'सामग्री वितरण पावती' : 'Distribution Ack #'}
              </span>
              <div className="font-mono font-bold text-emerald-800 mt-0.5">
                {farmer.acknowledgementNo || `ACK-MPFSTS-${farmer.id}`}
              </div>
              <div className="text-[10px] text-emerald-600 font-bold">
                {language === 'hi' ? '✓ भौतिक वितरण सत्यापित' : '✓ Verified Delivered'}
              </div>
            </div>
          </div>

          {/* ========================================================
              DISPATCHED ITEMS DETAILS TABLE:
              item name | quantity | total | amount
             ======================================================== */}
          <div className="rounded-2xl border border-blue-200 overflow-hidden shadow-xs">
            <div className="bg-gradient-to-r from-blue-900 to-[#0a4b8f] px-4 py-2.5 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 text-sky-300" />
                <span className="font-black text-xs uppercase tracking-wide">
                  {language === 'hi'
                    ? 'प्रेषित सामग्री विवरण (वेंडर द्वारा आपूर्ति की गई सामग्री)'
                    : 'Dispatched Material Details (Supplied Items)'}
                </span>
              </div>
              <span className="text-[11px] font-bold text-sky-200">
                {language === 'hi' ? 'सत्यापित विवरण' : 'Verified by SDO'}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-blue-50/80 text-blue-950 font-black uppercase text-[10px] tracking-wider border-b border-blue-200">
                  <tr>
                    <th className="py-2.5 px-3 w-8">#</th>
                    <th className="py-2.5 px-3">
                      {language === 'hi' ? 'सामग्री का नाम (Item Name)' : 'Item Name'}
                    </th>
                    <th className="py-2.5 px-3">
                      {language === 'hi' ? 'मात्रा (Quantity)' : 'Quantity'}
                    </th>
                    <th className="py-2.5 px-3">
                      {language === 'hi' ? 'कुल (Total Units)' : 'Total'}
                    </th>
                    <th className="py-2.5 px-3 text-right">
                      {language === 'hi' ? 'राशि (Amount)' : 'Amount'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-blue-100 bg-white font-medium text-slate-800">
                  <tr>
                    <td className="py-3 px-3 font-mono font-bold text-slate-400">01</td>
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-900">{farmer.subScheme}</div>
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-semibold text-slate-800">{farmer.weightOrQuantity}</div>
                    </td>
                    <td className="py-3 px-3">
                      <span className="inline-block px-2 py-0.5 rounded-lg bg-blue-50 text-blue-900 border border-blue-200 font-bold text-[11px]">
                        {farmer.dispatchQty || '1 Set'}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <div className="font-black text-sm text-[#0a4b8f]">
                        {farmer.subsidyAmount}
                      </div>
                    </td>
                  </tr>
                </tbody>
                <tfoot className="bg-slate-50 border-t-2 border-blue-200 font-black text-xs text-slate-900">
                  <tr>
                    <td colSpan={3} className="py-2.5 px-3 text-right text-slate-600">
                      {language === 'hi' ? 'कुल देय दावा राशि (Total Claimable Amount):' : 'Total Claimable Amount:'}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="font-bold text-slate-700">1 Unit</span>
                    </td>
                    <td className="py-2.5 px-3 text-right text-sm font-black text-emerald-800">
                      {farmer.subsidyAmount}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* ========================================================
              MODE A: UPLOAD FORM
             ======================================================== */}
          {currentMode === 'upload' && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="border border-slate-200 rounded-2xl p-4 bg-white shadow-2xs space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                  <FileCheck className="w-4 h-4 text-[#0a4b8f]" />
                  <h4 className="font-black text-sm text-slate-900">
                    {language === 'hi' ? 'टैक्स बिल विवरण दर्ज करें' : 'Tax Invoice & Bill Submission Form'}
                  </h4>
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      {language === 'hi' ? 'इनवॉइस / बिल नंबर *' : 'Invoice / Bill Number *'}
                    </label>
                    <input
                      type="text"
                      value={billNo}
                      onChange={(e) => setBillNo(e.target.value)}
                      placeholder="e.g. INV-NETA-2026-9021"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono font-bold focus:outline-hidden focus:ring-2 focus:ring-[#0a4b8f]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      {language === 'hi' ? 'बिल दिनांक *' : 'Bill / Invoice Date *'}
                    </label>
                    <input
                      type="date"
                      value={billDate}
                      onChange={(e) => setBillDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold focus:outline-hidden focus:ring-2 focus:ring-[#0a4b8f]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      {language === 'hi' ? 'दावा राशि (GST सहित) *' : 'Claim Amount (Inc. GST) *'}
                    </label>
                    <input
                      type="text"
                      value={billAmount}
                      onChange={(e) => setBillAmount(e.target.value)}
                      placeholder="₹ 49,200"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-[#0a4b8f] focus:outline-hidden focus:ring-2 focus:ring-[#0a4b8f]"
                      required
                    />
                  </div>
                </div>

                {/* GST & HSN Breakdown preview */}
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                  <div>
                    <span className="text-slate-500 block">{language === 'hi' ? 'HSN कोड:' : 'HSN Code:'}</span>
                    <strong className="font-mono text-slate-900">842490</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">{language === 'hi' ? 'कर योग्य मूल्य:' : 'Taxable Value:'}</span>
                    <strong className="text-slate-900">₹ {taxableValue.toLocaleString('en-IN')}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">{language === 'hi' ? 'CGST (6%) + SGST (6%):' : 'CGST (6%) + SGST (6%):'}</span>
                    <strong className="text-slate-900">₹ {cgstAmount.toLocaleString('en-IN')} + ₹ {sgstAmount.toLocaleString('en-IN')}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">{language === 'hi' ? 'कुल बिल योग:' : 'Grand Total:'}</span>
                    <strong className="text-emerald-700">₹ {numericAmount.toLocaleString('en-IN')}</strong>
                  </div>
                </div>

                {/* File Upload Box */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    {language === 'hi' ? 'हस्ताक्षरित टैक्स बिल फाइल संलग्न करें (.PDF / .JPG) *' : 'Attach Signed Tax Invoice Document (.PDF / .JPG) *'}
                  </label>

                  <div className="border-2 border-dashed border-slate-300 hover:border-[#0a4b8f] rounded-2xl p-4 text-center transition bg-slate-50/50">
                    {fileName ? (
                      <div className="flex flex-col items-center gap-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-300 font-bold text-xs">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span className="font-mono">{fileName}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <label
                            htmlFor="bill-file-change"
                            className="text-xs text-[#0a4b8f] font-bold hover:underline cursor-pointer"
                          >
                            {language === 'hi' ? 'दूसरी फाइल चुनें' : 'Change File'}
                            <input
                              id="bill-file-change"
                              type="file"
                              accept="image/*,application/pdf"
                              onChange={handleFileUpload}
                              className="hidden"
                            />
                          </label>
                          <span className="text-slate-300">•</span>
                          <button
                            type="button"
                            onClick={() => {
                              setFileName('');
                              setFileUrl('');
                            }}
                            className="text-xs text-red-600 font-bold hover:underline cursor-pointer"
                          >
                            {language === 'hi' ? 'हटाएं' : 'Remove'}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <UploadCloud className="w-8 h-8 text-slate-400" />
                        <div className="text-xs text-slate-600 font-medium">
                          {language === 'hi'
                            ? 'अपनी हस्ताक्षरित इनवॉइस कॉपी यहाँ ड्रैग करें अथवा'
                            : 'Drag & drop signed invoice copy here, or'}
                        </div>
                        <div className="flex items-center gap-2 flex-wrap justify-center">
                          <label
                            htmlFor="bill-file-input"
                            className="px-3 py-1.5 rounded-xl bg-[#0a4b8f] hover:bg-blue-800 text-white font-bold text-xs shadow-xs cursor-pointer transition"
                          >
                            {language === 'hi' ? 'फाइल ब्राउज़ करें' : 'Browse File'}
                            <input
                              id="bill-file-input"
                              type="file"
                              accept="image/*,application/pdf"
                              onChange={handleFileUpload}
                              className="hidden"
                            />
                          </label>
                          <span className="text-xs text-slate-400">{language === 'hi' ? 'अथवा' : 'or'}</span>
                          <button
                            type="button"
                            onClick={handleUseSampleInvoice}
                            className="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 font-bold text-xs transition cursor-pointer"
                          >
                            {language === 'hi' ? 'नमूना इनवॉइस संलग्न करें' : 'Attach Sample Invoice'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {language === 'hi' ? 'वेंडर टिप्पणी (वैकल्पिक)' : 'Vendor Remarks (Optional)'}
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      language === 'hi'
                        ? 'सामग्री भौतिक रूप से कृषक को सुपुर्द, पावती सत्यापित।'
                        : 'Material physically handed over to farmer, acknowledgement verified.'
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-hidden focus:ring-2 focus:ring-[#0a4b8f]"
                  />
                </div>
              </div>

              {/* Form Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                >
                  {language === 'hi' ? 'रद्द करें' : 'Cancel'}
                </button>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#0a4b8f] hover:bg-blue-800 active:scale-95 text-white font-black text-xs shadow-md shadow-blue-900/20 flex items-center gap-2 transition cursor-pointer"
                >
                  <UploadCloud className="w-4 h-4" />
                  <span>
                    {language === 'hi'
                      ? 'बिल अपलोड करें एवं एमपी एग्रो को भेजें'
                      : 'Upload Bill & Submit to MP Agro'}
                  </span>
                </button>
              </div>
            </form>
          )}

          {/* ========================================================
              MODE B: VIEW INVOICE DOCUMENT
             ======================================================== */}
          {currentMode === 'view' && (
            <div className="space-y-4">
              <div className="bg-white p-6 rounded-2xl border-2 border-slate-300 shadow-sm space-y-5 font-sans">
                {/* Invoice Letterhead */}
                <div className="border-b-2 border-slate-800 pb-4 flex flex-col sm:flex-row justify-between items-start gap-4">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-blue-900">
                      {language === 'hi' ? 'पंजीकृत वेंडर / आपूर्तिकर्ता' : 'Registered Vendor / Supplier'}
                    </div>
                    <h2 className="text-lg font-black text-slate-900">{farmer.vendorName}</h2>
                    <p className="text-xs text-slate-600">
                      औद्योगिक क्षेत्र, गोविंदपुरा, भोपाल, मध्य प्रदेश - 462023
                    </p>
                    <p className="text-xs text-slate-700 font-mono mt-0.5">
                      <strong>GSTIN:</strong> 23AAACJ1481H1ZG | <strong>State:</strong> Madhya Pradesh (23)
                    </p>
                  </div>

                  <div className="sm:text-right bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <div className="text-xs font-black uppercase tracking-wider text-slate-900">
                      TAX INVOICE / कर बीजक
                    </div>
                    <div className="text-xs font-mono font-bold text-[#0a4b8f] mt-1">
                      {billNo || farmer.billNo || 'INV-2026-9021'}
                    </div>
                    <div className="text-[11px] text-slate-600 mt-0.5">
                      Date: {billDate || farmer.billDate || today}
                    </div>
                  </div>
                </div>

                {/* Billed To & Shipped To */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                    <div className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-1">
                      {language === 'hi' ? 'क्रेता / बीमित (Billed To):' : 'Billed To (Purchaser):'}
                    </div>
                    <div className="font-bold text-slate-900">
                      MP State Agro Industries Development Corp. Ltd.
                    </div>
                    <div className="text-slate-600">Panchanan Bhawan, Malviya Nagar, Bhopal (M.P.)</div>
                    <div className="font-mono text-slate-700 mt-1">GSTIN: 23AABCM3301L1Z9</div>
                  </div>

                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                    <div className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-1">
                      {language === 'hi' ? 'सामग्री प्राप्तकर्ता कृषक (Shipped To):' : 'Shipped To (Beneficiary):'}
                    </div>
                    <div className="font-bold text-slate-900">
                      {language === 'hi' ? farmer.farmerNameHi : farmer.farmerName} (S/o {farmer.fatherName})
                    </div>
                    <div className="text-slate-600">{farmer.village}, {farmer.block}, {farmer.district} (म.प्र.)</div>
                    <div className="font-mono text-slate-700 mt-1">
                      Mobile: {farmer.mobile} | Ack: {farmer.acknowledgementNo || `ACK-MPFSTS-${farmer.id}`}
                    </div>
                  </div>
                </div>

                {/* Items Sent Table */}
                <div className="rounded-xl border border-slate-300 overflow-hidden">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-100 text-slate-800 font-black uppercase text-[10px]">
                      <tr>
                        <th className="py-2.5 px-3">#</th>
                        <th className="py-2.5 px-3">{language === 'hi' ? 'विवरण (Item Description)' : 'Item Description'}</th>
                        <th className="py-2.5 px-3">HSN</th>
                        <th className="py-2.5 px-3">{language === 'hi' ? 'मात्रा (Qty)' : 'Quantity'}</th>
                        <th className="py-2.5 px-3">{language === 'hi' ? 'कुल (Total)' : 'Total'}</th>
                        <th className="py-2.5 px-3 text-right">{language === 'hi' ? 'मूल्य (Taxable)' : 'Taxable'}</th>
                        <th className="py-2.5 px-3 text-right">GST (12%)</th>
                        <th className="py-2.5 px-3 text-right">{language === 'hi' ? 'कुल राशि (Amount)' : 'Total Amount'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 font-medium">
                      <tr>
                        <td className="py-3 px-3 font-mono">1</td>
                        <td className="py-3 px-3">
                          <div className="font-bold text-slate-900">{farmer.subScheme}</div>
                          <div className="text-[10px] text-slate-500">{farmer.scheme}</div>
                        </td>
                        <td className="py-3 px-3 font-mono">842490</td>
                        <td className="py-3 px-3">{farmer.weightOrQuantity}</td>
                        <td className="py-3 px-3 font-bold">1 Set</td>
                        <td className="py-3 px-3 text-right font-mono">₹ {taxableValue.toLocaleString('en-IN')}</td>
                        <td className="py-3 px-3 text-right font-mono">₹ {gstAmount.toLocaleString('en-IN')}</td>
                        <td className="py-3 px-3 text-right font-bold text-slate-900 font-mono">
                          {billAmount || farmer.billAmount || farmer.subsidyAmount}
                        </td>
                      </tr>
                    </tbody>
                    <tfoot className="bg-slate-50 font-black text-xs border-t-2 border-slate-300">
                      <tr>
                        <td colSpan={7} className="py-2.5 px-3 text-right">
                          {language === 'hi' ? 'कुल इनवॉइस योग (Grand Total):' : 'Grand Total Payable:'}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono text-emerald-800 text-sm">
                          {billAmount || farmer.billAmount || farmer.subsidyAmount}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                {/* Footer Terms & Signatures */}
                <div className="flex flex-col sm:flex-row justify-between items-end gap-4 pt-4 border-t border-slate-200 text-xs">
                  <div className="text-slate-500 space-y-1">
                    <p className="font-semibold text-slate-700">Bank Details for Direct Settlement:</p>
                    <p>Bank: State Bank of India | A/C: 38921004910 | IFSC: SBIN0001452</p>
                    <p className="text-[11px]">Certified that the particulars given above are true and correct.</p>
                  </div>

                  <div className="text-right space-y-1">
                    <div className="inline-block p-2 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 font-bold text-[11px] mb-1">
                      ✓ Digitally Signed & Verified
                    </div>
                    <div className="font-black text-slate-900">{farmer.vendorName}</div>
                    <div className="text-[11px] text-slate-500">Authorised Signatory</div>
                  </div>
                </div>
              </div>

              {/* Action buttons in View Mode */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setCurrentMode('upload')}
                  className="px-4 py-2 rounded-xl border border-[#0a4b8f] text-[#0a4b8f] text-xs font-bold hover:bg-blue-50 transition cursor-pointer"
                >
                  {language === 'hi' ? 'बिल विवरण संशोधित करें' : 'Edit Bill Details'}
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition cursor-pointer"
                >
                  {language === 'hi' ? 'बंद करें' : 'Close'}
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
