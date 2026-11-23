export type StageId =
  | 'home'
  | 'stage-1-farmer-adh'
  | 'stage-2-mp-agro-assign'
  | 'stage-3-vendor-pack-bill'
  | 'stage-4-mp-agro-receive'
  | 'stage-5-adh-receive-block'
  | 'stage-6-sdho-verify'
  | 'stage-7-farmer-delivery';

export interface StageConfig {
  id: StageId;
  stageNumber: number; // 0 for home, 1-7 for stages
  key: string;
  titleHi: string;
  titleEn: string;
  shortTitleHi: string;
  shortTitleEn: string;
  subtitleHi: string;
  subtitleEn: string;
  roleHi: string;
  roleEn: string;
  actorCode: 'home' | 'farmer_adh' | 'mp_agro' | 'vendor' | 'adh' | 'sdho' | 'farmer';
  badgeColor: string;
  accentColor: string;
}

export interface EBillItem {
  srNo: number;
  itemDescription: string;
  hsnCode: string;
  quantityWeight: string;
  ratePerUnit: number;
  totalTaxable: number;
  gstRate: number; // e.g. 12 or 18%
  gstAmount: number;
  grandTotal: number;
}

export interface EBillDetails {
  eBillNo: string;
  eBillDate: string;
  eWayBillNo: string;
  vehicleNo: string;
  driverName?: string;
  driverMobile?: string;
  vendorGstin: string;
  vendorAddress: string;
  items: EBillItem[];
  subTotal: number;
  totalGst: number;
  grandTotal: number;
  paymentMode: string;
  authorizedSignatory: string;
}

export type ReceivingStatus = 'Received' | 'Pending';

export interface FarmerApplication {
  id: string; // e.g. MP-2026-FST-101
  farmerName: string;
  farmerNameHi: string;
  fatherName: string;
  mobile: string;
  aadhaarMasked: string;
  category: 'General' | 'OBC' | 'SC' | 'ST';
  village: string;
  block: string;
  district: string;

  // Exact required columns
  scheme: string;             // Scheme name (e.g. PMKSY - PDMC)
  subScheme: string;          // Sub-Scheme (e.g. Drip Irrigation Wide Spacing)
  schemeType: string;         // Scheme-Type (e.g. CSS 60:40, State Plan, TSP)
  hectareArea: string;        // Hectare (Mean the Area, e.g. 1.50 Ha)
  weightOrQuantity: string;   // Weight How Much We Want (e.g. 16mm Inline Drip 1850m / 42kg)
  moneyNeeded: string;        // Money Needed (Total project cost, e.g. ₹ 98,400)
  subsidyPercentage: string;  // Subsidy Percentage (e.g. 55%, 70%, 80%)
  subsidyAmount: string;      // Subsidy Amount (e.g. ₹ 54,120)
  farmerShare: string;        // Farmer share (e.g. ₹ 44,280)

  // Current stage in the 7-step pipeline
  currentStage: number;       // 1 to 7

  // Stage 1: ADH Review
  adhChecked: boolean;
  adhReviewedDate?: string;
  adhOfficerName: string;

  // Stage 2: MP Agro Vendor Assignment
  vendorAssigned: boolean;
  vendorName: string;
  assignedVendors?: string[];
  workOrderNo: string;
  workOrderDate?: string;

  // Stage 3: Vendor Packing & e-Bill Generation
  packed: boolean;
  eBillGenerated: boolean;
  eBill?: EBillDetails;
  dispatchDate?: string;

  // Stage 4: MP Agro Receiving (Received / Pending)
  mpAgroStatus: ReceivingStatus;
  mpAgroReceivedDate?: string;
  mpAgroRemarks?: string;

  // Stage 5: District ADH Receiving (Received / Pending) & Block Dispatch
  adhStatus: ReceivingStatus;
  adhReceivedDate?: string;
  forwardedToBlock: boolean;
  blockDispatchDate?: string;

  // Stage 6: Block SDHO Verification
  sdhoVerified: boolean;
  sdhoVerificationDate?: string;
  sdhoOfficerName: string;
  sdhoRemarks?: string;

  // Stage 7: Farmer Delivery
  delivered: boolean;
  deliveredDate?: string;
  otpVerified: boolean;
  otpTransactionId?: string;
  acknowledgementNo?: string;

  stageNotes?: string;
}
