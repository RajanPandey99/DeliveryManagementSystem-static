import React, { useState } from 'react';
import {
  CheckCircle2,
  Search,
  ShieldCheck,
  X,
  FileText,
  ArrowRight,
  Building2,
  Filter,
  CheckCheck,
} from 'lucide-react';
import type { FarmerApplication, StageConfig } from './types';

interface StageViewProps {
  stage: StageConfig;
  farmers: FarmerApplication[];
  onViewFarmer: (farmer: FarmerApplication) => void;
  onViewEBill: (farmer: FarmerApplication) => void;
  onAdvanceFarmer: (farmerId: string, extraData?: Partial<FarmerApplication>) => void;
  onAdvanceMultipleFarmers: (farmerIds: string[], extraData?: Partial<FarmerApplication>) => void;
  onToggleReceivingStatus?: (farmerId: string, field: 'mpAgroStatus' | 'adhStatus') => void;
  onBatchToggleReceivingStatus?: (farmerIds: string[], field: 'mpAgroStatus' | 'adhStatus', status: 'Received' | 'Pending') => void;
  language: 'hi' | 'en';
}

const EMPANELLED_VENDORS = [
  'Netafim Irrigation India Pvt Ltd',
  'Jain Irrigation Systems Ltd',
  'Finolex Plasson Industries Pvt Ltd',
  'EPC Mahindra Agrotech Ltd',
  'MP State Agro Industries Development Corp',
];

export const StageView: React.FC<StageViewProps> = ({
  stage,
  farmers,
  onViewFarmer,
  onViewEBill,
  onAdvanceFarmer,
  onAdvanceMultipleFarmers,
  onToggleReceivingStatus,
  onBatchToggleReceivingStatus,
  language,
}) => {
  const [search, setSearch] = useState('');
  
  // ADH Scheme, Sub-scheme, Scheme-Type, and Block selection filters
  const [schemeFilter, setSchemeFilter] = useState<string>('All');
  const [subSchemeFilter, setSubSchemeFilter] = useState<string>('All');
  const [schemeTypeFilter, setSchemeTypeFilter] = useState<string>('All');
  const [blockFilter, setBlockFilter] = useState<string>('All');

  // Receiving status filter for Stage 4 & 5
  const [receivingFilter, setReceivingFilter] = useState<'All' | 'Received' | 'Pending'>('All');

  // Multi-selection checkboxes
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // MP Agro Multi-Vendor Selection (Stage 2)
  const [selectedMpAgroVendors, setSelectedMpAgroVendors] = useState<string[]>([
    'Netafim Irrigation India Pvt Ltd',
  ]);

  // Per-row vendor for Stage 2 fallback
  const [rowVendors, setRowVendors] = useState<Record<string, string>>({});

  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Distinct Filter Option Sets
  const allSchemes = ['All', ...Array.from(new Set(farmers.map((f) => f.scheme))).sort()];
  const allSubSchemes = ['All', ...Array.from(new Set(farmers.map((f) => f.subScheme))).sort()];
  const allSchemeTypes = ['All', ...Array.from(new Set(farmers.map((f) => f.schemeType))).sort()];
  const allBlocks = ['All', ...Array.from(new Set(farmers.map((f) => f.block))).sort()];

  // Filter farmers currently at this stage
  const stageFarmers = farmers.filter((f) => f.currentStage === stage.stageNumber);

  // Filter by Scheme, SubScheme, SchemeType, Block, Receiving Status and Search
  const filtered = stageFarmers.filter((f) => {
    const matchesScheme = schemeFilter === 'All' || f.scheme === schemeFilter;
    const matchesSubScheme = subSchemeFilter === 'All' || f.subScheme === subSchemeFilter;
    const matchesSchemeType = schemeTypeFilter === 'All' || f.schemeType === schemeTypeFilter;
    const matchesBlock = blockFilter === 'All' || f.block === blockFilter;

    let matchesReceiving = true;
    if (stage.stageNumber === 4 && receivingFilter !== 'All') {
      matchesReceiving = f.mpAgroStatus === receivingFilter;
    } else if (stage.stageNumber === 5 && receivingFilter !== 'All') {
      matchesReceiving = f.adhStatus === receivingFilter;
    }

    const matchesSearch =
      f.id.toLowerCase().includes(search.toLowerCase()) ||
      f.farmerName.toLowerCase().includes(search.toLowerCase()) ||
      f.farmerNameHi.includes(search) ||
      f.block.toLowerCase().includes(search.toLowerCase()) ||
      f.scheme.toLowerCase().includes(search.toLowerCase()) ||
      f.subScheme.toLowerCase().includes(search.toLowerCase()) ||
      f.schemeType.toLowerCase().includes(search.toLowerCase());

    return (
      matchesScheme &&
      matchesSubScheme &&
      matchesSchemeType &&
      matchesBlock &&
      matchesReceiving &&
      matchesSearch
    );
  });

  // Checkbox Selection Helpers
  const isAllSelected = filtered.length > 0 && filtered.every((f) => selectedIds.includes(f.id));

  const toggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((f) => f.id));
    }
  };

  const toggleSelectRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Toggle MP Agro Vendor Checkbox (Multiple Vendors)
  const toggleVendorSelection = (vendor: string) => {
    setSelectedMpAgroVendors((prev) =>
      prev.includes(vendor)
        ? prev.length > 1
          ? prev.filter((v) => v !== vendor)
          : prev // keep at least one
        : [...prev, vendor]
    );
  };

  // Single Farmer Action
  const handleSingleAction = (farmer: FarmerApplication) => {
    if (stage.stageNumber === 2) {
      const vendorName = rowVendors[farmer.id] || selectedMpAgroVendors.join(', ') || farmer.vendorName;
      onAdvanceFarmer(farmer.id, {
        vendorAssigned: true,
        vendorName,
        assignedVendors: [vendorName],
        workOrderDate: new Date().toISOString().split('T')[0],
      });
    } else if (stage.stageNumber === 3) {
      const now = new Date().toISOString().split('T')[0];
      const eBillNo = `EB-VEND-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const eWayBillNo = `2418-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`;
      onAdvanceFarmer(farmer.id, {
        packed: true,
        eBillGenerated: true,
        dispatchDate: now,
        mpAgroStatus: 'Pending',
        eBill: farmer.eBill || {
          eBillNo,
          eBillDate: now,
          eWayBillNo,
          vehicleNo: 'MP-04-HE-8921',
          driverName: 'रामगोपाल यादव',
          driverMobile: '9826119820',
          vendorGstin: '23AAACJ1481H1ZG',
          vendorAddress: `${farmer.vendorName}, Industrial Growth Centre, Bhopal (MP)`,
          items: [
            {
              srNo: 1,
              itemDescription: `${farmer.subScheme} Components & Standard Fitment`,
              hsnCode: '842490',
              quantityWeight: farmer.weightOrQuantity,
              ratePerUnit: 34000,
              totalTaxable: 34000,
              gstRate: 12,
              gstAmount: 4080,
              grandTotal: 38080,
            },
          ],
          subTotal: 34000,
          totalGst: 4080,
          grandTotal: 38080,
          paymentMode: 'MPFSTS DBT Escrow Account',
          authorizedSignatory: 'Branch Logistics Head',
        },
      });
    } else if (stage.stageNumber === 4) {
      onAdvanceFarmer(farmer.id, { adhStatus: 'Pending' });
    } else if (stage.stageNumber === 5) {
      onAdvanceFarmer(farmer.id, {
        forwardedToBlock: true,
        blockDispatchDate: new Date().toISOString().split('T')[0],
      });
    } else if (stage.stageNumber === 6) {
      onAdvanceFarmer(farmer.id, {
        sdhoVerified: true,
        sdhoVerificationDate: new Date().toISOString().split('T')[0],
      });
    } else if (stage.stageNumber === 7) {
      onAdvanceFarmer(farmer.id, {
        delivered: true,
        deliveredDate: new Date().toISOString().split('T')[0],
        otpVerified: true,
        otpTransactionId: `OTP-${Math.floor(100000 + Math.random() * 900000)}`,
        acknowledgementNo: `ACK-MPFSTS-${farmer.id}`,
      });
    } else {
      onAdvanceFarmer(farmer.id);
    }

    setSuccessToast(
      language === 'hi'
        ? `आवेदन ${farmer.id} सफलता पूर्वक अगले चरण में प्रेषित कर दिया गया!`
        : `Application ${farmer.id} successfully forwarded!`
    );
    setTimeout(() => setSuccessToast(null), 3500);
  };

  // Batch Forward Selected Applications
  const handleBatchForward = () => {
    if (selectedIds.length === 0) return;

    if (stage.stageNumber === 2) {
      // MP Agro Vendor Assignment for all checked
      const vendorString = selectedMpAgroVendors.join(', ');
      onAdvanceMultipleFarmers(selectedIds, {
        vendorAssigned: true,
        vendorName: vendorString,
        assignedVendors: selectedMpAgroVendors,
        workOrderDate: new Date().toISOString().split('T')[0],
      });
      setSuccessToast(
        language === 'hi'
          ? `चयनित ${selectedIds.length} आवेदन सफलतापूर्वक चयनित वेंडरों (${vendorString}) को प्रेषित कर दिए गए!`
          : `${selectedIds.length} applications forwarded to selected vendors (${vendorString})!`
      );
    } else if (stage.stageNumber === 3) {
      // Vendor packing & e-Bills
      const now = new Date().toISOString().split('T')[0];
      onAdvanceMultipleFarmers(selectedIds, {
        packed: true,
        eBillGenerated: true,
        dispatchDate: now,
        mpAgroStatus: 'Pending',
      });
      setSuccessToast(
        language === 'hi'
          ? `चयनित ${selectedIds.length} आवेदनों की पैकिंग पूर्ण व e-Bill सृजित कर प्रेषित कर दिए गए!`
          : `Packed & generated e-Bill for ${selectedIds.length} applications!`
      );
    } else if (stage.stageNumber === 4) {
      // Only forward those marked as 'Received'
      const eligibleIds = selectedIds.filter(
        (id) => stageFarmers.find((f) => f.id === id)?.mpAgroStatus === 'Received'
      );
      if (eligibleIds.length === 0) {
        alert(
          language === 'hi'
            ? 'कृपया पहले चयनित आवेदनों की स्थिति "Received" दर्ज करें!'
            : 'Please mark selected applications as Received first before forwarding!'
        );
        return;
      }
      onAdvanceMultipleFarmers(eligibleIds, { adhStatus: 'Pending' });
      setSuccessToast(
        language === 'hi'
          ? `चयनित ${eligibleIds.length} प्राप्त आवेदन जिला ADH को अग्रेषित कर दिए गए!`
          : `${eligibleIds.length} received applications forwarded to District ADH!`
      );
    } else if (stage.stageNumber === 5) {
      // ADH forwards to respected block
      const eligibleIds = selectedIds.filter(
        (id) => stageFarmers.find((f) => f.id === id)?.adhStatus === 'Received'
      );
      if (eligibleIds.length === 0) {
        alert(
          language === 'hi'
            ? 'कृपया पहले चयनित आवेदनों की प्राप्ति (Received) दर्ज करें!'
            : 'Please mark selected applications as Received first before forwarding to blocks!'
        );
        return;
      }
      onAdvanceMultipleFarmers(eligibleIds, {
        forwardedToBlock: true,
        blockDispatchDate: new Date().toISOString().split('T')[0],
      });
      setSuccessToast(
        language === 'hi'
          ? `चयनित ${eligibleIds.length} आवेदन संबंधित विकासखंड (Respected Block) को प्रेषित कर दिए गए!`
          : `${eligibleIds.length} applications dispatched to their respected blocks!`
      );
    } else if (stage.stageNumber === 6) {
      // SDHO verify
      onAdvanceMultipleFarmers(selectedIds, {
        sdhoVerified: true,
        sdhoVerificationDate: new Date().toISOString().split('T')[0],
      });
      setSuccessToast(
        language === 'hi'
          ? `चयनित ${selectedIds.length} आवेदनों का SDHO सत्यापन पूर्ण कर वितरण चरण में भेजा गया!`
          : `SDHO verification completed for ${selectedIds.length} applications!`
      );
    } else if (stage.stageNumber === 7) {
      // Final delivery
      const now = new Date().toISOString().split('T')[0];
      onAdvanceMultipleFarmers(selectedIds, {
        delivered: true,
        deliveredDate: now,
        otpVerified: true,
      });
      setSuccessToast(
        language === 'hi'
          ? `चयनित ${selectedIds.length} कृषकों को सामग्री वितरण व OTP सत्यापन संपन्न!`
          : `Delivered to ${selectedIds.length} farmers successfully!`
      );
    } else {
      // Stage 1 (ADH Review)
      onAdvanceMultipleFarmers(selectedIds, {
        adhChecked: true,
        adhReviewedDate: new Date().toISOString().split('T')[0],
      });
      setSuccessToast(
        language === 'hi'
          ? `चयनित ${selectedIds.length} आवेदन समीक्षा उपरांत MP Agro (राज्य स्तर) को प्रेषित कर दिए गए!`
          : `${selectedIds.length} applications reviewed and forwarded to MP Agro!`
      );
    }

    setSelectedIds([]);
    setTimeout(() => setSuccessToast(null), 3500);
  };

  // Batch Toggle Received / Pending in Stage 4 & 5
  const handleBatchStatusToggle = (status: 'Received' | 'Pending') => {
    if (selectedIds.length === 0) return;
    const field = stage.stageNumber === 4 ? 'mpAgroStatus' : 'adhStatus';
    if (onBatchToggleReceivingStatus) {
      onBatchToggleReceivingStatus(selectedIds, field, status);
      setSuccessToast(
        language === 'hi'
          ? `चयनित ${selectedIds.length} आवेदनों की स्थिति "${status}" दर्ज की गई!`
          : `Marked ${selectedIds.length} applications as ${status}!`
      );
      setTimeout(() => setSuccessToast(null), 3000);
    }
  };

  const hasActiveFilters =
    schemeFilter !== 'All' ||
    subSchemeFilter !== 'All' ||
    schemeTypeFilter !== 'All' ||
    blockFilter !== 'All';

  const resetAllFilters = () => {
    setSchemeFilter('All');
    setSubSchemeFilter('All');
    setSchemeTypeFilter('All');
    setBlockFilter('All');
    setSearch('');
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {successToast && (
        <div className="p-3.5 rounded-2xl bg-emerald-600 text-white font-bold text-xs flex items-center gap-2 shadow-lg animate-in slide-in-from-top duration-200">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Stage Header Banner */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-[#0a4b8f] text-white flex items-center justify-center font-black text-sm">
                {stage.stageNumber}
              </span>
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                {language === 'hi' ? stage.titleHi : stage.titleEn}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              {language === 'hi' ? stage.subtitleHi : stage.subtitleEn}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'hi' ? 'उत्तरदायी प्राधिकारी' : 'Responsible Authority'}
              </span>
              <span className="text-xs font-black text-[#0a4b8f]">
                {language === 'hi' ? stage.roleHi : stage.roleEn}
              </span>
            </div>
            <span className={`px-3 py-1.5 rounded-xl text-xs font-black border ${stage.badgeColor}`}>
              {stageFarmers.length} {language === 'hi' ? 'सक्रिय रिकॉर्ड' : 'Active Records'}
            </span>
          </div>
        </div>

        {/* Operational Guidelines for this Stage */}
        <div className="bg-[#fcf9f2] rounded-2xl p-4 border border-[#e6decb] flex items-start gap-3 text-xs text-slate-700">
          <ShieldCheck className="w-4 h-4 text-[#0a4b8f] mt-0.5 shrink-0" />
          <div>
            <span className="font-extrabold text-slate-900 block mb-0.5">
              {language === 'hi'
                ? `प्रक्रिया नियम (Stage ${stage.stageNumber} Workflow Mandate):`
                : `Official Process Mandate (Stage ${stage.stageNumber}):`}
            </span>
            <span>
              {stage.stageNumber === 1 && (language === 'hi'
                ? 'ADH अधिकारी योजना, उप-योजना, योजना का प्रकार एवं विकासखंड (Block) चुनकर आवेदनों की समीक्षा करता है। पहले कॉलम के चेकबॉक्स से एक या एकाधिक आवेदनों को चुनकर एक साथ MP Agro को प्रेषित किया जा सकता है।'
                : 'ADH reviews applications by Scheme, Sub-Scheme, Scheme Type and Block. Select multiple applications using checkboxes to forward them all at once to MP Agro.')}
              {stage.stageNumber === 2 && (language === 'hi'
                ? 'MP Agro राज्य स्तर पर आवेदनों को चेकबॉक्स द्वारा चुनता है, एकाधिक अधिकृत वेंडरों (Multiple Vendors) का चयन करता है, और चयनित वेंडरों को कार्यादेश एक साथ प्रेषित करता है।'
                : 'MP Agro selects applications, chooses one or multiple empanelled vendors, and forwards orders to selected vendors simultaneously.')}
              {stage.stageNumber === 3 && (language === 'hi'
                ? 'वेंडर सामग्री की पैकिंग व कृषक सूची मिलान कर इलेक्ट्रॉनिक बिल (e-Bill) व चालान सृजित करता है। एकाधिक ऑर्डर को चुनकर एक साथ डिस्पैच किया जा सकता है।'
                : 'Vendors pack kits, verify farmer list, generate e-Bills and dispatch selected consignments to MP Agro.')}
              {stage.stageNumber === 4 && (language === 'hi'
                ? 'MP Agro केंद्रीय गोदाम पर सामग्री आमद का सत्यापन कर Received या Pending स्थिति दर्ज की जाती है। Received आवेदनों को चुनकर जिला ADH को एक साथ भेजा जाता है।'
                : 'Consignment & e-Bill arrive at MP Agro; mark Received or Pending. Select multiple received applications to forward to District ADH.')}
              {stage.stageNumber === 5 && (language === 'hi'
                ? 'जिला ADH सामग्री व बिल की आमद Received/Pending दर्ज करता है एवं प्राप्त होने पर कृषक के संबंधित विकासखंड (Block) को एक साथ अग्रेषित करता है।'
                : 'District ADH receives material & e-Bill, marks Received/Pending, and forwards selected applications to their respected Blocks.')}
              {stage.stageNumber === 6 && (language === 'hi'
                ? 'विकासखंड स्तर पर SDHO सामग्री का भौतिक मिलान व सत्यापन करता है। चेकबॉक्स द्वारा एकाधिक आवेदनों का सत्यापन एक साथ पूर्ण करें।'
                : 'Block SDHO verifies physical consignment against farmer application details for the block.')}
              {stage.stageNumber === 7 && (language === 'hi'
                ? 'सामग्री कृषक को सुपुर्द कर आधार OTP पुष्टि व डिजिटल पावती जारी की जाती है। वितरण पूर्ण करें।'
                : 'Final delivery to farmer with Aadhaar OTP confirmation and live acknowledgement slip.')}
            </span>
          </div>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 space-y-4">
        {/* ADH Filters: Scheme, Sub-Scheme, Scheme-Type, Block */}
        <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-200 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-[#0a4b8f]" />
              <span className="text-xs font-black text-slate-800 uppercase tracking-wider">
                {stage.stageNumber === 1 || stage.stageNumber === 5
                  ? (language === 'hi' ? 'ADH चयन फ़िल्टर (योजना, उप-योजना, प्रकार एवं ब्लॉक)' : 'ADH Selection Filters')
                  : (language === 'hi' ? 'चयन फ़िल्टर (Scheme, Sub-Scheme, Type & Block)' : 'Filters (Scheme, Sub-Scheme, Type & Block)')}
              </span>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>{language === 'hi' ? 'फ़िल्टर हटाएं (Reset)' : 'Reset Filters'}</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* 1. Scheme Selector */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-600 block">
                {language === 'hi' ? '1. योजना (Scheme):' : 'Scheme:'}
              </label>
              <select
                value={schemeFilter}
                onChange={(e) => setSchemeFilter(e.target.value)}
                className="w-full text-xs font-bold p-2 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0a4b8f] cursor-pointer"
              >
                {allSchemes.map((s) => (
                  <option key={s} value={s}>
                    {s === 'All' ? (language === 'hi' ? 'सभी योजनाएं (All Schemes)' : 'All Schemes') : s}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Sub-Scheme Selector */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-600 block">
                {language === 'hi' ? '2. उप-योजना (Sub-Scheme):' : 'Sub-Scheme:'}
              </label>
              <select
                value={subSchemeFilter}
                onChange={(e) => setSubSchemeFilter(e.target.value)}
                className="w-full text-xs font-bold p-2 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0a4b8f] cursor-pointer"
              >
                {allSubSchemes.map((ss) => (
                  <option key={ss} value={ss}>
                    {ss === 'All' ? (language === 'hi' ? 'सभी उप-योजनाएं (All Sub-Schemes)' : 'All Sub-Schemes') : ss}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Scheme-Type Selector */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-600 block">
                {language === 'hi' ? '3. योजना का प्रकार (Scheme-Type):' : 'Scheme Type:'}
              </label>
              <select
                value={schemeTypeFilter}
                onChange={(e) => setSchemeTypeFilter(e.target.value)}
                className="w-full text-xs font-bold p-2 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0a4b8f] cursor-pointer"
              >
                {allSchemeTypes.map((st) => (
                  <option key={st} value={st}>
                    {st === 'All' ? (language === 'hi' ? 'सभी प्रकार (All Types)' : 'All Types') : st}
                  </option>
                ))}
              </select>
            </div>

            {/* 4. Block Selector (ADH can select block) */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-[#0a4b8f] block">
                {language === 'hi' ? '4. विकासखंड (Block - ADH Select):' : 'Block (ADH Select):'}
              </label>
              <select
                value={blockFilter}
                onChange={(e) => setBlockFilter(e.target.value)}
                className="w-full text-xs font-black p-2 rounded-xl border-2 border-[#0a4b8f]/40 bg-white text-[#0a4b8f] focus:outline-none focus:ring-2 focus:ring-[#0a4b8f] cursor-pointer"
              >
                {allBlocks.map((b) => (
                  <option key={b} value={b}>
                    {b === 'All' ? (language === 'hi' ? 'सभी विकासखंड (All Blocks)' : 'All Blocks') : b}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Top Controls: Search & Receiving Status Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2">
            <h3 className="text-sm sm:text-base font-black text-slate-900">
              {language === 'hi' ? 'आवेदन सूची' : 'Applications List'}
            </h3>
            <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
              {filtered.length} {language === 'hi' ? 'रिकॉर्ड' : 'Records'}
            </span>
            {selectedIds.length > 0 && (
              <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 animate-pulse">
                {selectedIds.length} {language === 'hi' ? 'चयनित (Selected)' : 'Selected'}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            {/* Stage 4 or 5: Receiving Status Filter */}
            {(stage.stageNumber === 4 || stage.stageNumber === 5) && (
              <div className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded-xl border border-slate-300">
                <span className="text-xs font-bold text-slate-600">स्थिति:</span>
                <select
                  value={receivingFilter}
                  onChange={(e) => setReceivingFilter(e.target.value as any)}
                  className="text-xs font-black bg-transparent text-slate-900 focus:outline-none cursor-pointer py-0.5"
                >
                  <option value="All">{language === 'hi' ? 'सभी (All)' : 'All Status'}</option>
                  <option value="Received">{language === 'hi' ? 'प्राप्त (Received)' : 'Received'}</option>
                  <option value="Pending">{language === 'hi' ? 'लंबित (Pending)' : 'Pending'}</option>
                </select>
              </div>
            )}

            {/* Search Input */}
            <div className="relative w-48 sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder={language === 'hi' ? 'खोजें (आईडी, कृषक, ब्लॉक)...' : 'Search applications...'}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-300 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0a4b8f]"
              />
            </div>
          </div>
        </div>

        {/* The Exact Table with Required Columns + Checkbox at First Column */}
        {/* | Checkbox | S.No | Farmer Name | Block | Scheme | Sub-Scheme | Scheme-Type | Hectare (Area) | Weight How Much We Want | Money Needed | Subsidy % | Subsidy Amount | Status / e-Bill | Action | */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
            <thead className="bg-[#f8fafc] text-slate-700 font-extrabold whitespace-nowrap">
              <tr>
                {/* Checkbox Column at First Position */}
                <th className="px-3 py-3 text-center w-10">
                  <div className="flex items-center justify-center">
                    <input
                      type="checkbox"
                      checked={isAllSelected}
                      onChange={toggleSelectAll}
                      className="w-4 h-4 rounded text-[#0a4b8f] focus:ring-[#0a4b8f] cursor-pointer"
                      title={isAllSelected ? 'Deselect All' : 'Select All'}
                    />
                  </div>
                </th>
                <th className="px-3 py-3 text-center">क्र.सं. (S.No)</th>
                <th className="px-3 py-3">कृषक का नाम (Farmer Name)</th>
                <th className="px-3 py-3">विकासखंड (Block)</th>
                <th className="px-3 py-3">योजना (Scheme)</th>
                <th className="px-3 py-3">उप-योजना (Sub-Scheme)</th>
                <th className="px-3 py-3">योजना का प्रकार (Scheme-Type)</th>
                <th className="px-3 py-3 text-center">रकबा / हेक्टेयर (Hectare)</th>
                <th className="px-3 py-3">मांग वजन/मात्रा (Weight/Qty)</th>
                <th className="px-3 py-3 text-right">कुल लागत (Money Needed)</th>
                <th className="px-3 py-3 text-center">अनुदान % (Subsidy %)</th>
                <th className="px-3 py-3 text-right">अनुदान राशि (Subsidy Amount)</th>
                <th className="px-3 py-3 text-center">स्थिति / e-Bill (Status)</th>
                <th className="px-3 py-3 text-center">कार्यवाही (Action)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={14} className="px-4 py-12 text-center text-slate-400">
                    <p className="text-sm font-semibold">
                      {language === 'hi'
                        ? 'चयनित फ़िल्टर के अनुसार इस चरण में कोई रिकॉर्ड उपलब्ध नहीं है।'
                        : 'No records found matching current selection filters.'}
                    </p>
                  </td>
                </tr>
              ) : (
                filtered.map((f, index) => {
                  const isChecked = selectedIds.includes(f.id);

                  return (
                    <tr
                      key={f.id}
                      className={`transition-colors ${
                        isChecked ? 'bg-amber-50/60' : 'hover:bg-slate-50/80'
                      }`}
                    >
                      {/* Checkbox at First Column */}
                      <td className="px-3 py-3 text-center">
                        <div className="flex items-center justify-center">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleSelectRow(f.id)}
                            className="w-4 h-4 rounded text-[#0a4b8f] focus:ring-[#0a4b8f] cursor-pointer"
                          />
                        </div>
                      </td>

                      {/* S.No */}
                      <td className="px-3 py-3 text-center font-bold text-slate-500">
                        {index + 1}
                      </td>

                      {/* Farmer Name */}
                      <td className="px-3 py-3">
                        <div className="font-extrabold text-slate-900 leading-tight">
                          {language === 'hi' ? f.farmerNameHi : f.farmerName}
                        </div>
                        <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                          {f.id} • {f.mobile}
                        </div>
                      </td>

                      {/* Block */}
                      <td className="px-3 py-3 text-slate-700">
                        <div className="font-black text-slate-900">{f.block}</div>
                        <div className="text-[11px] text-slate-400 font-semibold">{f.village}</div>
                      </td>

                      {/* Scheme */}
                      <td className="px-3 py-3 font-semibold text-[#0a4b8f] max-w-[170px]">
                        <div className="truncate" title={f.scheme}>{f.scheme}</div>
                      </td>

                      {/* Sub-Scheme */}
                      <td className="px-3 py-3 font-medium text-slate-800 max-w-[170px]">
                        <div className="truncate" title={f.subScheme}>{f.subScheme}</div>
                      </td>

                      {/* Scheme-Type */}
                      <td className="px-3 py-3">
                        <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-100 text-[#0a4b8f] border border-sky-200 whitespace-nowrap">
                          {f.schemeType}
                        </span>
                      </td>

                      {/* Hectare (Mean the Area) */}
                      <td className="px-3 py-3 text-center font-black text-slate-900 whitespace-nowrap">
                        {f.hectareArea}
                      </td>

                      {/* Weight How Much We Want */}
                      <td className="px-3 py-3 text-slate-800 font-medium max-w-[160px]">
                        <div className="truncate" title={f.weightOrQuantity}>
                          {f.weightOrQuantity}
                        </div>
                      </td>

                      {/* Money Needed */}
                      <td className="px-3 py-3 text-right font-mono font-bold text-slate-900 whitespace-nowrap">
                        {f.moneyNeeded}
                      </td>

                      {/* Subsidy Percentage */}
                      <td className="px-3 py-3 text-center whitespace-nowrap">
                        <span className="font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                          {f.subsidyPercentage}
                        </span>
                      </td>

                      {/* Subsidy Amount */}
                      <td className="px-3 py-3 text-right font-mono font-black text-emerald-700 whitespace-nowrap">
                        {f.subsidyAmount}
                      </td>

                      {/* Status / e-Bill Column */}
                      <td className="px-3 py-3 text-center whitespace-nowrap">
                        <div className="flex flex-col items-center gap-1">
                          {/* Stage 4: MP Agro Receiving Status */}
                          {stage.stageNumber === 4 && (
                            <div className="flex items-center gap-1">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                                  f.mpAgroStatus === 'Received'
                                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                    : 'bg-amber-100 text-amber-900 border border-amber-300 animate-pulse'
                                }`}
                              >
                                {f.mpAgroStatus === 'Received'
                                  ? (language === 'hi' ? 'प्राप्त (Received)' : 'Received')
                                  : (language === 'hi' ? 'लंबित (Pending)' : 'Pending')}
                              </span>
                              {onToggleReceivingStatus && (
                                <button
                                  type="button"
                                  onClick={() => onToggleReceivingStatus(f.id, 'mpAgroStatus')}
                                  className="text-[10px] text-blue-700 underline font-semibold hover:text-blue-900 cursor-pointer"
                                >
                                  {f.mpAgroStatus === 'Received' ? 'Set Pending' : 'Mark Received'}
                                </button>
                              )}
                            </div>
                          )}

                          {/* Stage 5: ADH Receiving Status */}
                          {stage.stageNumber === 5 && (
                            <div className="flex items-center gap-1">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                                  f.adhStatus === 'Received'
                                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                    : 'bg-amber-100 text-amber-900 border border-amber-300 animate-pulse'
                                }`}
                              >
                                {f.adhStatus === 'Received'
                                  ? (language === 'hi' ? 'प्राप्त (Received)' : 'Received')
                                  : (language === 'hi' ? 'लंबित (Pending)' : 'Pending')}
                              </span>
                              {onToggleReceivingStatus && (
                                <button
                                  type="button"
                                  onClick={() => onToggleReceivingStatus(f.id, 'adhStatus')}
                                  className="text-[10px] text-blue-700 underline font-semibold hover:text-blue-900 cursor-pointer"
                                >
                                  {f.adhStatus === 'Received' ? 'Set Pending' : 'Mark Received'}
                                </button>
                              )}
                            </div>
                          )}

                          {/* View e-Bill */}
                          {f.eBill ? (
                            <button
                              type="button"
                              onClick={() => onViewEBill(f)}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-[10px] font-bold transition cursor-pointer"
                            >
                              <FileText className="w-3 h-3" />
                              <span>{f.eBill.eBillNo}</span>
                            </button>
                          ) : (
                            <span className="text-[10px] text-slate-400">
                              {stage.stageNumber < 3 ? 'e-Bill प्रतीक्षित' : 'e-Bill जारी नहीं'}
                            </span>
                          )}

                          {/* Full Details Modal */}
                          <button
                            type="button"
                            onClick={() => onViewFarmer(f)}
                            className="text-[10px] text-slate-500 hover:text-slate-800 underline font-semibold cursor-pointer"
                          >
                            {language === 'hi' ? 'पूर्ण विवरण' : 'Details'}
                          </button>
                        </div>
                      </td>

                      {/* Action Column */}
                      <td className="px-3 py-3 text-center whitespace-nowrap">
                        <div className="flex flex-col items-center gap-1.5">
                          {/* Stage 2 Vendor Dropdown per row fallback */}
                          {stage.stageNumber === 2 && (
                            <select
                              value={rowVendors[f.id] || f.vendorName}
                              onChange={(e) =>
                                setRowVendors((prev) => ({
                                  ...prev,
                                  [f.id]: e.target.value,
                                }))
                              }
                              className="text-[10px] font-bold p-1 rounded-lg border border-slate-300 bg-white text-slate-800 focus:outline-none max-w-[130px]"
                            >
                              {EMPANELLED_VENDORS.map((v) => (
                                <option key={v} value={v}>
                                  {v}
                                </option>
                              ))}
                            </select>
                          )}

                          <button
                            type="button"
                            onClick={() => handleSingleAction(f)}
                            disabled={
                              (stage.stageNumber === 4 && f.mpAgroStatus !== 'Received') ||
                              (stage.stageNumber === 5 && f.adhStatus !== 'Received')
                            }
                            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition cursor-pointer shadow-xs ${
                              (stage.stageNumber === 4 && f.mpAgroStatus !== 'Received') ||
                              (stage.stageNumber === 5 && f.adhStatus !== 'Received')
                                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                : 'bg-[#1f4d3a] hover:bg-[#163a2b] text-white active:scale-95'
                            }`}
                          >
                            <span>
                              {stage.stageNumber === 1 && (language === 'hi' ? 'समीक्षा व भेजें' : 'Check & Forward')}
                              {stage.stageNumber === 2 && (language === 'hi' ? 'वेंडर को भेजें' : 'Assign & Send')}
                              {stage.stageNumber === 3 && (language === 'hi' ? 'पैक व e-Bill बनाएं' : 'Pack & e-Bill')}
                              {stage.stageNumber === 4 && (f.mpAgroStatus === 'Received' ? (language === 'hi' ? 'जिला ADH को भेजें' : 'Send to ADH') : (language === 'hi' ? 'पहले Received करें' : 'Mark Received'))}
                              {stage.stageNumber === 5 && (f.adhStatus === 'Received' ? (language === 'hi' ? `ब्लॉक ${f.block} भेजें` : `Send to Block`) : (language === 'hi' ? 'पहले Received करें' : 'Mark Received'))}
                              {stage.stageNumber === 6 && (language === 'hi' ? 'SDHO सत्यापित' : 'Verify SDHO')}
                              {stage.stageNumber === 7 && (language === 'hi' ? 'वितरित (OTP)' : 'Deliver')}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* ========================================================================= */}
        {/* BATCH ACTION BAR AT THE BOTTOM (Required for Forwarding Multiple Checked) */}
        {/* ========================================================================= */}
        <div className="bg-[#f0f4f8] rounded-2xl p-4 border border-slate-300 space-y-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-[#0a4b8f] text-white flex items-center justify-center font-black text-xs">
                {selectedIds.length}
              </span>
              <div>
                <span className="font-extrabold text-xs sm:text-sm text-slate-900 block">
                  {language === 'hi'
                    ? `${selectedIds.length} आवेदन चयनित हैं (Selected Applications)`
                    : `${selectedIds.length} Applications Selected`}
                </span>
                <span className="text-[11px] text-slate-500">
                  {selectedIds.length > 0
                    ? (language === 'hi'
                        ? 'चयनित आवेदनों को एक साथ अगले चरण में प्रेषित करें।'
                        : 'Forward all checked applications at once.')
                    : (language === 'hi'
                        ? 'ऊपर तालिका के चेकबॉक्स पर टिक लगाकर एक या एकाधिक आवेदन चुनें।'
                        : 'Check rows in the table to forward multiple applications together.')}
                </span>
              </div>
            </div>

            {selectedIds.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="text-xs font-bold text-slate-500 hover:text-slate-800 underline self-start md:self-auto cursor-pointer"
              >
                {language === 'hi' ? 'चयन रद्द करें (Clear Selection)' : 'Clear Selection'}
              </button>
            )}
          </div>

          {/* STAGE 2: MP AGRO MULTI-VENDOR SELECTION */}
          {stage.stageNumber === 2 && (
            <div className="p-3.5 rounded-xl bg-white border border-slate-300 space-y-2">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#0a4b8f]" />
                <span className="text-xs font-black text-slate-900">
                  {language === 'hi'
                    ? 'MP Agro वेंडर चयन (MP Agro can select multiple vendors):'
                    : 'Select Empanelled Vendors (Multiple selection enabled):'}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">
                {language === 'hi'
                  ? 'नीचे से एक या एकाधिक वेंडरों को चुनें; चयनित आवेदनों को ये वेंडर आवंटित कर दिए जाएंगे:'
                  : 'Check one or more vendors to assign to the selected applications:'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-1">
                {EMPANELLED_VENDORS.map((v) => {
                  const isVendorChecked = selectedMpAgroVendors.includes(v);
                  return (
                    <label
                      key={v}
                      className={`flex items-center gap-2 p-2 rounded-xl border text-xs font-bold cursor-pointer transition ${
                        isVendorChecked
                          ? 'bg-sky-50 border-[#0a4b8f] text-[#0a4b8f] ring-1 ring-[#0a4b8f]'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isVendorChecked}
                        onChange={() => toggleVendorSelection(v)}
                        className="w-4 h-4 rounded text-[#0a4b8f] focus:ring-[#0a4b8f] cursor-pointer"
                      />
                      <span className="truncate">{v}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {/* BATCH ACTION BUTTONS */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {/* Stage 4 & 5 Extra Batch Buttons: Mark Received / Mark Pending */}
            {(stage.stageNumber === 4 || stage.stageNumber === 5) && selectedIds.length > 0 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleBatchStatusToggle('Received')}
                  className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-xs"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  <span>{language === 'hi' ? "चयनित को 'Received' मार्क करें" : "Mark Selected as Received"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleBatchStatusToggle('Pending')}
                  className="px-3 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-xs"
                >
                  <span>{language === 'hi' ? "चयनित को 'Pending' मार्क करें" : "Mark Selected as Pending"}</span>
                </button>
              </div>
            )}

            {/* Main Batch Forward Button */}
            <div className="ml-auto">
              <button
                type="button"
                onClick={handleBatchForward}
                disabled={selectedIds.length === 0}
                className={`px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm flex items-center gap-2 transition cursor-pointer shadow-md ${
                  selectedIds.length === 0
                    ? 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none'
                    : 'bg-[#0a4b8f] hover:bg-[#083c72] text-white active:scale-95'
                }`}
              >
                <span>
                  {stage.stageNumber === 1 &&
                    (language === 'hi'
                      ? `चयनित ${selectedIds.length} आवेदन MP Agro को प्रेषित करें (Forward Checked to MP Agro)`
                      : `Forward ${selectedIds.length} Applications to MP Agro`)}
                  {stage.stageNumber === 2 &&
                    (language === 'hi'
                      ? `चयनित ${selectedIds.length} आवेदन चयनित वेंडरों को प्रेषित करें (Forward to Selected Vendors)`
                      : `Forward ${selectedIds.length} Applications to Selected Vendors`)}
                  {stage.stageNumber === 3 &&
                    (language === 'hi'
                      ? `चयनित ${selectedIds.length} की पैकिंग व e-Bill बनाएं (Pack & Generate e-Bill)`
                      : `Pack & Generate e-Bill for ${selectedIds.length} Applications`)}
                  {stage.stageNumber === 4 &&
                    (language === 'hi'
                      ? `चयनित प्राप्त आवेदन जिला ADH को अग्रेषित करें (Forward Received to District ADH)`
                      : `Forward Received Applications to District ADH`)}
                  {stage.stageNumber === 5 &&
                    (language === 'hi'
                      ? `चयनित आवेदन संबंधित विकासखंड (Block) को भेजें (Forward to Respected Blocks)`
                      : `Forward Applications to Respected Blocks`)}
                  {stage.stageNumber === 6 &&
                    (language === 'hi'
                      ? `चयनित ${selectedIds.length} आवेदनों का SDHO सत्यापन पूर्ण करें (Complete SDHO Verification)`
                      : `Complete SDHO Verification for ${selectedIds.length} Applications`)}
                  {stage.stageNumber === 7 &&
                    (language === 'hi'
                      ? `चयनित ${selectedIds.length} कृषकों को वितरण संपन्न करें (Complete Handover to Farmers)`
                      : `Complete Delivery for ${selectedIds.length} Farmers`)}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
