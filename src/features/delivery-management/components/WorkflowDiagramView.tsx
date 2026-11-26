import React from 'react';
import {
  GitFork,
  CheckCircle2,
  Check,
  ArrowDown,
} from 'lucide-react';
import type { StageId } from '../types';

interface WorkflowDiagramViewProps {
  language: 'hi' | 'en';
  onSelectStage: (id: StageId) => void;
}

export const WorkflowDiagramView: React.FC<WorkflowDiagramViewProps> = ({
  language,
  onSelectStage,
}) => {
  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-2">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-[#0a4b8f] text-white flex items-center justify-center font-black">
                <GitFork className="w-4 h-4" />
              </span>
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                {language === 'hi'
                  ? 'वितरण प्रबंधन प्रणाली - संपूर्ण प्रक्रिया प्रवाह चित्र'
                  : 'Delivery Management System - End-to-End Workflow Diagram'}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              {language === 'hi'
                ? 'कृषक आवेदन से लेकर वेंडर चयन, प्रेषण, दोहरी स्वीकृति, कृषक अंश, भौतिक वितरण एवं अंतिम बिल भुगतान का व्यवस्थित चक्र।'
                : 'End-to-end procedural workflow spanning application, vendor allocation, dual-level inward receipt, distribution, and vendor payment settlement.'}
            </p>
          </div>

          {/* Active Login Badge */}
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-slate-900 text-white shadow-xs border border-slate-800 shrink-0 self-end md:self-auto">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-black tracking-wide">
              {language === 'hi' ? 'प्रक्रिया मॉनिटर लॉगिन' : 'Workflow Monitor Login'}
            </span>
          </div>
        </div>
      </div>

      {/* Main Flowchart Area & Process Summary Side-by-Side */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Visual Flowchart */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-6">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wide">
              {language === 'hi' ? 'प्रक्रिया प्रवाह चरण' : 'Workflow Sequence'}
            </h3>
            <span className="text-xs font-bold text-slate-400">MPFSTS Workflow</span>
          </div>

          {/* Sequential Phase 1: Steps 1 to 3 */}
          <div className="space-y-3 max-w-lg mx-auto">
            {/* Step 1 */}
            <div
              onClick={() => onSelectStage('stage-1-adh-component')}
              className="p-3.5 rounded-2xl bg-blue-50 border border-blue-200 hover:border-blue-400 cursor-pointer transition flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-sm shrink-0">
                1
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-black uppercase text-blue-700">
                  {language === 'hi' ? 'ADH लॉगिन' : 'ADH Login'}
                </div>
                <div className="text-xs font-black text-slate-900">
                  {language === 'hi' ? 'घटकवार कृषक सूची तैयार करना व MP Agro को प्रेषण' : 'Component-wise Farmer List & Forward to MP Agro'}
                </div>
              </div>
            </div>

            <div className="flex justify-center text-slate-300">
              <ArrowDown className="w-4 h-4" />
            </div>

            {/* Step 2 */}
            <div
              onClick={() => onSelectStage('stage-2-mp-agro-vendor')}
              className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 hover:border-amber-400 cursor-pointer transition flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-xl bg-amber-600 text-white flex items-center justify-center font-black text-sm shrink-0">
                2
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-black uppercase text-amber-700">
                  {language === 'hi' ? 'MP Agro लॉगिन' : 'MP Agro Login'}
                </div>
                <div className="text-xs font-black text-slate-900">
                  {language === 'hi' ? 'घटकवार वेंडर चयन एवं सूची आवंटन' : 'Vendor Selection & Quota Allocation'}
                </div>
              </div>
            </div>

            <div className="flex justify-center text-slate-300">
              <ArrowDown className="w-4 h-4" />
            </div>

            {/* Step 3 */}
            <div
              onClick={() => onSelectStage('stage-3-vendor-dispatch')}
              className="p-3.5 rounded-2xl bg-indigo-50 border border-indigo-200 hover:border-indigo-400 cursor-pointer transition flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black text-sm shrink-0">
                3
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-black uppercase text-indigo-700">
                  {language === 'hi' ? 'वेंडर लॉगिन' : 'Vendor Login'}
                </div>
                <div className="text-xs font-black text-slate-900">
                  {language === 'hi' ? 'जिला व ब्लॉक स्तर पर सामग्री प्रेषण एवं पोर्टल प्रविष्टि' : 'Material Dispatch & Portal Dispatch Entry'}
                </div>
              </div>
            </div>
          </div>

          {/* Two Branches Fork */}
          <div className="pt-2">
            <div className="text-center font-bold text-xs text-slate-400 mb-3 uppercase tracking-wider">
              {language === 'hi' ? 'समानांतर प्रक्रिया शाखाएं' : 'Parallel Process Branches'}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Branch A: Material Inward & Farmer Delivery */}
              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-3">
                <div className="text-xs font-black text-emerald-800 pb-1 border-b border-emerald-200 uppercase">
                  {language === 'hi' ? 'शाखा अ: सामग्री प्राप्ति एवं कृषक वितरण' : 'Branch A: Receiving & Delivery'}
                </div>

                <div
                  onClick={() => onSelectStage('stage-4-adh-receive')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 cursor-pointer transition"
                >
                  <div className="text-[10px] font-bold text-slate-500">4. ADH Login</div>
                  <div className="text-xs font-bold text-slate-900">
                    {language === 'hi' ? 'सामग्री प्राप्ति की जांच व स्वीकृति' : 'ADH Material Receiving Acceptance'}
                  </div>
                </div>

                <div
                  onClick={() => onSelectStage('stage-5-sdo-receive')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 cursor-pointer transition"
                >
                  <div className="text-[10px] font-bold text-slate-500">5. SDO Login</div>
                  <div className="text-xs font-bold text-slate-900">
                    {language === 'hi' ? 'ब्लॉक डिपो सामग्री प्राप्ति स्वीकृति' : 'SDO Material Receiving Acceptance'}
                  </div>
                </div>

                <div
                  onClick={() => onSelectStage('stage-6-krishak-payment')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 cursor-pointer transition"
                >
                  <div className="text-[10px] font-bold text-slate-500">6. Krishak Login</div>
                  <div className="text-xs font-bold text-slate-900">
                    {language === 'hi' ? 'कृषक अंश राशि जमा व भुगतान विवरण' : 'Farmer Share Deposit & Proof Upload'}
                  </div>
                </div>

                <div
                  onClick={() => onSelectStage('stage-7-sdo-distribution')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 cursor-pointer transition"
                >
                  <div className="text-[10px] font-bold text-slate-500">7. SDO Login</div>
                  <div className="text-xs font-bold text-slate-900">
                    {language === 'hi' ? 'सत्यापन उपरांत कृषक वितरण व OTP प्रविष्टि' : 'Material Distribution to Farmer & OTP'}
                  </div>
                </div>
              </div>

              {/* Branch B: Vendor Billing & MP Agro Payment */}
              <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-200 space-y-3">
                <div className="text-xs font-black text-purple-800 pb-1 border-b border-purple-200 uppercase">
                  {language === 'hi' ? 'शाखा ब: वेंडर बिलिंग एवं भुगतान' : 'Branch B: Billing & Payment'}
                </div>

                <div
                  onClick={() => onSelectStage('stage-8-vendor-bill')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 hover:border-purple-500 cursor-pointer transition"
                >
                  <div className="text-[10px] font-bold text-slate-500">8. Vendor Login</div>
                  <div className="text-xs font-bold text-slate-900">
                    {language === 'hi' ? 'सामग्री टैक्स बिल अपलोड करना' : 'Material Tax Bill Upload'}
                  </div>
                </div>

                <div
                  onClick={() => onSelectStage('stage-9-mp-agro-payment')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 hover:border-purple-500 cursor-pointer transition"
                >
                  <div className="text-[10px] font-bold text-slate-500">9. MP Agro Login</div>
                  <div className="text-xs font-bold text-slate-900">
                    {language === 'hi' ? 'प्रस्तुत बिल का परीक्षण, सत्यापन व भुगतान' : 'Bill Examination & Payment'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Process Completed Banner */}
          <div className="p-4 rounded-2xl bg-emerald-700 text-white text-center space-y-1 shadow-xs">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/20 text-xs font-black">
              <CheckCircle2 className="w-4 h-4 text-emerald-300" />
              <span>{language === 'hi' ? 'प्रक्रिया पूर्ण' : 'Process Completed'}</span>
            </div>
            <div className="text-xs font-bold text-emerald-100">
              {language === 'hi'
                ? 'सभी संबंधित लॉगिन पर वास्तविक समय में वितरण एवं भुगतान रिपोर्ट प्रदर्शित होगी।'
                : 'Real-time material distribution and payment status report accessible across all relevant logins.'}
            </div>
          </div>
        </div>

        {/* Right 1 Col: Process Summary by 5 Roles & Key Features */}
        <div className="space-y-6">
          {/* Process Summary by 5 Roles */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wide border-b border-slate-100 pb-2">
              {language === 'hi' ? 'भूमिका अनुसार मुख्य कार्य' : 'Process Summary by Role'}
            </h3>

            <div className="space-y-3">
              <div className="p-3 rounded-2xl bg-sky-50 border border-sky-100 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-sky-600 text-white text-[10px] font-black flex items-center justify-center">
                    1
                  </span>
                  <span className="font-black text-xs text-sky-900">
                    {language === 'hi' ? 'कृषक लॉगिन' : 'Krishak Login'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 pl-7 font-medium">
                  {language === 'hi'
                    ? 'योजना में आवेदन, कृषक अंश भुगतान, भुगतान विवरण अपलोड।'
                    : 'Scheme Application, Farmer Share Payment, Payment Details Upload.'}
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-blue-50 border border-blue-100 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-[10px] font-black flex items-center justify-center">
                    2
                  </span>
                  <span className="font-black text-xs text-blue-900">
                    {language === 'hi' ? 'ADH लॉगिन' : 'ADH Login'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 pl-7 font-medium">
                  {language === 'hi'
                    ? 'कृषक चयन, घटकवार सूची तैयार करना, MP Agro को प्रेषण, सामग्री प्राप्ति स्वीकृति।'
                    : 'Farmer Selection, Component-wise List, Forward to MP Agro, Material Receiving.'}
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-amber-50 border border-amber-100 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-600 text-white text-[10px] font-black flex items-center justify-center">
                    3
                  </span>
                  <span className="font-black text-xs text-amber-900">
                    {language === 'hi' ? 'MP Agro लॉगिन' : 'MP Agro Login'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 pl-7 font-medium">
                  {language === 'hi'
                    ? 'वेंडर चयन, घटकवार आवंटन, बिल सत्यापन, वेंडर भुगतान।'
                    : 'Vendor Selection, Allocation, Bill Verification, Vendor Payment.'}
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-indigo-50 border border-indigo-100 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] font-black flex items-center justify-center">
                    4
                  </span>
                  <span className="font-black text-xs text-indigo-900">
                    {language === 'hi' ? 'वेंडर लॉगिन' : 'Vendor Login'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 pl-7 font-medium">
                  {language === 'hi'
                    ? 'सामग्री प्रेषण, पोर्टल पर प्रविष्टि, बिल अपलोड, भुगतान स्थिति देखना।'
                    : 'Material Dispatch, Dispatch Entry, Bill Upload, View Payment Status.'}
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-100 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[10px] font-black flex items-center justify-center">
                    5
                  </span>
                  <span className="font-black text-xs text-emerald-900">
                    {language === 'hi' ? 'SDO लॉगिन' : 'SDO Login'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 pl-7 font-medium">
                  {language === 'hi'
                    ? 'सामग्री प्राप्ति स्वीकृति, कृषक अंश सत्यापन, सामग्री वितरण प्रविष्टि।'
                    : 'Material Receiving Acceptance, Payment Verification, Distribution Entry.'}
                </p>
              </div>
            </div>
          </div>

          {/* Key System Features */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wide border-b border-slate-100 pb-2">
              {language === 'hi' ? 'प्रमुख विशेषताएं' : 'Key Features'}
            </h3>

            <div className="space-y-2 text-xs font-bold text-slate-700">
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{language === 'hi' ? 'शुरुआत से अंत तक ऑनलाइन ट्रैकिंग' : 'End-to-End Tracking'}</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{language === 'hi' ? 'वास्तविक समय रिपोर्ट' : 'Real-time Reports'}</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{language === 'hi' ? 'डेटा सत्यापन एवं ऑडिट ट्रेल' : 'Data Validation & Audit Trail'}</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{language === 'hi' ? 'कृषक एवं वेंडर भुगतान ट्रैकिंग' : 'Payment Tracking (Farmer & Vendor)'}</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{language === 'hi' ? 'डिजिटल दस्तावेज प्रबंधन' : 'Document Management'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
