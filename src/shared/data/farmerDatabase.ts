export interface FarmerRecord {
  samagraId: string;
  name: string;
  nameHi: string;
  fatherName: string;
  fatherNameHi: string;
  regId: string;
  mobile: string;
  aadhaar: string;
  category: string;
  district: string;
  districtHi: string;
  block: string;
  blockHi: string;
  village: string;
  villageHi: string;
  address: string;
  khasraNo: string;
  addedKhasras?: Array<{ khasraNo: string; area: string }>;
  totalArea: string;
  totalLandArea: string;
  accountHolderName: string;
  accountNumber: string;
  bankBranch: string;
  ifscCode: string;
  bankAccount: string;
  landType?: string;
  irrigationMethod?: string;
  waterQuality?: string;
  waterLoggingProblem?: string;
  drainageFacility?: string;
  roadCondition?: string;
  distanceFromCity?: string;
  infrastructureStatus?: string;
  residenceOnFarm?: string;
  farmerEducation?: string;
  incomeSource?: string;
  machineryStatus?: string;
  horticultureCropArea?: string;
  isDbtLinked: boolean;
  isLandMapped: boolean;
  isFaceCaptured: boolean;
  capturedPhoto?: string;
  isProfileComplete?: boolean;
  statusSummaryHi: string;
  statusSummaryEn: string;
}

export const INITIAL_MOCK_FARMERS: Record<string, FarmerRecord> = {
  '123456789': {
    samagraId: '123456789',
    name: 'Ramprasad Patel',
    nameHi: 'रामप्रसाद पटेल',
    fatherName: 'Late Shivlal Patel',
    fatherNameHi: 'स्व. शिवलाल पटेल',
    regId: 'MPH/2026/4/778213',
    mobile: '94250-12345',
    aadhaar: 'XXXX XXXX 1234',
    category: 'OBC',
    district: 'Chhindwara',
    districtHi: 'छिंदवाड़ा',
    block: 'Sausar',
    blockHi: 'सौंसर',
    village: 'Sawanga',
    villageHi: 'सारंगा',
    address: 'वार्ड क्र. 4, मेन रोड, ग्राम सारंगा, सौंसर, जिला छिंदवाड़ा',
    khasraNo: '112/2',
    addedKhasras: [{ khasraNo: '112/3', area: '1.20' }],
    totalArea: '1.80',
    totalLandArea: '3.00',
    accountHolderName: 'रामप्रसाद पटेल',
    accountNumber: '30987654471',
    bankBranch: 'भारतीय स्टेट बैंक, सौंसर शाखा',
    ifscCode: 'SBIN0001234',
    bankAccount: 'SBI • XXXXXXXX4471 (DBT Active)',
    landType: 'सिंचित',
    irrigationMethod: 'नलकूप / बोरवेल',
    waterQuality: 'मीठा / उत्तम',
    waterLoggingProblem: 'नहीं',
    drainageFacility: 'उपलब्ध (उत्तम)',
    roadCondition: 'पक्की सड़क (डामर / कंक्रीट)',
    distanceFromCity: '12',
    infrastructureStatus: 'उपलब्ध',
    residenceOnFarm: 'हाँ',
    farmerEducation: 'स्नातक',
    incomeSource: 'केवल कृषि',
    machineryStatus: 'स्वयं का ट्रैक्टर एवं उपकरण',
    horticultureCropArea: '1.20',
    isDbtLinked: true,
    isLandMapped: true,
    isFaceCaptured: true,
    isProfileComplete: true,
    statusSummaryHi: 'पूर्ण एवं सत्यापित (Completely Done)',
    statusSummaryEn: 'Completely Done',
  },
  '123456788': {
    samagraId: '123456788',
    name: 'Dinesh Kumar Sharma',
    nameHi: 'दिनेश कुमार शर्मा',
    fatherName: 'Shri Radheshyam Sharma',
    fatherNameHi: 'श्री राधेश्याम शर्मा',
    regId: 'MPH/2026/4/891234',
    mobile: '98260-98765',
    aadhaar: 'XXXX XXXX 9876',
    category: 'General',
    district: 'Indore',
    districtHi: 'इंदौर',
    block: 'Depalpur',
    blockHi: 'देपालपुर',
    village: 'Gautampura',
    villageHi: 'गौतमपुरा',
    address: 'गली नं. 2, चामुंडा माता मंदिर के पास, गौतमपुरा, देपालपुर, इंदौर',
    khasraNo: '204/1A',
    addedKhasras: [],
    totalArea: '2.45',
    totalLandArea: '2.45',
    accountHolderName: 'दिनेश कुमार शर्मा',
    accountNumber: '40912389912',
    bankBranch: 'बैंक ऑफ बड़ौदा, देपालपुर शाखा',
    ifscCode: 'BARB0DEPALP',
    bankAccount: 'Bank of Baroda • XXXXXXXX9912 (No DBT)',
    isDbtLinked: false,
    isLandMapped: true,
    isFaceCaptured: true,
    statusSummaryHi: 'DBT बैंक से असंलग्न (DBT not linked)',
    statusSummaryEn: 'DBT not linked with bank',
  },
  '123456787': {
    samagraId: '123456787',
    name: 'Mukesh Chandra Ahirwar',
    nameHi: 'मुकेश चंद्र अहिरवार',
    fatherName: 'Late Pannalal Ahirwar',
    fatherNameHi: 'स्व. पन्नालाल अहिरवार',
    regId: 'MPH/2026/4/456123',
    mobile: '97550-45678',
    aadhaar: 'XXXX XXXX 4567',
    category: 'SC',
    district: 'Ujjain',
    districtHi: 'उज्जैन',
    block: 'Badnagar',
    blockHi: 'बड़नगर',
    village: 'Runija',
    villageHi: 'रुणिजा',
    address: 'मकान नं. 12, बस स्टैंड रोड, रुणिजा, बड़नगर, उज्जैन',
    khasraNo: '88/3',
    addedKhasras: [{ khasraNo: '88/4', area: '0.90' }],
    totalArea: '1.50',
    totalLandArea: '2.40',
    accountHolderName: 'मुकेश चंद्र अहिरवार',
    accountNumber: '50123456789',
    bankBranch: 'पंजाब नेशनल बैंक, बड़नगर शाखा',
    ifscCode: 'PUNB0123400',
    bankAccount: 'PNB • XXXXXXXX6789 (DBT Active)',
    isDbtLinked: true,
    isLandMapped: true,
    isFaceCaptured: true,
    statusSummaryHi: 'पूर्ण एवं सत्यापित (Completed)',
    statusSummaryEn: 'Completed',
  },
  '123456786': {
    samagraId: '123456786',
    name: 'Sanjay Singh Solanki',
    nameHi: 'संजय सिंह सोलंकी',
    fatherName: 'Shri Ganpat Singh Solanki',
    fatherNameHi: 'श्री गनपत सिंह सोलंकी',
    regId: 'MPH/2026/4/789456',
    mobile: '91790-78912',
    aadhaar: 'XXXX XXXX 7891',
    category: 'ST',
    district: 'Dhar',
    districtHi: 'धार',
    block: 'Kukshi',
    blockHi: 'कुक्षी',
    village: 'Bagh',
    villageHi: 'बाग',
    address: 'ग्राम बाग, पोस्ट कुक्षी, जिला धार',
    khasraNo: '314/7',
    addedKhasras: [],
    totalArea: '3.20',
    totalLandArea: '3.20',
    accountHolderName: 'संजय सिंह सोलंकी',
    accountNumber: '60987654321',
    bankBranch: 'बैंक ऑफ इंडिया, कुक्षी शाखा',
    ifscCode: 'BKID0008912',
    bankAccount: 'BOI • XXXXXXXX4321 (No DBT)',
    isDbtLinked: false,
    isLandMapped: true,
    isFaceCaptured: false,
    statusSummaryHi: 'DBT बैंक से असंलग्न (DBT not linked)',
    statusSummaryEn: 'DBT not linked with bank',
  },
  '123456785': {
    samagraId: '123456785',
    name: 'Kamlesh Kumar Yadav',
    nameHi: 'कमलेश कुमार यादव',
    fatherName: 'Shri Motiram Yadav',
    fatherNameHi: 'श्री मोतीराम यादव',
    regId: 'MPH/2026/4/321987',
    mobile: '98930-32165',
    aadhaar: 'XXXX XXXX 3216',
    category: 'OBC',
    district: 'Narmadapuram',
    districtHi: 'नर्मदापुरम',
    block: 'Itarsi',
    blockHi: 'इटारसी',
    village: 'Kesla',
    villageHi: 'केसला',
    address: 'वार्ड 08, केसला, इटारसी, नर्मदापुरम',
    khasraNo: '45/1 (Unmapped)',
    addedKhasras: [],
    totalArea: '0.00',
    totalLandArea: '0.00',
    accountHolderName: 'कमलेश कुमार यादव',
    accountNumber: '30129876543',
    bankBranch: 'सेंट्रल बैंक ऑफ इंडिया, इटारसी शाखा',
    ifscCode: 'CBIN0281234',
    bankAccount: 'Central Bank • XXXXXXXX6543 (No DBT)',
    isDbtLinked: false,
    isLandMapped: false,
    isFaceCaptured: false,
    statusSummaryHi: 'भू-अभिलेख व DBT असंलग्न (Unmapped Land & No DBT)',
    statusSummaryEn: 'Unmapped Land Record and dbt not linked',
  },
};

const STORAGE_KEY = 'mpfsts_mock_farmers_v5';

export const getStoredFarmerDatabase = (): Record<string, FarmerRecord> => {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...INITIAL_MOCK_FARMERS, ...parsed };
    }
  } catch (err) {
    console.error('Failed to read farmer database from storage', err);
  }
  return { ...INITIAL_MOCK_FARMERS };
};

export const saveFarmerRecord = (record: FarmerRecord): void => {
  try {
    const current = getStoredFarmerDatabase();
    current[record.samagraId] = record;
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch (err) {
    console.error('Failed to save farmer record', err);
  }
};

export const getFarmerRecordBySamagraId = (id: string): FarmerRecord | null => {
  const cleanId = id.trim();
  if (!cleanId) {
    return null;
  }
  const db = getStoredFarmerDatabase();
  const found = db[cleanId] || INITIAL_MOCK_FARMERS[cleanId];
  if (found) {
    return {
      ...found,
      name: found.name || INITIAL_MOCK_FARMERS[cleanId]?.name || 'Ramprasad Patel',
      nameHi: found.nameHi || INITIAL_MOCK_FARMERS[cleanId]?.nameHi || 'रामप्रसाद पटेल',
      fatherName:
        found.fatherName || INITIAL_MOCK_FARMERS[cleanId]?.fatherName || 'Late Shivlal Patel',
      fatherNameHi:
        found.fatherNameHi || INITIAL_MOCK_FARMERS[cleanId]?.fatherNameHi || 'स्व. शिवलाल पटेल',
    };
  }

  // Fallback aliases for convenience
  if (cleanId === '987654321') return db['123456788'] || INITIAL_MOCK_FARMERS['123456788'] || null;
  if (cleanId === '456789123') return db['123456787'] || INITIAL_MOCK_FARMERS['123456787'] || null;
  if (cleanId === '789123456') return db['123456786'] || INITIAL_MOCK_FARMERS['123456786'] || null;
  if (cleanId === '321654987') return db['123456785'] || INITIAL_MOCK_FARMERS['123456785'] || null;

  if (cleanId.length === 9) {
    return {
      ...INITIAL_MOCK_FARMERS['123456789'],
      samagraId: cleanId,
      name: 'Ramprasad Patel',
      nameHi: 'रामप्रसाद पटेल',
      fatherName: 'Late Shivlal Patel',
      fatherNameHi: 'स्व. शिवलाल पटेल',
    };
  }

  return null;
};
