import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Search,
  Printer,
  Download,
  Users,
} from 'lucide-react';
import type { FarmerApplication, UserRole } from '../types';
import { OFFICIAL_REPORTS } from '../mockData';

interface ReportsViewProps {
  farmers: FarmerApplication[];
  language: 'hi' | 'en';
  onViewFarmer: (farmer: FarmerApplication) => void;
  onViewEBill: (farmer: FarmerApplication) => void;
}

export const ReportsView: React.FC<ReportsViewProps> = ({
  farmers,
  language,
  onViewFarmer,
  onViewEBill,
}) => {
  const [selectedReportId, setSelectedReportId] = useState<string>('scheme-wise-farmer-app');
  const [roleFilter, setRoleFilter] = useState<UserRole>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [districtFilter, setDistrictFilter] = useState('All');

  const activeReport = OFFICIAL_REPORTS.find((r) => r.id === selectedReportId) || OFFICIAL_REPORTS[0];

  const visibleReports = OFFICIAL_REPORTS.filter((rep) => {
    if (roleFilter === 'all') return true;
    return rep.roles.includes(roleFilter);
  });

  const districts = ['All', ...Array.from(new Set(farmers.map((f) => f.district))).sort()];

  const filteredData = farmers.filter((f) => {
    const matchesDistrict = districtFilter === 'All' || f.district === districtFilter;
    const matchesSearch =
      f.farmerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.farmerNameHi.includes(searchQuery) ||
      f.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.block.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.vendorName.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesDistrict && matchesSearch;
  });

  const handleExportCSV = () => {
    const headers = [
      'ID',
      'Farmer Name',
      'District',
      'Block',
      'Scheme',
      'Component',
      'Money Needed',
      'Farmer Share',
      'Stage',
      'Status',
    ];
    const rows = filteredData.map((f) => [
      f.id,
      language === 'hi' ? f.farmerNameHi : f.farmerName,
      f.district,
      f.block,
      f.scheme,
      f.subScheme,
      f.moneyNeeded,
      f.farmerShare,
      `Stage ${f.currentStage}`,
      f.processCompleted ? 'Completed' : 'In Progress',
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${activeReport.id}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getActiveRoleLoginLabel = () => {
    if (roleFilter === 'krishak') return language === 'hi' ? 'कृषक लॉगिन' : 'Krishak Login';
    if (roleFilter === 'adh') return language === 'hi' ? 'ADH लॉगिन' : 'ADH Login';
    if (roleFilter === 'mp_agro') return language === 'hi' ? 'MP Agro लॉगिन' : 'MP Agro Login';
    if (roleFilter === 'vendor') return language === 'hi' ? 'वेंडर लॉगिन' : 'Vendor Login';
    if (roleFilter === 'sdo') return language === 'hi' ? 'SDO लॉगिन' : 'SDO Login';
    return language === 'hi' ? 'रिपोर्ट पोर्टल लॉगिन' : 'MIS Reports Login';
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-[#0a4b8f] text-white flex items-center justify-center font-black">
                <FileSpreadsheet className="w-4 h-4" />
              </span>
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                {language === 'hi' ? '10 आधिकारिक रिपोर्ट केंद्र' : '10 Official MIS Reports Center'}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              {language === 'hi'
                ? 'सभी संबंधित लॉगिन पर वास्तविक समय में प्रदर्शित होने वाली आधिकारिक रिपोर्ट'
                : 'Real-time reports displayed across all relevant administrative logins'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-end md:self-auto">
            {/* Active Login Badge */}
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-slate-900 text-white shadow-xs border border-slate-800">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-black tracking-wide">
                {getActiveRoleLoginLabel()}
              </span>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl text-xs">
              <Users className="w-3.5 h-3.5 text-slate-500 ml-1.5" />
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value as UserRole)}
                className="bg-transparent text-xs font-bold text-slate-800 outline-none pr-2 cursor-pointer"
              >
                <option value="all">{language === 'hi' ? 'सभी लॉगिन' : 'All Logins'}</option>
                <option value="krishak">{language === 'hi' ? 'कृषक' : 'Krishak'}</option>
                <option value="adh">ADH</option>
                <option value="mp_agro">MP Agro</option>
                <option value="vendor">{language === 'hi' ? 'वेंडर' : 'Vendor'}</option>
                <option value="sdo">SDO</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{language === 'hi' ? 'एक्सेल निर्यात' : 'Export CSV'}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{language === 'hi' ? 'प्रिंट' : 'Print'}</span>
            </button>
          </div>
        </div>

        {/* 10 Report Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 pt-2 border-t border-slate-100">
          {visibleReports.map((rep, idx) => {
            const isSelected = selectedReportId === rep.id;
            return (
              <button
                key={rep.id}
                type="button"
                onClick={() => setSelectedReportId(rep.id)}
                className={`p-2.5 rounded-xl text-left transition cursor-pointer flex flex-col justify-between border ${
                  isSelected
                    ? 'bg-[#0a4b8f] text-white border-[#0a4b8f] shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className={`text-[10px] font-black px-1.5 py-0.2 rounded-md ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    #{idx + 1}
                  </span>
                  <span
                    className={`text-[9px] font-bold ${
                      isSelected ? 'text-blue-100' : 'text-slate-500'
                    }`}
                  >
                    {language === 'hi' ? rep.rolesHi : rep.rolesEn}
                  </span>
                </div>
                <div className="text-xs font-bold leading-tight">
                  {language === 'hi' ? rep.titleHi : rep.titleEn}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Report Data Section */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        {/* Report Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-base font-black text-slate-900">
              {language === 'hi' ? activeReport.titleHi : activeReport.titleEn}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {language === 'hi' ? activeReport.descriptionHi : activeReport.descriptionEn}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder={language === 'hi' ? 'खोजें...' : 'Search records...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#0a4b8f]"
              />
            </div>

            <select
              value={districtFilter}
              onChange={(e) => setDistrictFilter(e.target.value)}
              className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 outline-none cursor-pointer"
            >
              {districts.map((d) => (
                <option key={d} value={d}>
                  {d === 'All' ? (language === 'hi' ? 'सभी जिले' : 'All Districts') : d}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Dynamic Table Rendering */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-100 text-slate-700 font-black uppercase text-[10px] tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-3">#</th>
                <th className="py-2.5 px-3">{language === 'hi' ? 'कृषक विवरण' : 'Farmer Details'}</th>
                <th className="py-2.5 px-3">{language === 'hi' ? 'स्थान' : 'Location'}</th>
                <th className="py-2.5 px-3">{language === 'hi' ? 'योजना एवं घटक' : 'Scheme & Component'}</th>

                {selectedReportId === 'scheme-wise-farmer-app' && (
                  <>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'रकबा' : 'Area'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'कुल लागत' : 'Cost'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'अनुदान' : 'Subsidy'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'स्थिति' : 'Status'}</th>
                  </>
                )}

                {selectedReportId === 'component-wise-farmer-list' && (
                  <>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'मांग विवरण' : 'Required Quantity'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'समीक्षा अधिकारी' : 'ADH Officer'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'घटक स्थिति' : 'Component Status'}</th>
                  </>
                )}

                {selectedReportId === 'vendor-allocation-report' && (
                  <>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'आवंटित वेंडर' : 'Assigned Vendor'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'कार्यादेश क्रमांक' : 'Work Order No'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'आवंटन दिनांक' : 'Allocation Date'}</th>
                  </>
                )}

                {selectedReportId === 'district-block-dispatch-report' && (
                  <>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'वेंडर' : 'Vendor'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'वाहन क्रमांक' : 'Vehicle No'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'प्रेषण दिनांक' : 'Dispatch Date'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'चालान स्थिति' : 'Challan'}</th>
                  </>
                )}

                {selectedReportId === 'adh-material-receiving-report' && (
                  <>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'वेंडर' : 'Vendor'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'ADH प्राप्ति स्थिति' : 'ADH Status'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'प्राप्ति दिनांक' : 'Inward Date'}</th>
                  </>
                )}

                {selectedReportId === 'sdo-material-receiving-report' && (
                  <>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'विकासखंड' : 'Block'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'SDO प्राप्ति स्थिति' : 'SDO Status'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'सत्यापन दिनांक' : 'Verified Date'}</th>
                  </>
                )}

                {selectedReportId === 'farmer-share-payment-report' && (
                  <>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'कृषक अंश' : 'Farmer Share'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'भुगतान स्थिति' : 'Payment Status'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'PFMS / UTR क्रमांक' : 'PFMS / UTR No'}</th>
                  </>
                )}

                {selectedReportId === 'farmer-wise-distribution-report' && (
                  <>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'वितरण स्थिति' : 'Distribution'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'वितरण दिनांक' : 'Date'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'OTP पुष्टि' : 'OTP Status'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'पावती क्रमांक' : 'Ack No'}</th>
                  </>
                )}

                {selectedReportId === 'vendor-wise-bill-report' && (
                  <>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'वेंडर' : 'Vendor'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'बिल क्रमांक' : 'Bill No'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'बिल राशि' : 'Bill Amount'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'सत्यापन स्थिति' : 'Verification'}</th>
                  </>
                )}

                {selectedReportId === 'vendor-payment-report' && (
                  <>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'वेंडर' : 'Vendor'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'भुगतान स्थिति' : 'Payment Status'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'बैंक UTR क्रमांक' : 'Bank UTR No'}</th>
                    <th className="py-2.5 px-3">{language === 'hi' ? 'प्रमाण रसीद' : 'Proof Receipt'}</th>
                  </>
                )}

                <th className="py-2.5 px-3 text-right">{language === 'hi' ? 'कार्य' : 'Action'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-medium text-slate-800">
              {filteredData.map((f, i) => (
                <tr key={f.id} className="hover:bg-slate-50 transition">
                  <td className="py-2.5 px-3 font-mono text-[11px] text-slate-400">{i + 1}</td>
                  <td className="py-2.5 px-3">
                    <div className="font-bold text-slate-900">
                      {language === 'hi' ? f.farmerNameHi : f.farmerName}
                    </div>
                    <div className="text-[10px] font-mono text-slate-400">{f.id}</div>
                  </td>
                  <td className="py-2.5 px-3">
                    <div>{f.district}</div>
                    <div className="text-[10px] text-slate-500">{f.block}</div>
                  </td>
                  <td className="py-2.5 px-3 max-w-xs">
                    <div className="font-semibold truncate">{f.scheme}</div>
                    <div className="text-[10px] text-slate-500 truncate">{f.subScheme}</div>
                  </td>

                  {selectedReportId === 'scheme-wise-farmer-app' && (
                    <>
                      <td className="py-2.5 px-3 font-semibold">{f.hectareArea}</td>
                      <td className="py-2.5 px-3">{f.moneyNeeded}</td>
                      <td className="py-2.5 px-3 text-emerald-700 font-bold">{f.subsidyAmount}</td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-100 text-sky-800">
                          {language === 'hi' ? `चरण ${f.currentStage}` : `Stage ${f.currentStage}`}
                        </span>
                      </td>
                    </>
                  )}

                  {selectedReportId === 'component-wise-farmer-list' && (
                    <>
                      <td className="py-2.5 px-3 max-w-xs truncate">{f.weightOrQuantity}</td>
                      <td className="py-2.5 px-3">{f.adhOfficerName}</td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800">
                          {f.componentForwarded
                            ? (language === 'hi' ? 'MP Agro को प्रेषित' : 'Forwarded')
                            : (language === 'hi' ? 'समीक्षाधीन' : 'Pending')}
                        </span>
                      </td>
                    </>
                  )}

                  {selectedReportId === 'vendor-allocation-report' && (
                    <>
                      <td className="py-2.5 px-3 font-bold text-slate-900">{f.vendorName}</td>
                      <td className="py-2.5 px-3 font-mono text-[11px]">{f.workOrderNo}</td>
                      <td className="py-2.5 px-3 text-slate-500">{f.workOrderDate || '-'}</td>
                    </>
                  )}

                  {selectedReportId === 'district-block-dispatch-report' && (
                    <>
                      <td className="py-2.5 px-3">{f.vendorName}</td>
                      <td className="py-2.5 px-3 font-mono font-bold">{f.dispatchVehicleNo || '-'}</td>
                      <td className="py-2.5 px-3 text-slate-500">{f.dispatchDate || '-'}</td>
                      <td className="py-2.5 px-3">
                        {f.eBillGenerated ? (
                          <button
                            type="button"
                            onClick={() => onViewEBill(f)}
                            className="text-[#0a4b8f] font-bold underline cursor-pointer"
                          >
                            {language === 'hi' ? 'चालान देखें' : 'View Challan'}
                          </button>
                        ) : (
                          <span className="text-slate-400">{language === 'hi' ? 'लंबित' : 'Pending'}</span>
                        )}
                      </td>
                    </>
                  )}

                  {selectedReportId === 'adh-material-receiving-report' && (
                    <>
                      <td className="py-2.5 px-3">{f.vendorName}</td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            f.adhStatus === 'Received'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {f.adhStatus === 'Received'
                            ? (language === 'hi' ? 'प्राप्त' : 'Received')
                            : (language === 'hi' ? 'लंबित' : 'Pending')}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-slate-500">{f.adhReceivedDate || '-'}</td>
                    </>
                  )}

                  {selectedReportId === 'sdo-material-receiving-report' && (
                    <>
                      <td className="py-2.5 px-3">{f.block}</td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            f.sdoStatus === 'Received'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {f.sdoStatus === 'Received'
                            ? (language === 'hi' ? 'प्राप्त' : 'Received')
                            : (language === 'hi' ? 'लंबित' : 'Pending')}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-slate-500">{f.sdoReceivedDate || '-'}</td>
                    </>
                  )}

                  {selectedReportId === 'farmer-share-payment-report' && (
                    <>
                      <td className="py-2.5 px-3 font-bold text-slate-900">{f.farmerShare}</td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            f.farmerSharePaid
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {f.farmerSharePaid
                            ? (language === 'hi' ? 'जमा' : 'Paid')
                            : (language === 'hi' ? 'अदत्त' : 'Unpaid')}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-mono">{f.farmerShareTxnId || '-'}</td>
                    </>
                  )}

                  {selectedReportId === 'farmer-wise-distribution-report' && (
                    <>
                      <td className="py-2.5 px-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            f.delivered
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {f.delivered
                            ? (language === 'hi' ? 'वितरित' : 'Delivered')
                            : (language === 'hi' ? 'प्रक्रियाधीन' : 'Pending')}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-slate-500">{f.deliveredDate || '-'}</td>
                      <td className="py-2.5 px-3">
                        {f.otpVerified ? (
                          <span className="text-emerald-700 font-bold">
                            {language === 'hi' ? 'सत्यापित' : 'Verified'}
                          </span>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-[11px]">{f.acknowledgementNo || '-'}</td>
                    </>
                  )}

                  {selectedReportId === 'vendor-wise-bill-report' && (
                    <>
                      <td className="py-2.5 px-3">{f.vendorName}</td>
                      <td className="py-2.5 px-3 font-mono">{f.billNo || '-'}</td>
                      <td className="py-2.5 px-3 font-bold">{f.billAmount || '-'}</td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            f.billVerified
                              ? 'bg-emerald-100 text-emerald-800'
                              : f.billUploaded
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {f.billVerified
                            ? (language === 'hi' ? 'सत्यापित' : 'Verified')
                            : f.billUploaded
                            ? (language === 'hi' ? 'समीक्षाधीन' : 'Under Review')
                            : (language === 'hi' ? 'लंबित' : 'Pending')}
                        </span>
                      </td>
                    </>
                  )}

                  {selectedReportId === 'vendor-payment-report' && (
                    <>
                      <td className="py-2.5 px-3">{f.vendorName}</td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            f.vendorPaid
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {f.vendorPaid
                            ? (language === 'hi' ? 'भुगतान पूर्ण' : 'Paid')
                            : (language === 'hi' ? 'लंबित' : 'Pending')}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-mono text-[11px]">{f.vendorPaymentTxnId || '-'}</td>
                      <td className="py-2.5 px-3 font-mono text-[11px]">
                        {f.vendorPaymentProofReceiptNo || '-'}
                      </td>
                    </>
                  )}

                  <td className="py-2.5 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => onViewFarmer(f)}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 hover:bg-[#0a4b8f] hover:text-white transition cursor-pointer"
                    >
                      {language === 'hi' ? 'विवरण' : 'Details'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
