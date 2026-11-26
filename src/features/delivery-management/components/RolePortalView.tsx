import React, { useState } from 'react';
import {
  Users,
  ArrowRight,
} from 'lucide-react';
import type { FarmerApplication, UserRole, StageId } from '../types';

interface RolePortalViewProps {
  farmers: FarmerApplication[];
  language: 'hi' | 'en';
  onSelectStage: (id: StageId) => void;
  onViewFarmer: (farmer: FarmerApplication) => void;
  onViewEBill?: (farmer: FarmerApplication) => void;
}

export const RolePortalView: React.FC<RolePortalViewProps> = ({
  farmers,
  language,
  onSelectStage,
  onViewFarmer,
}) => {
  const [activeRole, setActiveRole] = useState<UserRole>('adh');

  const roleDefinitions = [
    {
      id: 'krishak' as UserRole,
      titleHi: 'कृषक लॉगिन',
      titleEn: 'Krishak Portal',
      descHi: 'योजना में आवेदन, कृषक अंश भुगतान एवं भुगतान विवरण अपलोड।',
      descEn: 'Scheme application, farmer share payment, and payment proof upload.',
      modulesHi: [
        { name: 'योजना में आवेदन', stageId: 'stage-1-krishak-app' as StageId },
        { name: 'कृषक अंश भुगतान', stageId: 'stage-7-krishak-payment' as StageId },
        { name: 'भुगतान विवरण अपलोड', stageId: 'stage-7-krishak-payment' as StageId },
      ],
      modulesEn: [
        { name: 'Scheme Application', stageId: 'stage-1-krishak-app' as StageId },
        { name: 'Farmer Share Payment', stageId: 'stage-7-krishak-payment' as StageId },
        { name: 'Payment Proof Upload', stageId: 'stage-7-krishak-payment' as StageId },
      ],
    },
    {
      id: 'adh' as UserRole,
      titleHi: 'सहायक संचालक उद्यानिकी (ADH)',
      titleEn: 'ADH Portal (District)',
      descHi: 'कृषक सूची का घटकवार सत्यापन, MP Agro को सूची भेजना, सामग्री प्राप्ति स्वीकृति।',
      descEn: 'Component-wise farmer verification, forward list to MP Agro, material receiving acceptance.',
      modulesHi: [
        { name: 'कृषक सूची का घटकवार सत्यापन', stageId: 'stage-2-adh-component' as StageId },
        { name: 'MP Agro को सूची भेजना', stageId: 'stage-2-adh-component' as StageId },
        { name: 'सामग्री प्राप्ति स्वीकृति', stageId: 'stage-5-adh-receive' as StageId },
      ],
      modulesEn: [
        { name: 'Component-wise Farmer Verification', stageId: 'stage-2-adh-component' as StageId },
        { name: 'Forward List to MP Agro', stageId: 'stage-2-adh-component' as StageId },
        { name: 'Material Receiving Acceptance', stageId: 'stage-5-adh-receive' as StageId },
      ],
    },
    {
      id: 'mp_agro' as UserRole,
      titleHi: 'मध्य प्रदेश एग्रो (MP Agro)',
      titleEn: 'MP Agro Portal (State Nodal)',
      descHi: 'वेंडर चयन, घटकवार आवंटन, बिल सत्यापन एवं वेंडर भुगतान।',
      descEn: 'Vendor selection, component-wise allocation, bill verification, vendor payment.',
      modulesHi: [
        { name: 'वेंडर चयन एवं कार्यादेश आवंटन', stageId: 'stage-3-mp-agro-vendor' as StageId },
        { name: 'घटकवार आवंटन की स्थिति', stageId: 'stage-3-mp-agro-vendor' as StageId },
        { name: 'वेंडर बिल सत्यापन', stageId: 'stage-10-mp-agro-payment' as StageId },
        { name: 'वेंडर भुगतान एवं प्रमाण अपलोड', stageId: 'stage-10-mp-agro-payment' as StageId },
      ],
      modulesEn: [
        { name: 'Vendor Selection & Work Order', stageId: 'stage-3-mp-agro-vendor' as StageId },
        { name: 'Component-wise Allocation Status', stageId: 'stage-3-mp-agro-vendor' as StageId },
        { name: 'Vendor Bill Verification', stageId: 'stage-10-mp-agro-payment' as StageId },
        { name: 'Vendor Payment & Proof Upload', stageId: 'stage-10-mp-agro-payment' as StageId },
      ],
    },
    {
      id: 'vendor' as UserRole,
      titleHi: 'अनुबंधित वेंडर',
      titleEn: 'Empanelled Vendor Portal',
      descHi: 'सामग्री प्रेषण, डिस्पैच प्रविष्टि, बिल अपलोड एवं भुगतान स्थिति।',
      descEn: 'Material dispatch, portal dispatch entry, bill upload, and payment status.',
      modulesHi: [
        { name: 'सामग्री प्रेषण', stageId: 'stage-4-vendor-dispatch' as StageId },
        { name: 'पोर्टल पर डिस्पैच प्रविष्टि', stageId: 'stage-4-vendor-dispatch' as StageId },
        { name: 'सामग्री बिल अपलोड', stageId: 'stage-9-vendor-bill' as StageId },
        { name: 'भुगतान स्थिति एवं रसीद', stageId: 'stage-10-mp-agro-payment' as StageId },
      ],
      modulesEn: [
        { name: 'Material Dispatch', stageId: 'stage-4-vendor-dispatch' as StageId },
        { name: 'Portal Dispatch Entry', stageId: 'stage-4-vendor-dispatch' as StageId },
        { name: 'Material Bill Upload', stageId: 'stage-9-vendor-bill' as StageId },
        { name: 'Payment Status & Receipt', stageId: 'stage-10-mp-agro-payment' as StageId },
      ],
    },
    {
      id: 'sdo' as UserRole,
      titleHi: 'वरिष्ठ उद्यान विकास अधिकारी (SDO)',
      titleEn: 'SDO Portal (Block Level)',
      descHi: 'सामग्री प्राप्ति स्वीकृति, कृषक अंश सत्यापन एवं सामग्री वितरण प्रविष्टि।',
      descEn: 'Material receiving acceptance, farmer share verification, and material distribution entry.',
      modulesHi: [
        { name: 'सामग्री प्राप्ति स्वीकृति', stageId: 'stage-6-sdo-receive' as StageId },
        { name: 'कृषक अंश सत्यापन', stageId: 'stage-7-krishak-payment' as StageId },
        { name: 'सामग्री वितरण एवं OTP प्रविष्टि', stageId: 'stage-8-sdo-distribution' as StageId },
      ],
      modulesEn: [
        { name: 'Material Receiving Acceptance', stageId: 'stage-6-sdo-receive' as StageId },
        { name: 'Farmer Share Verification', stageId: 'stage-7-krishak-payment' as StageId },
        { name: 'Material Distribution & OTP Entry', stageId: 'stage-8-sdo-distribution' as StageId },
      ],
    },
  ];

  const currentRoleConfig = roleDefinitions.find((r) => r.id === activeRole) || roleDefinitions[1];

  const relevantFarmers = farmers.filter((f) => {
    if (activeRole === 'krishak') return f.currentStage === 1 || f.currentStage === 7;
    if (activeRole === 'adh') return f.currentStage === 1 || f.currentStage === 2 || f.currentStage === 5;
    if (activeRole === 'mp_agro') return f.currentStage === 3 || f.currentStage === 10;
    if (activeRole === 'vendor') return f.currentStage === 4 || f.currentStage === 9 || f.currentStage === 10;
    if (activeRole === 'sdo') return f.currentStage === 6 || f.currentStage === 7 || f.currentStage === 8;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-[#0a4b8f] text-white flex items-center justify-center font-black">
                <Users className="w-4 h-4" />
              </span>
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                {language === 'hi' ? 'भूमिका अनुसार मॉड्यूल पहुंच' : 'Role-wise Module Access Portal'}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              {language === 'hi'
                ? 'प्रत्येक प्रशासनिक एवं लाभार्थी भूमिका के लिए निर्धारित विशिष्ट कार्य एवं मॉड्यूल।'
                : 'Role-specific operational modules and task assignments as per DMS process specifications.'}
            </p>
          </div>
        </div>

        {/* Role Selection Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 pt-2 border-t border-slate-100">
          {roleDefinitions.map((role) => {
            const isSelected = activeRole === role.id;
            return (
              <button
                key={role.id}
                type="button"
                onClick={() => setActiveRole(role.id)}
                className={`p-3 rounded-2xl text-left transition cursor-pointer flex flex-col justify-between border ${
                  isSelected
                    ? 'bg-[#0a4b8f] text-white border-[#0a4b8f] shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="text-xs font-black mb-1">
                  {language === 'hi' ? role.titleHi : role.titleEn}
                </div>
                <div
                  className={`text-[10px] line-clamp-2 ${
                    isSelected ? 'text-blue-100' : 'text-slate-500'
                  }`}
                >
                  {language === 'hi' ? role.descHi : role.descEn}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Role Dedicated Modules Card */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-black text-slate-900">
              {language === 'hi' ? currentRoleConfig.titleHi : currentRoleConfig.titleEn} -{' '}
              {language === 'hi' ? 'मुख्य कार्य' : 'Authorized Modules'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {language === 'hi' ? currentRoleConfig.descHi : currentRoleConfig.descEn}
            </p>
          </div>
        </div>

        {/* Actionable Module Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {(language === 'hi' ? currentRoleConfig.modulesHi : currentRoleConfig.modulesEn).map(
            (mod, idx) => (
              <div
                key={idx}
                onClick={() => onSelectStage(mod.stageId)}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#0a4b8f] hover:bg-sky-50/50 cursor-pointer transition flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-[#0a4b8f] flex items-center justify-center font-bold text-xs shadow-xs group-hover:bg-[#0a4b8f] group-hover:text-white transition">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-bold text-slate-900 group-hover:text-[#0a4b8f] transition">
                    {mod.name}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0a4b8f] group-hover:translate-x-1 transition" />
              </div>
            )
          )}
        </div>

        {/* Active Records for this role */}
        <div className="pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-black uppercase text-slate-500 tracking-wider">
              {language === 'hi' ? 'इस भूमिका से संबंधित सक्रिय रिकॉर्ड' : 'Active Records for this Role'} (
              {relevantFarmers.length})
            </span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-100 text-slate-700 font-black uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3">#</th>
                  <th className="py-2.5 px-3">{language === 'hi' ? 'कृषक नाम' : 'Farmer Name'}</th>
                  <th className="py-2.5 px-3">{language === 'hi' ? 'जिला / ब्लॉक' : 'District / Block'}</th>
                  <th className="py-2.5 px-3">{language === 'hi' ? 'घटक / सामग्री' : 'Component / Material'}</th>
                  <th className="py-2.5 px-3">{language === 'hi' ? 'वर्तमान चरण' : 'Current Stage'}</th>
                  <th className="py-2.5 px-3 text-right">{language === 'hi' ? 'विवरण' : 'Action'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-medium text-slate-800">
                {relevantFarmers.map((f, i) => (
                  <tr key={f.id} className="hover:bg-slate-50 transition">
                    <td className="py-2.5 px-3 font-mono text-[11px] text-slate-400">{i + 1}</td>
                    <td className="py-2.5 px-3 font-bold text-slate-900">
                      <div>{language === 'hi' ? f.farmerNameHi : f.farmerName}</div>
                      <div className="text-[10px] font-mono text-slate-400">{f.id}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div>{f.district}</div>
                      <div className="text-[10px] text-slate-500">{f.block}</div>
                    </td>
                    <td className="py-2.5 px-3 max-w-xs truncate">{f.subScheme}</td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-100 text-sky-800">
                        {language === 'hi' ? `चरण ${f.currentStage}` : `Stage ${f.currentStage}`}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => onViewFarmer(f)}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 hover:bg-[#0a4b8f] hover:text-white transition cursor-pointer"
                      >
                        {language === 'hi' ? 'देखें' : 'View'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
