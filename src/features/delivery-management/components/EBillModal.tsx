import React from 'react';
import { X, Printer, CheckCircle2, QrCode, FileText } from 'lucide-react';
import type { FarmerApplication } from '../types';

interface EBillModalProps {
  farmer: FarmerApplication | null;
  onClose: () => void;
  language: 'hi' | 'en';
}

export const EBillModal: React.FC<EBillModalProps> = ({ farmer, onClose, language }) => {
  if (!farmer || !farmer.eBill) return null;

  const bill = farmer.eBill;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[94vh] overflow-hidden shadow-2xl border border-slate-300 flex flex-col animate-in fade-in zoom-in-95 duration-150">
        {/* Top Action Bar */}
        <div className="px-6 py-3.5 bg-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-sm sm:text-base font-black text-white">
                {language === 'hi' ? 'आधिकारिक ई-बिल एवं प्रेषण चालान' : 'Official e-Bill & Delivery Challan'}
              </h3>
              <p className="text-[11px] text-slate-300 font-mono">
                {bill.eBillNo} • {bill.eBillDate}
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

        {/* Printable Bill Area */}
        <div className="p-6 overflow-y-auto space-y-5 text-slate-800 text-xs sm:text-sm">
          {/* Bill Letterhead */}
          <div className="border-b-2 border-slate-900 pb-4 text-center space-y-1">
            <div className="inline-block px-3 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-black uppercase tracking-wider mb-1">
              मध्य प्रदेश शासन • उद्यानिकी एवं खाद्य प्रसंस्करण विभाग (MPFSTS)
            </div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 uppercase">
              {farmer.vendorName}
            </h2>
            <p className="text-xs text-slate-600 font-medium">
              {bill.vendorAddress}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-bold text-slate-700 pt-1">
              <span>GSTIN: <strong className="font-mono">{bill.vendorGstin}</strong></span>
              <span>•</span>
              <span>e-Way Bill No: <strong className="font-mono text-[#0a4b8f]">{bill.eWayBillNo}</strong></span>
              <span>•</span>
              <span>Work Order: <strong className="font-mono">{farmer.workOrderNo}</strong></span>
            </div>
          </div>

          {/* Meta Grid: Invoice Info + Consignee Farmer Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            {/* Bill Details */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                {language === 'hi' ? 'ई-बिल एवं वाहन विवरण' : 'e-Bill & Transit Details'}
              </span>
              <div className="text-xs space-y-1">
                <div><span className="text-slate-500 font-semibold">e-Bill No:</span> <strong className="font-mono text-slate-900">{bill.eBillNo}</strong></div>
                <div><span className="text-slate-500 font-semibold">Date of Issue:</span> <strong className="font-mono text-slate-900">{bill.eBillDate}</strong></div>
                <div><span className="text-slate-500 font-semibold">Vehicle No:</span> <strong className="font-mono text-slate-900">{bill.vehicleNo}</strong></div>
                {bill.driverName && (
                  <div><span className="text-slate-500 font-semibold">Driver:</span> <strong className="text-slate-900">{bill.driverName} ({bill.driverMobile})</strong></div>
                )}
                <div><span className="text-slate-500 font-semibold">Destination:</span> <strong className="text-slate-900">MP Agro Central Hub / ADH {farmer.district}</strong></div>
              </div>
            </div>

            {/* Farmer / Beneficiary Details */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                {language === 'hi' ? 'लाभार्थी कृषक विवरण (Consignee)' : 'Beneficiary Farmer (Consignee)'}
              </span>
              <div className="text-xs space-y-1">
                <div><span className="text-slate-500 font-semibold">Farmer Name:</span> <strong className="text-slate-900">{language === 'hi' ? farmer.farmerNameHi : farmer.farmerName}</strong></div>
                <div><span className="text-slate-500 font-semibold">Father's Name:</span> <span className="text-slate-700">{farmer.fatherName}</span></div>
                <div><span className="text-slate-500 font-semibold">Location:</span> <span className="text-slate-700">{farmer.village}, Block: {farmer.block}, Dist: {farmer.district}</span></div>
                <div><span className="text-slate-500 font-semibold">Aadhaar (Masked):</span> <span className="font-mono text-slate-700">{farmer.aadhaarMasked}</span></div>
                <div><span className="text-slate-500 font-semibold">Area / Hectare:</span> <strong className="text-emerald-700">{farmer.hectareArea}</strong></div>
              </div>
            </div>
          </div>

          {/* Scheme Information Strip */}
          <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-bold text-sky-800 uppercase block">योजना एवं उप-योजना (Scheme & Sub-Scheme)</span>
              <strong className="text-[#0a4b8f]">{farmer.scheme}</strong>
              <div className="text-slate-600 text-[11px]">{farmer.subScheme} ({farmer.schemeType})</div>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold text-sky-800 uppercase block">अनुदान प्रतिशत (Subsidy %)</span>
              <strong className="text-emerald-700 text-sm">{farmer.subsidyPercentage}</strong>
            </div>
          </div>

          {/* Material Items Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
              <thead className="bg-slate-100 font-black text-slate-700 uppercase text-[10px]">
                <tr>
                  <th className="px-3 py-2">क्र.सं.</th>
                  <th className="px-3 py-2">सामग्री विवरण (Item Description)</th>
                  <th className="px-3 py-2">HSN</th>
                  <th className="px-3 py-2">मात्रा / वजन (Weight/Qty)</th>
                  <th className="px-3 py-2 text-right">दर (Rate)</th>
                  <th className="px-3 py-2 text-right">कर योग्य मूल्य</th>
                  <th className="px-3 py-2 text-right">GST (12%)</th>
                  <th className="px-3 py-2 text-right">कुल (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-medium">
                {bill.items.map((item) => (
                  <tr key={item.srNo} className="hover:bg-slate-50">
                    <td className="px-3 py-2 text-slate-500 font-bold">{item.srNo}</td>
                    <td className="px-3 py-2 font-bold text-slate-900">{item.itemDescription}</td>
                    <td className="px-3 py-2 font-mono text-slate-600">{item.hsnCode}</td>
                    <td className="px-3 py-2 font-semibold text-[#0a4b8f]">{item.quantityWeight}</td>
                    <td className="px-3 py-2 text-right font-mono">₹ {item.ratePerUnit.toLocaleString()}</td>
                    <td className="px-3 py-2 text-right font-mono">₹ {item.totalTaxable.toLocaleString()}</td>
                    <td className="px-3 py-2 text-right font-mono text-slate-600">₹ {item.gstAmount.toLocaleString()}</td>
                    <td className="px-3 py-2 text-right font-mono font-bold text-slate-900">₹ {item.grandTotal.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-slate-50 font-bold text-slate-900 border-t-2 border-slate-300">
                <tr>
                  <td colSpan={5} className="px-3 py-2 text-right">उप-कुल (Subtotal):</td>
                  <td className="px-3 py-2 text-right font-mono">₹ {bill.subTotal.toLocaleString()}</td>
                  <td className="px-3 py-2 text-right font-mono text-slate-600">₹ {bill.totalGst.toLocaleString()}</td>
                  <td className="px-3 py-2 text-right font-mono text-base font-black text-[#0a4b8f]">
                    ₹ {bill.grandTotal.toLocaleString()}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Financial Breakdown: Money Needed, Subsidy, Farmer Share */}
          <div className="grid grid-cols-3 gap-3 p-3.5 bg-amber-50/60 rounded-xl border border-amber-200 text-xs">
            <div>
              <span className="text-[10px] font-bold text-amber-800 uppercase block">कुल आवश्यक राशि (Money Needed)</span>
              <div className="text-base font-black text-slate-900 mt-0.5">{farmer.moneyNeeded}</div>
            </div>
            <div>
              <span className="text-[10px] font-bold text-emerald-800 uppercase block">
                अनुदान राशि (Subsidy - {farmer.subsidyPercentage})
              </span>
              <div className="text-base font-black text-emerald-700 mt-0.5">{farmer.subsidyAmount}</div>
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-600 uppercase block">कृषक अंश (Farmer Share)</span>
              <div className="text-base font-black text-slate-800 mt-0.5">{farmer.farmerShare}</div>
            </div>
          </div>

          {/* Declarations & Signatures */}
          <div className="pt-2 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 border border-slate-300 rounded-lg p-1 bg-white flex items-center justify-center">
                <QrCode className="w-14 h-14 text-slate-800" />
              </div>
              <div className="text-[11px] text-slate-500 space-y-0.5">
                <div className="flex items-center gap-1 text-emerald-700 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>MPFSTS e-Invoice Verified</span>
                </div>
                <div>Portal Generated IRN Digitally Signed</div>
                <div className="font-mono text-[10px]">Payment: {bill.paymentMode}</div>
              </div>
            </div>

            <div className="text-right space-y-1">
              <div className="text-[11px] font-bold text-slate-700">For {farmer.vendorName}</div>
              <div className="h-6"></div>
              <div className="font-semibold text-xs border-t border-slate-400 pt-1 text-slate-800">
                {bill.authorizedSignatory}
              </div>
              <div className="text-[10px] text-slate-400">(अधिकृत हस्ताक्षरकर्ता / Authorized Signatory)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
