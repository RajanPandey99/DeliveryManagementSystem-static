export interface FarmerApplication {
  id: string;
  statusHi: string;
  statusEn: string;
  statusColor: string;
  dotColor: string;
  scheme: string;
  schemeKey?: string;
  itemHi: string;
  itemEn: string;
  area: string;
  areaNum?: number;
  vendorHi: string;
  vendorEn: string;
  vendorLabelHi?: string;
  vendorLabelEn?: string;
  subsidy: string;
  subsidyLabelHi?: string;
  subsidyLabelEn?: string;
  farmerShare?: string;
  totalCost?: string;
  stageTextHi: string;
  stageTextEn: string;
  progressPercent: number;
  progressColor: string;
  actionLabelHi: string;
  actionLabelEn: string;
  actionClass: string;
  financialYear: string;
  /** Date the farmer applied — DD-MM-YYYY on the sample records, ISO on ones created in the portal. */
  appliedDate?: string;
  khasraNo?: string;
}

export const DEFAULT_FARMER_APPLICATIONS: FarmerApplication[] = [
  {
    id: 'MPH/2026/4/778213',
    statusHi: 'अनुमोदन चरण',
    statusEn: 'Approval stage',
    statusColor: 'bg-amber-100 text-amber-900 border-amber-300',
    dotColor: 'bg-amber-600',
    scheme: 'PDMC 2026-27',
    schemeKey: 'pdmc',
    itemHi: 'ड्रिप 1.2मी',
    itemEn: 'Drip 1.2m',
    area: '1.20 ha',
    areaNum: 1.2,
    vendorHi: 'जैन इरिगेशन',
    vendorEn: 'Jain Irrigation',
    subsidy: '₹68,400',
    stageTextHi: '8 में से चरण 4 - सहायक संचालक अनुमोदन प्रतीक्षित',
    stageTextEn: 'Stage 4 of 8 - awaiting Assistant Director approval',
    progressPercent: 50,
    progressColor: 'bg-amber-600',
    actionLabelHi: 'खोलें',
    actionLabelEn: 'Open',
    actionClass: 'bg-[#0a4b8f] hover:bg-[#073669] text-white',
    financialYear: '2026-27',
    appliedDate: '05-07-2026',
  },
  {
    id: 'MPH/2025/4/661120',
    statusHi: 'कार्यादेश जारी',
    statusEn: 'Work order issued',
    statusColor: 'bg-blue-100 text-blue-900 border-blue-300',
    dotColor: 'bg-blue-600',
    scheme: 'MIDH 2025-26',
    schemeKey: 'midh',
    itemHi: 'संतरा रोपण',
    itemEn: 'Orange plantation',
    area: '0.60 ha',
    areaNum: 0.6,
    vendorHi: 'शासकीय नर्सरी, सौंसर',
    vendorEn: 'Govt. Nursery, Sausar',
    subsidy: '₹24,000',
    stageTextHi: '8 में से चरण 5 - आगे बढ़ने हेतु कार्य प्रारंभ की सूचना दें',
    stageTextEn: 'Stage 5 of 8 - report work start to proceed',
    progressPercent: 62.5,
    progressColor: 'bg-blue-600',
    actionLabelHi: 'कार्य सूचना दें',
    actionLabelEn: 'Report work',
    actionClass: 'bg-amber-700 hover:bg-amber-800 text-white',
    financialYear: '2025-26',
    appliedDate: '12-08-2025',
  },
  {
    id: 'MPH/2022/4/220847',
    statusHi: 'पूर्ण एवं भुगतान',
    statusEn: 'Completed & paid',
    statusColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    dotColor: 'bg-emerald-600',
    scheme: 'PDMC 2022-23',
    schemeKey: 'pdmc',
    itemHi: 'स्प्रिंकलर सेट',
    itemEn: 'Sprinkler set',
    area: '0.80 ha',
    areaNum: 0.8,
    vendorHi: 'भुगतान दिनांक 14-03-2023',
    vendorEn: 'Paid on 14-03-2023',
    vendorLabelHi: 'भुगतान दिनांक',
    vendorLabelEn: 'Paid on',
    subsidy: '₹23,375',
    subsidyLabelHi: 'राशि',
    subsidyLabelEn: 'Amount',
    stageTextHi: '8 में से चरण 8 - अनुदान अंतरित',
    stageTextEn: 'Stage 8 of 8 - subsidy transferred',
    progressPercent: 100,
    progressColor: 'bg-emerald-600',
    actionLabelHi: 'प्रमाण-पत्र',
    actionLabelEn: 'Certificate',
    actionClass: 'bg-white hover:bg-slate-100 text-slate-800 border border-slate-300',
    financialYear: '2022-23',
    appliedDate: '20-09-2022',
  },
];

const STORAGE_KEY = 'mpfsts_farmer_applications';

export const getFarmerApplications = (): FarmerApplication[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {}
  return DEFAULT_FARMER_APPLICATIONS;
};

export const saveFarmerApplications = (apps: FarmerApplication[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
    window.dispatchEvent(new Event('mpfsts_applications_updated'));
  } catch (err) {
    console.error('Failed to save farmer applications to localStorage', err);
  }
};

export const addFarmerApplication = (app: FarmerApplication): FarmerApplication[] => {
  const current = getFarmerApplications();
  const updated = [app, ...current];
  saveFarmerApplications(updated);
  return updated;
};
