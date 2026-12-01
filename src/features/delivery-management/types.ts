export type StageId =
  | 'home'
  | 'stage-1-adh-component'
  | 'stage-2-mp-agro-vendor'
  | 'stage-3-vendor-dispatch'
  | 'stage-4-adh-receive'
  | 'stage-5-sdo-receive'
  | 'stage-6-krishak-payment'
  | 'stage-7-sdo-distribution'
  | 'stage-8-vendor-bill'
  | 'stage-9-mp-agro-payment'
  | 'reports'
  | 'workflow-diagram'
  | 'role-portal';

export type UserRole = 'all' | 'krishak' | 'adh' | 'mp_agro' | 'vendor' | 'sdo';

export interface StageConfig {
  id: StageId;
  stageNumber: number;
  key: string;
  titleHi: string;
  titleEn: string;
  shortTitleHi: string;
  shortTitleEn: string;
  loginNameHi: string;
  loginNameEn: string;
  roleHi: string;
  roleEn: string;
  actorCode: UserRole;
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
  gstRate: number;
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
  id: string;
  farmerName: string;
  farmerNameHi: string;
  fatherName: string;
  mobile: string;
  aadhaarMasked: string;
  category: 'General' | 'OBC' | 'SC' | 'ST';
  village: string;
  block: string;
  district: string;

  scheme: string;
  subScheme: string;
  schemeType: string;
  hectareArea: string;
  weightOrQuantity: string;
  moneyNeeded: string;
  subsidyPercentage: string;
  subsidyAmount: string;
  farmerShare: string;

  currentStage: number;

  applicationDate: string;
  applicationStatus: 'Submitted' | 'Selected';
  adhChecked: boolean;
  adhReviewedDate?: string;
  adhOfficerName: string;

  componentForwarded: boolean;
  componentForwardedDate?: string;

  vendorAssigned: boolean;
  vendorName: string;
  assignedVendors?: string[];
  workOrderNo: string;
  workOrderDate?: string;

  packed: boolean;
  dispatched: boolean;
  dispatchDate?: string;
  dispatchVehicleNo?: string;
  dispatchQty?: string;
  eBillGenerated: boolean;
  eBill?: EBillDetails;

  adhStatus: ReceivingStatus;
  adhReceivedDate?: string;
  adhReceivingRemarks?: string;

  sdoStatus: ReceivingStatus;
  sdoReceivedDate?: string;
  sdoReceivingRemarks?: string;

  farmerSharePaid: boolean;
  farmerSharePaymentDate?: string;
  farmerShareTxnId?: string;
  farmerShareReceiptNo?: string;
  farmerShareReceiptUploaded?: boolean;
  farmerShareReceiptUrl?: string;
  farmerShareReceiptFileName?: string;

  delivered: boolean;
  deliveredDate?: string;
  distributionEntryDone: boolean;
  otpVerified: boolean;
  otpTransactionId?: string;
  acknowledgementNo?: string;
  distributionOfficer?: string;

  billUploaded: boolean;
  billNo?: string;
  billDate?: string;
  billAmount?: string;
  billFileName?: string;
  billFileUrl?: string;

  billVerified: boolean;
  billVerificationDate?: string;
  vendorPaid: boolean;
  vendorPaymentDate?: string;
  vendorPaymentTxnId?: string;
  vendorPaymentProofUploaded?: boolean;
  vendorPaymentProofReceiptNo?: string;
  vendorPaymentProofFileName?: string;
  vendorPaymentProofFileUrl?: string;
  processCompleted: boolean;

  stageNotes?: string;
}

export interface ReportDefinition {
  id: string;
  titleHi: string;
  titleEn: string;
  rolesHi: string;
  rolesEn: string;
  roles: UserRole[];
  descriptionHi: string;
  descriptionEn: string;
}
