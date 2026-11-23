/**
 * Delivery Management System (सामग्री वितरण प्रबंधन प्रणाली)
 * Data structures and bilingual definitions mirroring the Delivery Management specification.
 */
import { bi } from '../../shared/components/panel';
import type { Text } from '../../shared/components/panel';

export interface WorkflowStage {
  id: string;
  name: Text;
  role: Text;
  isEnd?: boolean;
}

export interface DeliveryStep {
  stepNumber: number;
  actor: Text;
  actorCode: 'adh' | 'mp_agro' | 'vendor' | 'sdo' | 'farmer';
  description: Text;
  actionDetail?: Text;
}

export interface SystemFeature {
  id: number;
  title: Text;
  description: Text;
  category: Text;
  status: 'planned' | 'core' | 'active';
}

export interface StatusGuideline {
  type: 'order' | 'delivery';
  title: Text;
  description: Text;
  meaning: Text;
  example: Text;
}

export interface MockFarmerOrder {
  orderId: string;
  farmerName: Text;
  village: Text;
  block: Text;
  district: Text;
  material: Text;
  vendor: Text;
  orderStatus: Text;
  deliveryStatus: Text;
  currentStep: number;
  lastUpdated: string;
}

export const DELIVERY_HEADER = {
  title: bi('सामग्री वितरण प्रबंधन प्रणाली', 'Delivery Management System'),
  subtitle: bi(
    'इस मॉड्यूल का उद्देश्य योजना अंतर्गत चयनित किसानों को स्वीकृत सामग्री का वितरण सुनिश्चित करना तथा जिला स्तर से लेकर वेंडर एवं किसान तक संपूर्ण डिलीवरी प्रक्रिया को ऑनलाइन ट्रैक करना है।',
    'The purpose of this module is to ensure distribution of approved materials to selected farmers under the scheme and track the complete delivery process online from district level to vendor and farmer.'
  ),
};

export const WORKFLOW_STAGES: WorkflowStage[] = [
  { id: 'adh_1', name: 'ADH', role: bi('सहायक संचालक उद्यानिकी (जिला)', 'Assistant Director of Horticulture (District)') },
  { id: 'mp_agro_1', name: 'MP Agro', role: bi('राज्य स्तर नोडल एजेंसी', 'State Level Nodal Agency') },
  { id: 'vendor', name: 'Vendor', role: bi('अनुबंधित आपूर्तिकर्ता', 'Empanelled Vendor / Supplier') },
  { id: 'mp_agro_2', name: 'MP Agro सत्यापन', role: bi('सामग्री एवं ऑर्डर सत्यापन', 'Material & Order Verification') },
  { id: 'adh_2', name: 'ADH', role: bi('जिला स्तर सत्यापन व आवंटन', 'District Level Allocation') },
  { id: 'sdo', name: 'SDO', role: bi('विकासखंड उद्यानिकी अधिकारी', 'Sub-Divisional Officer (Block)') },
  { id: 'farmer', name: bi('किसान', 'Farmer'), role: bi('अंतिम लाभार्थी', 'End Beneficiary'), isEnd: true },
];

export const DELIVERY_MANAGEMENT_STEPS: DeliveryStep[] = [
  {
    stepNumber: 1,
    actor: bi('जिला स्तर (ADH)', 'District Level (ADH)'),
    actorCode: 'adh',
    description: bi(
      'जिले में योजना अंतर्गत चयनित किसानों के आवेदनों की सूची तैयार की जाएगी।',
      'List of selected farmer applications under the scheme will be prepared at district level.'
    ),
    actionDetail: bi(
      'लॉटरी / वरीयता सूची से चयनित कृषकों की स्वीकृति एवं अग्रिम सत्यापन।',
      'Approval and preliminary verification of selected farmers from lottery / merit list.'
    ),
  },
  {
    stepNumber: 2,
    actor: bi('MP Agro (State Level)', 'MP Agro (State Level)'),
    actorCode: 'mp_agro',
    description: bi(
      'जिला स्तर से प्राप्त किसानों की सूची MP Agro को प्रेषित की जाएगी।',
      'List of farmers received from district level will be transmitted to MP Agro.'
    ),
    actionDetail: bi(
      'राज्य नोडल द्वारा समेकित मांग का परीक्षण एवं संबंधित वेंडरों का निर्धारण।',
      'Consolidated demand examination and vendor assignment by state nodal agency.'
    ),
  },
  {
    stepNumber: 3,
    actor: bi('Vendor Level', 'Vendor Level'),
    actorCode: 'vendor',
    description: bi(
      'MP Agro द्वारा किसानों की सूची वेंडर को उपलब्ध कराई जाएगी, जिसके आधार पर वेंडर सामग्री एवं ऑर्डर तैयार करेगा।',
      'MP Agro will provide farmer list to vendor, based on which the vendor will prepare material and orders.'
    ),
    actionDetail: bi(
      'स्वीकृत तकनीकी विनिर्देशों के अनुसार सामग्री की पैकेजिंग व बारकोड टैगिंग।',
      'Packaging and barcode tagging of materials as per approved technical specifications.'
    ),
  },
  {
    stepNumber: 4,
    actor: bi('Vendor to MP Agro', 'Vendor to MP Agro'),
    actorCode: 'vendor',
    description: bi(
      'वेंडर द्वारा किसानवार सामग्री एवं ऑर्डर की सूची MP Agro को प्रस्तुत की जाएगी।',
      'Vendor will submit farmer-wise material and order manifests to MP Agro.'
    ),
    actionDetail: bi(
      'चालान, बैच संख्या, वारंटी कार्ड एवं आपूर्ति सूची का डिजिटल अपलोड।',
      'Digital upload of challans, batch numbers, warranty cards, and supply manifests.'
    ),
  },
  {
    stepNumber: 5,
    actor: bi('MP Agro Verification', 'MP Agro Verification'),
    actorCode: 'mp_agro',
    description: bi(
      'MP Agro द्वारा प्राप्त समस्त ऑर्डर का परीक्षण एवं सत्यापन किया जाएगा।',
      'All orders received will be examined and verified by MP Agro quality control.'
    ),
    actionDetail: bi(
      'सामग्री गुणवत्ता मानक एवं विनिर्देशों का मिलान तथा स्वीकृति मोहर।',
      'Material quality benchmark check, specification matching, and digital approval stamp.'
    ),
  },
  {
    stepNumber: 6,
    actor: bi('District Level (ADH)', 'District Level (ADH)'),
    actorCode: 'adh',
    description: bi(
      'सत्यापित ऑर्डर संबंधित जिले के ADH लॉगिन पर भेजा जाएगा।',
      'Verified orders will be dispatched to the respective district ADH login.'
    ),
    actionDetail: bi(
      'जिला स्तर पर स्टॉक आमद एवं ब्लॉकवार वितरण आवंटन आदेश जारी।',
      'District stock arrival confirmation and block-wise distribution allocation orders.'
    ),
  },
  {
    stepNumber: 7,
    actor: bi('Block Level (SDO)', 'Block Level (SDO)'),
    actorCode: 'sdo',
    description: bi(
      'ADH द्वारा ऑर्डर विकासखंड स्तर के SDO लॉगिन पर अग्रेषित किया जाएगा।',
      'ADH will forward the orders to the Block-level SDO login.'
    ),
    actionDetail: bi(
      'विकासखंड डिपो पर सामग्री प्राप्ति सत्यापन एवं कृषक सूचना (SMS/कॉल)।',
      'Material receipt verification at block depot and farmer notification via SMS/Call.'
    ),
  },
  {
    stepNumber: 8,
    actor: bi('Material Distribution', 'Material Distribution'),
    actorCode: 'farmer',
    description: bi(
      'SDO द्वारा संबंधित किसानों को स्वीकृत सामग्री का वितरण कराया जाएगा।',
      'SDO will facilitate distribution of approved materials to the concerned farmers.'
    ),
    actionDetail: bi(
      'बायोमेट्रिक / OTP सत्यापन उपरांत सामग्री हैंडओवर एवं डिजिटल पावती।',
      'Material handover upon biometric / OTP verification and digital receipt generation.'
    ),
  },
];

export const MATERIAL_SUPPLY_STEPS: DeliveryStep[] = [
  {
    stepNumber: 1,
    actor: bi('जिला स्तर', 'District Level'),
    actorCode: 'adh',
    description: bi(
      'चयनित किसानों की सूची MP Agro को भेजी जाएगी।',
      'List of selected farmers will be sent to MP Agro.'
    ),
    actionDetail: bi(
      'योजनावार एवं घटकवार मांग पत्रक का राज्य स्तर को प्रेषण।',
      'Dispatch of scheme-wise and component-wise requirement sheets to state level.'
    ),
  },
  {
    stepNumber: 2,
    actor: bi('MP Agro', 'MP Agro'),
    actorCode: 'mp_agro',
    description: bi(
      'किसानवार सूची संबंधित वेंडर को उपलब्ध कराई जाएगी।',
      'Farmer-wise list will be provided to the empanelled vendor.'
    ),
    actionDetail: bi(
      'कार्यादेश जारी कर आपूर्ति की समयसीमा (SLA) निर्धारित की जाएगी।',
      'Issuance of supply work-order with defined turnaround time (SLA).'
    ),
  },
  {
    stepNumber: 3,
    actor: bi('वेंडर', 'Vendor'),
    actorCode: 'vendor',
    description: bi(
      'सूची के अनुसार आवश्यक सामग्री तैयार की जाएगी।',
      'Required material will be manufactured/prepared according to the list.'
    ),
    actionDetail: bi(
      'मानक BIS/ISO गुणवत्ता अनुसार सामग्री संयोजन एवं पैकेजिंग।',
      'Assembly and packaging compliant with BIS/ISO quality standards.'
    ),
  },
  {
    stepNumber: 4,
    actor: bi('वेंडर', 'Vendor'),
    actorCode: 'vendor',
    description: bi(
      'समस्त सामग्री MP Agro को भेजी जाएगी।',
      'All manufactured material will be dispatched to MP Agro central warehouse.'
    ),
    actionDetail: bi(
      'वाहन ट्रैकिंग (GPS) एवं ई-वे बिल के साथ ट्रांजिट स्थिति अपडेट।',
      'Transit status update with GPS vehicle tracking and e-way bill.'
    ),
  },
  {
    stepNumber: 5,
    actor: bi('MP Agro', 'MP Agro'),
    actorCode: 'mp_agro',
    description: bi(
      'प्राप्त सामग्री का सत्यापन एवं जिलेवार वर्गीकरण किया जाएगा।',
      'Verification and district-wise segregation of received materials.'
    ),
    actionDetail: bi(
      'रैंडम सैंपलिंग, लैब परीक्षण रिपोर्ट सत्यापन एवं जिला कंसाइनमेंट निर्माण।',
      'Random sampling, lab test report validation, and district consignment creation.'
    ),
  },
  {
    stepNumber: 6,
    actor: bi('MP Agro', 'MP Agro'),
    actorCode: 'mp_agro',
    description: bi(
      'सामग्री संबंधित ADH को उपलब्ध कराई जाएगी।',
      'Material will be delivered to the concerned District ADH depot.'
    ),
    actionDetail: bi(
      'जिले के मुख्य गोदाम पर सुरक्षित परिवहन एवं संयुक्त आमद पंजीयन।',
      'Safe transport and joint receiving entry at the district main warehouse.'
    ),
  },
  {
    stepNumber: 7,
    actor: bi('ADH', 'ADH'),
    actorCode: 'adh',
    description: bi(
      'सामग्री संबंधित SDO तक पहुंचाई जाएगी।',
      'Material will be transported from district to concerned Block SDO.'
    ),
    actionDetail: bi(
      'तहसील/विकासखंड स्तर पर आवश्यकता अनुसार द्वितीयक परिवहन।',
      'Secondary transport to Tehsil/Block depot according to approved rosters.'
    ),
  },
  {
    stepNumber: 8,
    actor: bi('SDO', 'SDO'),
    actorCode: 'sdo',
    description: bi(
      'किसानों को सामग्री वितरित की जाएगी तथा वितरण की जानकारी पोर्टल पर अपडेट की जाएगी।',
      'Material will be distributed to farmers and distribution details updated on portal.'
    ),
    actionDetail: bi(
      'फोटोग्राफ, जियो-टैगिंग एवं कृषक हस्ताक्षर के साथ वितरण पंजी पूर्ण करना।',
      'Completion of delivery log with live photo, geo-tagging, and farmer acknowledgement.'
    ),
  },
];

export const REQUIRED_FEATURES: SystemFeature[] = [
  {
    id: 1,
    title: bi('Farmer Selection List', 'Farmer Selection List'),
    description: bi('चयनित किसानों की सूची', 'List of selected farmers under approved horticulture schemes'),
    category: bi('प्रारंभिक चयन', 'Selection & Allocation'),
    status: 'core',
  },
  {
    id: 2,
    title: bi('Vendor Mapping', 'Vendor Mapping'),
    description: bi('योजना एवं सामग्री के अनुसार वेंडर मैपिंग', 'Vendor mapping based on scheme and material specifications'),
    category: bi('आपूर्तिकर्ता प्रबंधन', 'Supplier Management'),
    status: 'core',
  },
  {
    id: 3,
    title: bi('Farmer-wise Order', 'Farmer-wise Order'),
    description: bi('किसानवार ऑर्डर जनरेशन', 'Farmer-wise order generation with unique barcode tracking'),
    category: bi('ऑर्डर प्रक्रिया', 'Order Operations'),
    status: 'core',
  },
  {
    id: 4,
    title: bi('Order Verification', 'Order Verification'),
    description: bi('MP Agro द्वारा ऑर्डर सत्यापन', 'Order verification and quality certification by MP Agro'),
    category: bi('गुणवत्ता नियंत्रण', 'Quality Control'),
    status: 'core',
  },
  {
    id: 5,
    title: bi('Material Dispatch', 'Material Dispatch'),
    description: bi('सामग्री डिस्पैच एंट्री', 'Material dispatch entry with vehicle & challan tracking'),
    category: bi('लॉजिस्टिक्स', 'Logistics'),
    status: 'active',
  },
  {
    id: 6,
    title: bi('District-wise Tracking', 'District-wise Tracking'),
    description: bi('जिलेवार सामग्री ट्रैकिंग', 'District-wise material transit and receipt monitoring'),
    category: bi('निगरानी', 'Monitoring'),
    status: 'active',
  },
  {
    id: 7,
    title: bi('Block-wise Delivery', 'Block-wise Delivery'),
    description: bi('विकासखंड स्तर पर सामग्री प्राप्ति', 'Material receipt and stocking at block/SDO level'),
    category: bi('स्थानीय वितरण', 'Local Distribution'),
    status: 'active',
  },
  {
    id: 8,
    title: bi('Farmer Delivery', 'Farmer Delivery'),
    description: bi('किसान को सामग्री वितरण', 'Direct material handover and verification to farmer'),
    category: bi('हस्तांतरण', 'Handover'),
    status: 'core',
  },
  {
    id: 9,
    title: bi('Delivery Acknowledgement', 'Delivery Acknowledgement'),
    description: bi('किसान से प्राप्ति की पुष्टि', 'Delivery confirmation from farmer via OTP / e-Sign'),
    category: bi('सत्यापन', 'Verification'),
    status: 'core',
  },
  {
    id: 10,
    title: bi('MIS Dashboard', 'MIS Dashboard'),
    description: bi('ऑर्डर एवं वितरण की रिपोर्ट', 'Comprehensive reports on orders, dispatches, and pending deliveries'),
    category: bi('रिपोर्टिंग', 'Analytics & Reports'),
    status: 'planned',
  },
];

export const STATUS_RECOMMENDATIONS: StatusGuideline[] = [
  {
    type: 'order',
    title: bi('Order Status (ऑर्डर स्थिति)', 'Order Status'),
    description: bi('किसान का ऑर्डर स्वीकृत हुआ है या लंबित', "Farmer's order approval lifecycle"),
    meaning: bi('यह दर्शाता है कि किसान का आवेदन व मांग प्रशासनिक रूप से स्वीकृत हो चुकी है।', 'Indicates that the farmer application and order have been administratively approved.'),
    example: bi('स्वीकृत / प्रक्रियाधीन / निरस्त', 'Approved / In Process / Rejected'),
  },
  {
    type: 'delivery',
    title: bi('Material Delivery Status (सामग्री वितरण स्थिति)', 'Material Delivery Status'),
    description: bi('सामग्री वेंडर द्वारा भेजी गई है, MP Agro को प्राप्त हुई है या किसान को वितरित हो चुकी है', 'Physical transit and custody lifecycle of the material'),
    meaning: bi('यह भौतिक सामग्री के परिवहन, गुणवत्ता परीक्षण तथा कृषक को सुपुर्दगी की वास्तविक स्थिति को दर्शाता है।', 'Tracks the physical shipment, quality inspection, and actual delivery to the beneficiary farmer.'),
    example: bi('डिस्पैच / MP Agro प्राप्त / SDO स्टॉक / कृषक को वितरित', 'Dispatched / Received at MP Agro / In SDO Stock / Delivered to Farmer'),
  },
];

export const KPI_SUMMARY = [
  {
    label: bi('कुल चयनित कृषक', 'Total Selected Farmers'),
    value: '42,850',
    note: bi('52 जिलों में स्वीकृत', 'Approved across 52 districts'),
    tone: 'blue' as const,
  },
  {
    label: bi('सत्यापित ऑर्डर', 'Verified Orders'),
    value: '38,420',
    note: bi('MP Agro द्वारा गुणवत्ता सत्यापित', 'Quality verified by MP Agro'),
    tone: 'purple' as const,
  },
  {
    label: bi('डिस्पैच सामग्री', 'Dispatched Materials'),
    value: '31,190',
    note: bi('ट्रांजिट एवं ब्लॉक डिपो में उपलब्ध', 'In transit or at block depots'),
    tone: 'amber' as const,
  },
  {
    label: bi('सफल वितरण (OTP पुष्टि)', 'Delivered to Farmers'),
    value: '27,640',
    note: bi('88.6% संतुष्टि दर', '88.6% confirmed satisfaction'),
    tone: 'green' as const,
  },
];

export const MOCK_ORDERS: MockFarmerOrder[] = [
  {
    orderId: 'MPFSTS-ORD-2026-1042',
    farmerName: bi('रामेश्वर पाटीदार', 'Rameshwar Patidar'),
    village: bi('ग्राम मेहतवाड़ा', 'Mehatwada Village'),
    block: bi('आष्टा', 'Ashta'),
    district: bi('सीहोर', 'Sehore'),
    material: bi('ड्रिप सिंचाई प्रणाली (1.5 हेक्टेयर)', 'Drip Irrigation System (1.5 Ha)'),
    vendor: bi('Jain Irrigation Systems Ltd.', 'Jain Irrigation Systems Ltd.'),
    orderStatus: bi('स्वीकृत (Approved)', 'Approved'),
    deliveryStatus: bi('SDO ब्लॉक डिपो में प्राप्त', 'Received at SDO Block Depot'),
    currentStep: 7,
    lastUpdated: '22-11-2026',
  },
  {
    orderId: 'MPFSTS-ORD-2026-1088',
    farmerName: bi('अनिता बाई', 'Anita Bai'),
    village: bi('ग्राम रुपाखेड़ी', 'Rupakhedi Village'),
    block: bi('तराना', 'Tarana'),
    district: bi('उज्जैन', 'Ujjain'),
    material: bi('शेडनेट हाउस 1000 वर्ग मी.', 'Shade Net House 1000 sq.m.'),
    vendor: bi('Netafim India Pvt. Ltd.', 'Netafim India Pvt. Ltd.'),
    orderStatus: bi('स्वीकृत (Approved)', 'Approved'),
    deliveryStatus: bi('MP Agro गुणवत्ता सत्यापन जारी', 'Under MP Agro QC Verification'),
    currentStep: 5,
    lastUpdated: '21-11-2026',
  },
  {
    orderId: 'MPFSTS-ORD-2026-0975',
    farmerName: bi('देवेन्द्र शर्मा', 'Devendra Sharma'),
    village: bi('ग्राम सांगाखेड़ा', 'Sangakheda Village'),
    block: bi('बाबई (माखननगर)', 'Babai (Makhannagar)'),
    district: bi('नर्मदापुरम', 'Narmadapuram'),
    material: bi('पोर्टेबल स्प्रिंकलर सेट (2.0 हेक्टेयर)', 'Portable Sprinkler Set (2.0 Ha)'),
    vendor: bi('Premier Irrigation Adritec', 'Premier Irrigation Adritec'),
    orderStatus: bi('स्वीकृत (Approved)', 'Approved'),
    deliveryStatus: bi('कृषक को वितरित (OTP सत्यापित)', 'Delivered to Farmer (OTP Verified)'),
    currentStep: 8,
    lastUpdated: '20-11-2026',
  },
  {
    orderId: 'MPFSTS-ORD-2026-1120',
    farmerName: bi('कमल सिंह भील', 'Kamal Singh Bhil'),
    village: bi('ग्राम झिरी', 'Jhiri Village'),
    block: bi('धरमपुरी', 'Dharampuri'),
    district: bi('धार', 'Dhar'),
    material: bi('माइक्रो स्प्रिंकलर सिस्टम', 'Micro Sprinkler System'),
    vendor: bi('Captain Polyplast Ltd.', 'Captain Polyplast Ltd.'),
    orderStatus: bi('स्वीकृत (Approved)', 'Approved'),
    deliveryStatus: bi('वेंडर द्वारा सामग्री तैयार की जा रही है', 'Material being packed by Vendor'),
    currentStep: 3,
    lastUpdated: '23-11-2026',
  },
];
