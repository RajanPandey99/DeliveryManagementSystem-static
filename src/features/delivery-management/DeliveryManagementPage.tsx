import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  Search,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import {
  PageHead,
  Card,
  Kpi,
  KpiGrid,
  Button,
  Badge,
  useText,
  bi,
} from '../../shared/components/panel';
import type { Tone } from '../../shared/components/panel';
import {
  DELIVERY_HEADER,
  WORKFLOW_STAGES,
  DELIVERY_MANAGEMENT_STEPS,
  MATERIAL_SUPPLY_STEPS,
  REQUIRED_FEATURES,
  STATUS_RECOMMENDATIONS,
  KPI_SUMMARY,
} from './deliveryManagementData';
import type { DeliveryStep } from './deliveryManagementData';

const ACTOR_BADGE_STYLE: Record<DeliveryStep['actorCode'], string> = {
  adh: 'bg-sky-100 text-[#0a4b8f] border-sky-200',
  mp_agro: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  vendor: 'bg-violet-100 text-violet-900 border-violet-200',
  sdo: 'bg-amber-100 text-amber-900 border-amber-200',
  farmer: 'bg-green-100 text-green-900 border-green-300 font-extrabold',
};

export const DeliveryManagementPage: React.FC = () => {
  const tx = useText();
  const [activeTab, setActiveTab] = useState<'delivery' | 'supply'>('delivery');
  const [featureSearch, setFeatureSearch] = useState('');
  const [selectedStepIndex, setSelectedStepIndex] = useState<number | null>(null);

  const steps = activeTab === 'delivery' ? DELIVERY_MANAGEMENT_STEPS : MATERIAL_SUPPLY_STEPS;

  const filteredFeatures = useMemo(() => {
    if (!featureSearch.trim()) return REQUIRED_FEATURES;
    const q = featureSearch.toLowerCase();
    return REQUIRED_FEATURES.filter(
      (f) =>
        tx(f.title).toLowerCase().includes(q) ||
        tx(f.description).toLowerCase().includes(q) ||
        tx(f.category).toLowerCase().includes(q)
    );
  }, [featureSearch, tx]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex-1 bg-[#f4f7f4] text-slate-900 min-h-screen">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Page Head */}
        <PageHead
          crumbs={[
            bi('पोर्टल', 'Portal'),
            bi('वितरण प्रबंधन', 'Delivery Management'),
            activeTab === 'delivery'
              ? bi('डिलीवरी प्रबंधन प्रवाह', 'Delivery Workflow')
              : bi('सामग्री आपूर्ति प्रवाह', 'Material Supply Workflow'),
          ]}
          title={DELIVERY_HEADER.title}
          subtitle={DELIVERY_HEADER.subtitle}
          actions={
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={handlePrint}>
                <span className="inline-flex items-center gap-1.5">
                  <Printer className="w-4 h-4 text-slate-600" />
                  <span>{tx(bi('प्रक्रिया चार्ट प्रिंट करें', 'Print Process'))}</span>
                </span>
              </Button>
            </div>
          }
        />

        {/* Operational KPI Counters */}
        <KpiGrid cols={4}>
          {KPI_SUMMARY.map((kpi, idx) => (
            <Kpi
              key={idx}
              label={kpi.label}
              value={kpi.value}
              note={kpi.note}
              tone={kpi.tone}
            />
          ))}
        </KpiGrid>

        {/* Proposed Workflow Strip */}
        <Card
          title={bi('प्रस्तावित वर्कफ़्लो', 'Proposed Workflow')}
          headerRight={
            <span className="text-xs font-semibold text-slate-500">
              {tx(bi('ADH से किसान तक पूरी श्रृंखला', 'Complete chain from ADH to Farmer'))}
            </span>
          }
        >
          <div className="space-y-4">
            <p className="text-xs sm:text-sm text-slate-600">
              {tx(
                bi(
                  'प्रशासनिक स्वीकृति से लेकर वेंडर आपूर्ति एवं किसान द्वारा सामग्री प्राप्ति तक का निर्बाध प्रवाह:',
                  'Seamless flow from administrative sanction to vendor supply and farmer handover:'
                )
              )}
            </p>

            {/* Visual Workflow Steps */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-1">
              {WORKFLOW_STAGES.map((stage, idx) => {
                const isFinal = stage.isEnd;
                return (
                  <React.Fragment key={stage.id}>
                    <div
                      className={`group relative flex items-center gap-2 px-3.5 py-2.5 rounded-xl border transition-all duration-200 shadow-sm ${
                        isFinal
                          ? 'bg-amber-400 border-amber-500 text-slate-950 font-black shadow-amber-200/50'
                          : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                          isFinal ? 'bg-slate-900 text-amber-300' : 'bg-[#0a4b8f] text-white'
                        }`}
                      >
                        {idx + 1}
                      </div>
                      <div className="leading-tight">
                        <div className="text-xs sm:text-[13px] font-extrabold tracking-tight">
                          {tx(stage.name)}
                        </div>
                        <div
                          className={`text-[10px] hidden md:block mt-0.5 ${
                            isFinal ? 'text-slate-800 font-bold' : 'text-slate-500'
                          }`}
                        >
                          {tx(stage.role)}
                        </div>
                      </div>
                    </div>

                    {idx < WORKFLOW_STAGES.length - 1 && (
                      <span className="text-amber-500 font-black text-lg px-0.5 select-none shrink-0">
                        ›
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </Card>

        {/* Process Steps Section with Tabs */}
        <Card
          title={bi('प्रक्रिया के चरण', 'Process Steps')}
          headerRight={
            <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('delivery');
                  setSelectedStepIndex(null);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-black transition-all ${
                  activeTab === 'delivery'
                    ? 'bg-[#1f4d3a] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tx(bi('Delivery Management (ऑर्डर प्रवाह)', 'Delivery Management'))}
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('supply');
                  setSelectedStepIndex(null);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-black transition-all ${
                  activeTab === 'supply'
                    ? 'bg-[#1f4d3a] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tx(bi('Material Supply (सामग्री आपूर्ति)', 'Material Supply'))}
              </button>
            </div>
          }
        >
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                {activeTab === 'delivery'
                  ? tx(
                      bi(
                        'ऑर्डर स्वीकृति, वेंडर आमंत्रण, सत्यापन एवं वितरण प्रक्रिया के 8 चरण:',
                        '8 stages of order approval, vendor manifest, verification, and distribution:'
                      )
                    )
                  : tx(
                      bi(
                        'सामग्री उत्पादन, प्रेषण, गुणवत्ता परीक्षण एवं वितरण के 8 चरण:',
                        '8 stages of material manufacturing, dispatch, testing, and delivery:'
                      )
                    )}
              </p>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 w-fit">
                {steps.length} {tx(bi('चरण उपलब्ध', 'Stages Defined'))}
              </span>
            </div>

            {/* Vertical Chain Steps */}
            <ol className="relative border-l-2 border-[#cfd9d2] ml-4 sm:ml-6 my-4 space-y-5">
              {steps.map((step, idx) => {
                const isSelected = selectedStepIndex === idx;
                return (
                  <li
                    key={step.stepNumber}
                    className="relative pl-7 sm:pl-9 cursor-pointer group"
                    onClick={() => setSelectedStepIndex(isSelected ? null : idx)}
                  >
                    {/* Numbered circular bullet */}
                    <span
                      className={`absolute -left-[17px] top-1.5 w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-all shadow-sm ${
                        isSelected
                          ? 'bg-[#e0a82e] text-slate-950 scale-110 ring-4 ring-amber-100'
                          : 'bg-[#1f4d3a] text-white group-hover:bg-[#163a2b]'
                      }`}
                    >
                      {step.stepNumber}
                    </span>

                    {/* Step Card Box */}
                    <div
                      className={`p-4 rounded-xl border transition-all ${
                        isSelected
                          ? 'bg-amber-50/70 border-amber-300 shadow-md ring-1 ring-amber-200'
                          : 'bg-white hover:bg-slate-50/80 border-slate-200 hover:border-slate-300 shadow-sm'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-black border ${
                            ACTOR_BADGE_STYLE[step.actorCode]
                          }`}
                        >
                          {tx(step.actor)}
                        </span>
                        <span className="text-[11px] text-slate-400 font-semibold">
                          {tx(bi(`चरण ${step.stepNumber}`, `Step ${step.stepNumber}`))}
                        </span>
                      </div>

                      <p className="text-sm sm:text-[15px] font-bold text-slate-800 leading-snug">
                        {tx(step.description)}
                      </p>

                      {step.actionDetail && (
                        <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-start gap-1.5 text-xs text-slate-600">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                          <span>{tx(step.actionDetail)}</span>
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </Card>

        {/* Required Features Section */}
        <Card
          title={bi('आवश्यक फीचर्स (प्रस्तावित सिस्टम)', 'Required System Features')}
          headerRight={
            <div className="relative w-48 sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder={tx(bi('फीचर खोजें...', 'Search features...'))}
                value={featureSearch}
                onChange={(e) => setFeatureSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
              />
            </div>
          }
        >
          <div className="space-y-3">
            <p className="text-xs sm:text-sm text-slate-600">
              {tx(
                bi(
                  'प्रस्तावित सिस्टम में शामिल होने वाले 10 प्रमुख फीचर्स एवं उनकी परिचालन स्थिति:',
                  '10 core features integrated in the proposed system with operational scope:'
                )
              )}
            </p>

            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
                <thead className="bg-[#dcebe2] text-[#1f4d3a] font-extrabold">
                  <tr>
                    <th scope="col" className="px-4 py-3 w-16 text-center">
                      {tx(bi('क्र.', 'S.No.'))}
                    </th>
                    <th scope="col" className="px-4 py-3">
                      {tx(bi('फीचर', 'Feature'))}
                    </th>
                    <th scope="col" className="px-4 py-3">
                      {tx(bi('विवरण', 'Description'))}
                    </th>
                    <th scope="col" className="px-4 py-3">
                      {tx(bi('श्रेणी', 'Category'))}
                    </th>
                    <th scope="col" className="px-4 py-3 text-center">
                      {tx(bi('स्थिति', 'Status'))}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {filteredFeatures.map((feat) => {
                    const statusTone: Tone =
                      feat.status === 'core'
                        ? 'ok'
                        : feat.status === 'active'
                          ? 'info'
                          : 'neutral';
                    const statusLabel =
                      feat.status === 'core'
                        ? bi('अनिवार्य', 'Core')
                        : feat.status === 'active'
                          ? bi('सक्रिय', 'Active')
                          : bi('नियोजित', 'Planned');

                    return (
                      <tr key={feat.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="px-4 py-3 font-bold text-center text-slate-500">
                          {feat.id}
                        </td>
                        <td className="px-4 py-3 font-black text-slate-900 whitespace-nowrap">
                          {tx(feat.title)}
                        </td>
                        <td className="px-4 py-3 text-slate-700">
                          {tx(feat.description)}
                        </td>
                        <td className="px-4 py-3">
                          <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                            {tx(feat.category)}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <Badge tone={statusTone} text={statusLabel} />
                        </td>
                      </tr>
                    );
                  })}
                  {filteredFeatures.length === 0 && (
                    <tr>
                      <td colSpan={5} className="text-center py-6 text-slate-400">
                        {tx(bi('कोई फीचर नहीं मिला।', 'No features found.'))}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </Card>

        {/* Important Advice / Recommendations Section */}
        <div className="bg-[#fbefcf] border-l-4 border-[#e0a82e] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-[#e0a82e] text-slate-950 rounded-lg">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <h2 className="text-base sm:text-lg font-black text-slate-900">
              {tx(bi('महत्वपूर्ण सुझाव', 'Important Recommendation'))}
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">
            {tx(
              bi(
                'इस मॉड्यूल में Order Status और Material Delivery Status अलग-अलग रखे जाने चाहिए, ताकि यह स्पष्ट रहे कि किसान का ऑर्डर स्वीकृत हुआ है या सामग्री वेंडर द्वारा भेजी गई है, MP Agro को प्राप्त हुई है अथवा किसान को वितरित हो चुकी है:',
                'In this module, Order Status and Material Delivery Status should be tracked separately to distinguish between administrative order approval and physical material custody/delivery:'
              )
            )}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {STATUS_RECOMMENDATIONS.map((stat, i) => (
              <div
                key={i}
                className="bg-white/95 rounded-xl border border-amber-200 p-4 shadow-sm hover:shadow transition-shadow"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      stat.type === 'order' ? 'bg-[#0a4b8f]' : 'bg-emerald-600'
                    }`}
                  />
                  <h3 className="font-extrabold text-sm text-slate-900">{tx(stat.title)}</h3>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-800 mb-1.5">
                  {tx(stat.description)}
                </p>
                <p className="text-xs text-slate-500 leading-relaxed mb-3">
                  {tx(stat.meaning)}
                </p>
                <div className="bg-slate-50 rounded-lg px-2.5 py-1.5 border border-slate-200 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-bold">{tx(bi('मान:', 'Values:'))}</span>
                  <span className="font-bold text-slate-700">{tx(stat.example)}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-800">
            <span className="text-emerald-700">✓</span>
            <span>
              {tx(
                bi(
                  'इससे संपूर्ण प्रक्रिया की पारदर्शिता एवं जवाबदेही सुनिश्चित होगी।',
                  'This ensures complete transparency and accountability throughout the delivery cycle.'
                )
              )}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryManagementPage;
