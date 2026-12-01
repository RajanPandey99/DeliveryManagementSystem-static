import React, { useState, useMemo } from "react";
import {
  CheckCircle2,
  Search,
  Building2,
  Check,
  ArrowRight,
  Send,
  ChevronDown,
  QrCode,
  UploadCloud,
  Save,
  FileText,
  Receipt,
  Eye,
  Package,
  Clock,
} from "lucide-react";
import type { FarmerApplication, StageConfig, ReceivingStatus } from "./types";
import { FarmerReceiptModal } from "./components/FarmerReceiptModal";
import { KrishakPaymentQRModal } from "./components/KrishakPaymentQRModal";
import { VendorPaymentQRModal } from "./components/VendorPaymentQRModal";
import { VendorBillModal } from "./components/VendorBillModal";

interface StageViewProps {
  stage: StageConfig;
  farmers: FarmerApplication[];
  onViewFarmer?: (farmer: FarmerApplication) => void;
  onViewEBill: (farmer: FarmerApplication) => void;
  onViewPaymentProof?: (farmer: FarmerApplication) => void;
  onViewFarmerReceipt?: (farmer: FarmerApplication) => void;
  onAdvanceFarmer: (
    farmerId: string,
    extraData?: Partial<FarmerApplication>,
  ) => void;
  onAdvanceMultipleFarmers: (
    farmerIds: string[],
    extraData?: Partial<FarmerApplication>,
  ) => void;
  onToggleReceivingStatus?: (
    farmerId: string,
    field: "adhStatus" | "sdoStatus",
  ) => void;
  onBatchToggleReceivingStatus?: (
    farmerIds: string[],
    field: "adhStatus" | "sdoStatus",
    status: ReceivingStatus,
  ) => void;
  language: "hi" | "en";
}

const EMPANELLED_VENDORS = [
  "Netafim Irrigation India Pvt Ltd",
  "Jain Irrigation Systems Ltd",
  "Finolex Plasson Industries Pvt Ltd",
  "EPC Mahindra Agrotech Ltd",
  "MP State Agro Industries Development Corp",
];

interface VendorGroupRow {
  groupKey: string;
  farmerIds: string[];
  scheme: string;
  subScheme: string;
  district: string;
  block: string;
  farmerCount: number;
  itemType: string;
  totalAmount: string;
  farmers: FarmerApplication[];
  adhStatus: ReceivingStatus;
  sdoStatus: ReceivingStatus;
}

export const StageView: React.FC<StageViewProps> = ({
  stage,
  farmers,
  onViewEBill: _onViewEBill,
  onViewPaymentProof,
  onViewFarmerReceipt,
  onAdvanceFarmer,
  onAdvanceMultipleFarmers,
  onToggleReceivingStatus,
  onBatchToggleReceivingStatus,
  language,
}) => {
  const [search, setSearch] = useState("");
  const [districtFilter, setDistrictFilter] = useState("All");
  const [blockFilter, setBlockFilter] = useState("All");
  const [schemeFilter, setSchemeFilter] = useState("All");
  const [subSchemeFilter, setSubSchemeFilter] = useState("All");
  const [schemeTypeFilter, setSchemeTypeFilter] = useState("All");

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectedVendors, setSelectedVendors] = useState<string[]>([]);
  const [isVendorDropdownOpen, setIsVendorDropdownOpen] = useState(false);
  const [showDispatched, setShowDispatched] = useState(false);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Stage Flags
  const isStage1 = stage.stageNumber === 1; // 1. ADH Login (Component list to MP Agro)
  const isStage2 = stage.stageNumber === 2; // 2. MP Agro Login (Vendor selection)
  const isStage3 = stage.stageNumber === 3; // 3. Vendor Login (Material Dispatch)
  const isStage4 = stage.stageNumber === 4; // 4. ADH Login (Material Receiving Acceptance)
  const isStage5 = stage.stageNumber === 5; // 5. SDO Login (Material Receiving Acceptance)
  const isStage6 = stage.stageNumber === 6; // 6. Krishak Login (Farmer Share Payment & Receipt Upload)
  const isStage7 = stage.stageNumber === 7; // 7. SDO Login (Material Distribution to Farmers)
  const isStage8 = stage.stageNumber === 8; // 8. Vendor Login (Material Tax Bill Upload)
  const isStage9 = stage.stageNumber === 9; // 9. MP Agro Login (Vendor Payment Settlement)

  // Krishak Stage 6 state
  const [qrFarmer, setQrFarmer] = useState<FarmerApplication | null>(null);
  const [previewReceiptFarmer, setPreviewReceiptFarmer] =
    useState<FarmerApplication | null>(null);
  const [krishakRowState, setKrishakRowState] = useState<
    Record<
      string,
      {
        isPaid: boolean;
        txnId?: string;
        receiptFileName?: string;
        receiptUrl?: string;
      }
    >
  >({});

  // Stage 8 Vendor Bill Modal states
  const [billFarmer, setBillFarmer] = useState<FarmerApplication | null>(null);
  const [billModalMode, setBillModalMode] = useState<"upload" | "view">("upload");

  // Stage 9 Vendor Payment QR Modal state
  const [vendorQrFarmer, setVendorQrFarmer] = useState<FarmerApplication | null>(null);

  // Stages 3 (Vendor), 4 (ADH Inward), and 5 (SDO Inward) show the exact same grouped material consignment details
  const isGroupedConsignmentStage = isStage3 || isStage4 || isStage5;

  // Dispatched / Forwarded items definition per stage
  const dispatchedFarmers = useMemo(() => {
    if (isStage1) {
      return farmers.filter((f) => f.componentForwarded || f.currentStage > 1);
    }
    if (isStage2) {
      return farmers.filter((f) => f.vendorAssigned || f.currentStage > 2);
    }
    if (isStage3) {
      return farmers.filter((f) => f.dispatched || f.currentStage > 3);
    }
    if (isStage4) {
      return farmers.filter(
        (f) => f.adhStatus === "Received" || f.currentStage > 4,
      );
    }
    if (isStage5) {
      return farmers.filter(
        (f) => f.sdoStatus === "Received" || f.currentStage > 5,
      );
    }
    if (isStage6) {
      return farmers.filter(
        (f) =>
          f.farmerShareReceiptUploaded ||
          f.farmerSharePaid ||
          f.currentStage > 6,
      );
    }
    if (isStage7) {
      return farmers.filter(
        (f) =>
          (f.delivered || f.distributionEntryDone || f.currentStage > 7) &&
          (f.farmerSharePaid || f.farmerShareReceiptUploaded),
      );
    }
    if (isStage8) {
      return farmers.filter((f) => f.billUploaded || f.currentStage > 8);
    }
    return [];
  }, [
    farmers,
    isStage1,
    isStage2,
    isStage3,
    isStage4,
    isStage5,
    isStage6,
    isStage7,
    isStage8,
  ]);

  const stageFarmers = useMemo(() => {
    if (isStage7) {
      // In stage 7, SDO will be able to see those farmers who have paid the farmer shares
      return farmers.filter(
        (f) =>
          f.currentStage === 7 &&
          (f.farmerSharePaid || f.farmerShareReceiptUploaded) &&
          !f.delivered,
      );
    }
    if (isStage8) {
      // In Stage 8, show farmers whose items need bill upload as well as bills uploaded awaiting MP Agro settlement
      return farmers.filter(
        (f) => f.currentStage === 8 || (f.currentStage === 9 && !f.vendorPaid)
      );
    }
    return farmers.filter((f) => f.currentStage === stage.stageNumber);
  }, [farmers, stage.stageNumber, isStage7, isStage8]);

  // SDO Stage 7 inventory & available quantity calculations
  const sdoDistributedFarmers = useMemo(() => {
    return farmers.filter(
      (f) =>
        (f.delivered || f.distributionEntryDone || f.currentStage > 7) &&
        (f.farmerSharePaid || f.farmerShareReceiptUploaded),
    );
  }, [farmers]);

  // Initial SDO inward stock received in Stage 5 from consignments (15 sets in block godown)
  const sdoTotalInwardStock = 15;
  const sdoDistributedCount = sdoDistributedFarmers.length;
  const sdoAvailableQuantity = Math.max(
    0,
    sdoTotalInwardStock - sdoDistributedCount,
  );

  // Item-wise stock breakdown for SDO
  const sdoItemStockBreakdown = useMemo(() => {
    const items = [
      {
        nameHi: "मिनी स्प्रिंकलर सेट",
        nameEn: "Mini Sprinkler Sets",
        key: "मिनी स्प्रिंकलर",
        total: 6,
      },
      {
        nameHi: "ड्रिप सिंचाई सेट",
        nameEn: "Drip Irrigation Sets",
        key: "ड्रिप",
        total: 5,
      },
      {
        nameHi: "पोर्टेबल स्प्रिंकलर",
        nameEn: "Portable Sprinkler Sets",
        key: "पोर्टेबल",
        total: 4,
      },
    ];

    return items.map((it) => {
      const dist = sdoDistributedFarmers.filter(
        (f) =>
          (f.subScheme || "").includes(it.key) ||
          (f.scheme || "").includes(it.key),
      ).length;
      const avail = Math.max(0, it.total - dist);
      return {
        ...it,
        dist,
        avail,
      };
    });
  }, [sdoDistributedFarmers]);

  // Unique filter lists
  const districts = useMemo(() => {
    return [
      "All",
      ...Array.from(new Set(farmers.map((f) => f.district)))
        .filter(Boolean)
        .sort(),
    ];
  }, [farmers]);

  const blocks = useMemo(() => {
    return [
      "All",
      ...Array.from(new Set(farmers.map((f) => f.block)))
        .filter(Boolean)
        .sort(),
    ];
  }, [farmers]);

  const schemes = useMemo(() => {
    return [
      "All",
      ...Array.from(new Set(farmers.map((f) => f.scheme)))
        .filter(Boolean)
        .sort(),
    ];
  }, [farmers]);

  const subSchemes = useMemo(() => {
    const base =
      schemeFilter === "All"
        ? farmers
        : farmers.filter((f) => f.scheme === schemeFilter);
    return [
      "All",
      ...Array.from(new Set(base.map((f) => f.subScheme)))
        .filter(Boolean)
        .sort(),
    ];
  }, [farmers, schemeFilter]);

  const schemeTypes = useMemo(() => {
    return [
      "All",
      ...Array.from(new Set(farmers.map((f) => f.schemeType)))
        .filter(Boolean)
        .sort(),
    ];
  }, [farmers]);

  // Active individual list (Stages 1, 2, 6, 7, 8, 9)
  const activeFarmersList =
    (isStage1 || isStage2 || isStage6 || isStage7 || isStage8) && showDispatched
      ? dispatchedFarmers
      : stageFarmers;

  const filteredFarmers = useMemo(() => {
    return activeFarmersList.filter((f) => {
      const matchesDistrict = isStage2
        ? districtFilter === "All" || f.district === districtFilter
        : true;

      const matchesBlock = isStage1
        ? blockFilter === "All" || f.block === blockFilter
        : true;

      const matchesScheme =
        isStage1 || isStage2
          ? schemeFilter === "All" || f.scheme === schemeFilter
          : true;

      const matchesSubScheme =
        isStage1 || isStage2
          ? subSchemeFilter === "All" || f.subScheme === subSchemeFilter
          : true;

      const matchesSchemeType =
        isStage1 || isStage2
          ? schemeTypeFilter === "All" || f.schemeType === schemeTypeFilter
          : true;

      const matchesSearch =
        !search ||
        f.id.toLowerCase().includes(search.toLowerCase()) ||
        f.farmerName.toLowerCase().includes(search.toLowerCase()) ||
        f.farmerNameHi.includes(search) ||
        f.block.toLowerCase().includes(search.toLowerCase()) ||
        f.district.toLowerCase().includes(search.toLowerCase()) ||
        f.scheme.toLowerCase().includes(search.toLowerCase()) ||
        f.subScheme.toLowerCase().includes(search.toLowerCase()) ||
        f.schemeType.toLowerCase().includes(search.toLowerCase());

      return (
        matchesDistrict &&
        matchesBlock &&
        matchesScheme &&
        matchesSubScheme &&
        matchesSchemeType &&
        matchesSearch
      );
    });
  }, [
    activeFarmersList,
    isStage1,
    isStage2,
    districtFilter,
    blockFilter,
    schemeFilter,
    subSchemeFilter,
    schemeTypeFilter,
    search,
  ]);

  // Grouped Consignments List (Stages 3 Vendor, 4 ADH Inward, 5 SDO Inward)
  const consignmentSourceList = showDispatched
    ? dispatchedFarmers
    : stageFarmers;

  const consignmentFilteredFarmers = useMemo(() => {
    return consignmentSourceList.filter((f) => {
      // ADH & SDO block filter
      const matchesBlock =
        isStage4 || isStage5
          ? blockFilter === "All" || f.block === blockFilter
          : true;

      const matchesScheme = schemeFilter === "All" || f.scheme === schemeFilter;
      const matchesSubScheme =
        subSchemeFilter === "All" || f.subScheme === subSchemeFilter;
      const matchesSchemeType =
        schemeTypeFilter === "All" || f.schemeType === schemeTypeFilter;
      const matchesSearch =
        !search ||
        f.id.toLowerCase().includes(search.toLowerCase()) ||
        f.farmerName.toLowerCase().includes(search.toLowerCase()) ||
        f.farmerNameHi.includes(search) ||
        f.block.toLowerCase().includes(search.toLowerCase()) ||
        f.district.toLowerCase().includes(search.toLowerCase()) ||
        f.scheme.toLowerCase().includes(search.toLowerCase()) ||
        f.subScheme.toLowerCase().includes(search.toLowerCase()) ||
        f.schemeType.toLowerCase().includes(search.toLowerCase());

      return (
        matchesBlock &&
        matchesScheme &&
        matchesSubScheme &&
        matchesSchemeType &&
        matchesSearch
      );
    });
  }, [
    consignmentSourceList,
    isStage4,
    isStage5,
    blockFilter,
    schemeFilter,
    subSchemeFilter,
    schemeTypeFilter,
    search,
  ]);

  const vendorGroupRows: VendorGroupRow[] = useMemo(() => {
    const groups: { [key: string]: VendorGroupRow } = {};

    consignmentFilteredFarmers.forEach((f) => {
      const key = `${f.scheme}__${f.subScheme}__${f.district}__${f.block}__${f.schemeType}`;
      if (!groups[key]) {
        groups[key] = {
          groupKey: key,
          farmerIds: [],
          scheme: f.scheme,
          subScheme: f.subScheme,
          district: f.district,
          block: f.block,
          farmerCount: 0,
          itemType: f.schemeType,
          totalAmount: "",
          farmers: [],
          adhStatus: "Pending",
          sdoStatus: "Pending",
        };
      }
      groups[key].farmerIds.push(f.id);
      groups[key].farmerCount += 1;
    });

    return Object.values(groups).map((grp) => {
      const matching = consignmentFilteredFarmers.filter((f) =>
        grp.farmerIds.includes(f.id),
      );
      let totalAmt = "";
      if (matching.length === 1) {
        totalAmt = matching[0].weightOrQuantity;
      } else {
        totalAmt = `${matching.length} Units / ${matching.map((f) => f.weightOrQuantity).join(", ")}`;
      }

      const allAdhReceived =
        matching.length > 0 &&
        matching.every((f) => f.adhStatus === "Received");
      const allSdoReceived =
        matching.length > 0 &&
        matching.every((f) => f.sdoStatus === "Received");

      return {
        ...grp,
        farmers: matching,
        totalAmount: totalAmt,
        adhStatus: allAdhReceived ? "Received" : "Pending",
        sdoStatus: allSdoReceived ? "Received" : "Pending",
      };
    });
  }, [consignmentFilteredFarmers]);

  // Aggregate calculation helper for Material Consignments (Stages 3, 4, 5)
  const calculateVendorTotals = (targetGroups: VendorGroupRow[]) => {
    let totalFarmerCount = 0;
    let totalWeightKg = 0;
    let totalPieces = 0;

    targetGroups.forEach((grp) => {
      totalFarmerCount += grp.farmerCount;

      (grp.farmers || []).forEach((f) => {
        // Parse weight in kg
        const wMatch = f.weightOrQuantity.match(
          /(\d+(?:\.\d+)?)\s*(?:किग्रा|kg|Kg|किलो)/i,
        );
        if (wMatch) totalWeightKg += parseFloat(wMatch[1]);

        // Parse pieces / units / items
        const pMatch = f.weightOrQuantity.match(
          /(\d+)\s*(?:नग|units?|sets?|items?|नोजल|स्प्रेयर|स्प्रिंकलर)/i,
        );
        if (pMatch) totalPieces += parseInt(pMatch[1], 10);
      });
    });

    return {
      groupCount: targetGroups.length,
      farmerCount: totalFarmerCount,
      weightKg: totalWeightKg,
      pieces: totalPieces,
    };
  };

  // Consignment selection totals (Stages 3, 4, 5)
  const selectedVendorGroups = useMemo(() => {
    return vendorGroupRows.filter(
      (grp) =>
        grp.farmerIds.length > 0 &&
        grp.farmerIds.every((id) => selectedIds.includes(id)),
    );
  }, [vendorGroupRows, selectedIds]);

  const allVendorTotals = useMemo(() => {
    return calculateVendorTotals(vendorGroupRows);
  }, [vendorGroupRows]);

  const selectedVendorTotals = useMemo(() => {
    return calculateVendorTotals(selectedVendorGroups);
  }, [selectedVendorGroups]);

  const hasVendorSelection = selectedVendorGroups.length > 0;
  const activeVendorTotals = hasVendorSelection
    ? selectedVendorTotals
    : allVendorTotals;

  // Stage 1 & 2 Totals
  const stage1And2Totals = useMemo(() => {
    const target =
      selectedIds.length > 0
        ? filteredFarmers.filter((f) => selectedIds.includes(f.id))
        : filteredFarmers;

    let totalHa = 0;
    let totalFarmerShare = 0;
    let totalSubsidy = 0;
    let totalWeightKg = 0;

    target.forEach((f) => {
      const aMatch = f.hectareArea.match(/(\d+(?:\.\d+)?)/);
      if (aMatch) totalHa += parseFloat(aMatch[1]);

      const fsNum = parseFloat(f.farmerShare.replace(/[₹,\s]/g, ""));
      if (!isNaN(fsNum)) totalFarmerShare += fsNum;

      const sNum = parseFloat(f.subsidyAmount.replace(/[₹,\s]/g, ""));
      if (!isNaN(sNum)) totalSubsidy += sNum;

      const wMatch = f.weightOrQuantity.match(
        /(\d+(?:\.\d+)?)\s*(?:किग्रा|kg|Kg|किलो)/i,
      );
      if (wMatch) totalWeightKg += parseFloat(wMatch[1]);
    });

    return {
      count: target.length,
      totalHa,
      totalFarmerShare,
      totalSubsidy,
      totalWeightKg,
      hasSelection: selectedIds.length > 0,
    };
  }, [filteredFarmers, selectedIds]);

  // Selection handlers
  const isGroupSelected = (grp: VendorGroupRow) =>
    grp.farmerIds.length > 0 &&
    grp.farmerIds.every((id) => selectedIds.includes(id));

  const toggleSelectGroup = (grp: VendorGroupRow) => {
    const allIn = isGroupSelected(grp);
    if (allIn) {
      setSelectedIds((prev) =>
        prev.filter((id) => !grp.farmerIds.includes(id)),
      );
    } else {
      setSelectedIds((prev) =>
        Array.from(new Set([...prev, ...grp.farmerIds])),
      );
    }
  };

  const isAllVendorSelected =
    vendorGroupRows.length > 0 &&
    vendorGroupRows.every((grp) => isGroupSelected(grp));

  const toggleSelectAllVendor = () => {
    if (isAllVendorSelected) {
      setSelectedIds([]);
    } else {
      const allIds = vendorGroupRows.flatMap((g) => g.farmerIds);
      setSelectedIds(allIds);
    }
  };

  const isAllSelected =
    filteredFarmers.length > 0 &&
    filteredFarmers.every((f) => selectedIds.includes(f.id));

  const toggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredFarmers.map((f) => f.id));
    }
  };

  const toggleSelectRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleVendorSelection = (vendor: string) => {
    setSelectedVendors((prev) =>
      prev.includes(vendor)
        ? prev.filter((v) => v !== vendor)
        : [...prev, vendor],
    );
  };

  // Toggle receiving status for a consignment group
  const handleToggleGroupReceiving = (
    grp: VendorGroupRow,
    field: "adhStatus" | "sdoStatus",
  ) => {
    const currentStatus = field === "adhStatus" ? grp.adhStatus : grp.sdoStatus;
    const newStatus: ReceivingStatus =
      currentStatus === "Received" ? "Pending" : "Received";
    if (onBatchToggleReceivingStatus) {
      onBatchToggleReceivingStatus(grp.farmerIds, field, newStatus);
    } else if (onToggleReceivingStatus) {
      grp.farmerIds.forEach((id) => onToggleReceivingStatus(id, field));
    }
  };

  // Batch action to advance selected farmers
  const handleBatchAction = () => {
    if (selectedIds.length === 0) return;
    if (stage.stageNumber === 2 && selectedVendors.length === 0) return;
    const today = new Date().toISOString().split("T")[0];
    let extraData: Partial<FarmerApplication> = {};

    if (stage.stageNumber === 1) {
      // ADH forward to MP Agro
      extraData = {
        componentForwarded: true,
        componentForwardedDate: today,
      };
    } else if (stage.stageNumber === 2) {
      // MP Agro allocate vendor
      const vendorString = selectedVendors.join(", ");
      extraData = {
        vendorAssigned: true,
        vendorName: vendorString,
        assignedVendors: selectedVendors,
        workOrderDate: today,
        packed: true,
      };
    } else if (stage.stageNumber === 3) {
      // Vendor dispatch
      extraData = {
        packed: true,
        dispatched: true,
        dispatchDate: today,
        dispatchVehicleNo: "MP-04-HE-8921",
        eBillGenerated: true,
      };
    } else if (stage.stageNumber === 4) {
      // ADH Receive
      extraData = {
        adhStatus: "Received",
        adhReceivedDate: today,
      };
    } else if (stage.stageNumber === 5) {
      // SDO Receive
      extraData = {
        sdoStatus: "Received",
        sdoReceivedDate: today,
      };
    } else if (stage.stageNumber === 6) {
      // Krishak Payment
      extraData = {
        farmerSharePaid: true,
        farmerSharePaymentDate: today,
        farmerShareTxnId: `PFMS-${Math.floor(100000 + Math.random() * 900000)}`,
        farmerShareReceiptUploaded: true,
      };
    } else if (stage.stageNumber === 7) {
      // SDO Distribution
      extraData = {
        delivered: true,
        deliveredDate: today,
        distributionEntryDone: true,
        otpVerified: true,
        distributionOfficer: "प्रमोद व्यास (SDHO)",
      };
    } else if (stage.stageNumber === 8) {
      if (selectedIds.length === 1) {
        const found = filteredFarmers.find((f) => f.id === selectedIds[0]);
        if (found) {
          setBillFarmer(found);
          setBillModalMode("upload");
          return;
        }
      }
      // Vendor Bill Batch
      extraData = {
        billUploaded: true,
        billDate: today,
        billFileName: `Tax_Invoice_Batch_${today}.pdf`,
      };
    } else if (stage.stageNumber === 9) {
      // MP Agro Payment
      extraData = {
        billVerified: true,
        billVerificationDate: today,
        vendorPaid: true,
        vendorPaymentDate: today,
        vendorPaymentProofUploaded: true,
        processCompleted: true,
      };
    }

    onAdvanceMultipleFarmers(selectedIds, extraData);
    setSuccessToast(
      isStage7
        ? language === "hi"
          ? `चयनित ${selectedIds.length} कृषकों को सामग्री वितरित एवं डिस्पैच में सुरक्षित!`
          : `${selectedIds.length} farmers distributed and stored in dispatch!`
        : isStage8
          ? language === "hi"
            ? `चयनित ${selectedIds.length} का सामग्री टैक्स बिल अपलोड एवं MP एग्रो को प्रेषित!`
            : `Tax invoices uploaded for ${selectedIds.length} records and forwarded to MP Agro!`
          : language === "hi"
            ? `चयनित ${selectedIds.length} रिकॉर्ड सफलतापूर्वक अगले चरण में अग्रेषित!`
            : `${selectedIds.length} records forwarded successfully!`
    );
    setSelectedIds([]);
    setTimeout(() => setSuccessToast(null), 3500);
  };

  const handleVendorBillSubmit = (
    farmerId: string,
    billData: {
      billNo: string;
      billDate: string;
      billAmount: string;
      billFileName?: string;
      billFileUrl?: string;
    },
  ) => {
    const today = new Date().toISOString().split("T")[0];
    const extraData: Partial<FarmerApplication> = {
      billUploaded: true,
      billNo: billData.billNo,
      billDate: billData.billDate || today,
      billAmount: billData.billAmount,
      billFileName: billData.billFileName,
      billFileUrl: billData.billFileUrl,
    };

    onAdvanceFarmer(farmerId, extraData);
    setSuccessToast(
      language === "hi"
        ? `सामग्री टैक्स बिल (${billData.billNo}) सफलतापूर्वक अपलोड हुआ एवं भुगतान स्वीकृति हेतु MP एग्रो को प्रेषित!`
        : `Tax invoice (${billData.billNo}) uploaded & forwarded to MP Agro for disbursement!`,
    );
    setTimeout(() => setSuccessToast(null), 3500);
  };

  const handleDirectBillUpload = (
    farmer: FarmerApplication,
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const today = new Date().toISOString().split("T")[0];
    const reader = new FileReader();
    reader.onload = (loadEvent) => {
      const result = loadEvent.target?.result as string;
      const billNo =
        farmer.billNo || `INV-${farmer.id.replace("MP-2026-FST-", "")}-2026`;
      const billAmount =
        farmer.subsidyAmount || farmer.moneyNeeded || "₹ 49,200";

      onAdvanceFarmer(farmer.id, {
        billUploaded: true,
        billNo,
        billDate: today,
        billAmount,
        billFileName: file.name,
        billFileUrl: result,
      });

      setSuccessToast(
        language === "hi"
          ? `बिल "${file.name}" सफलतापूर्वक अपलोड किया गया!`
          : `Bill "${file.name}" uploaded successfully!`,
      );
      setTimeout(() => setSuccessToast(null), 3500);
    };
    reader.readAsDataURL(file);
  };

  const handlePaymentSuccess = (farmerId: string, txnId: string) => {
    setKrishakRowState((prev) => ({
      ...prev,
      [farmerId]: {
        ...(prev[farmerId] || {}),
        isPaid: true,
        txnId,
      },
    }));
    setSuccessToast(
      language === "hi"
        ? `₹ अंश राशि भुगतान दर्ज हुआ (Txn: ${txnId})। कृपया रसीद अपलोड करें।`
        : `Share payment recorded (Txn: ${txnId}). Please upload receipt.`,
    );
    setTimeout(() => setSuccessToast(null), 3500);
  };

  const handleVendorPaymentSuccess = (farmerId: string, txnId: string) => {
    const today = new Date().toISOString().split("T")[0];
    onAdvanceFarmer(farmerId, {
      billVerified: true,
      billVerificationDate: today,
      vendorPaid: true,
      vendorPaymentDate: today,
      vendorPaymentTxnId: txnId,
      vendorPaymentProofUploaded: true,
      vendorPaymentProofReceiptNo: `PAY-PROOF-${farmerId}`,
      vendorPaymentProofFileName: `Payment_Receipt_${txnId}.pdf`,
      processCompleted: true,
    });
    setSuccessToast(
      language === "hi"
        ? `वेंडर को भुगतान सफलतापूर्वक संपन्न हुआ (UTR: ${txnId})!`
        : `Payment to vendor completed successfully (UTR: ${txnId})!`,
    );
    setTimeout(() => setSuccessToast(null), 3500);
  };

  const handleDirectPaymentProofUpload = (
    farmer: FarmerApplication,
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const today = new Date().toISOString().split("T")[0];
    const reader = new FileReader();
    reader.onload = (loadEvent) => {
      const result = loadEvent.target?.result as string;
      const txnId =
        farmer.vendorPaymentTxnId ||
        `UTR-MPAGRO-${new Date().getFullYear()}-${Math.floor(10000000 + Math.random() * 90000000)}`;
      const receiptNo =
        farmer.vendorPaymentProofReceiptNo || `PAY-PROOF-${farmer.id}`;

      onAdvanceFarmer(farmer.id, {
        billVerified: true,
        billVerificationDate: today,
        vendorPaid: true,
        vendorPaymentDate: today,
        vendorPaymentTxnId: txnId,
        vendorPaymentProofUploaded: true,
        vendorPaymentProofReceiptNo: receiptNo,
        vendorPaymentProofFileName: file.name,
        vendorPaymentProofFileUrl: result,
        processCompleted: true,
      });

      setSuccessToast(
        language === "hi"
          ? `वेंडर भुगतान प्रमाण बिल "${file.name}" सफलतापूर्वक अपलोड हुआ!`
          : `Vendor payment proof bill "${file.name}" uploaded successfully!`,
      );
      setTimeout(() => setSuccessToast(null), 3500);
    };
    reader.readAsDataURL(file);
  };

  const handleFileUpload = (
    farmerId: string,
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (loadEvent) => {
      const result = loadEvent.target?.result as string;
      setKrishakRowState((prev) => ({
        ...prev,
        [farmerId]: {
          ...(prev[farmerId] || {}),
          receiptFileName: file.name,
          receiptUrl: result,
        },
      }));
      setSuccessToast(
        language === "hi"
          ? `रसीद "${file.name}" सफलतापूर्वक संलग्न की गई!`
          : `Receipt "${file.name}" attached successfully!`,
      );
      setTimeout(() => setSuccessToast(null), 3500);
    };
    reader.readAsDataURL(file);
  };

  const handleUseSampleReceipt = (farmer: FarmerApplication) => {
    const defaultTxn =
      krishakRowState[farmer.id]?.txnId ||
      farmer.farmerShareTxnId ||
      `UPI-2026-${Math.floor(10000000 + Math.random() * 90000000)}`;

    setKrishakRowState((prev) => ({
      ...prev,
      [farmer.id]: {
        ...(prev[farmer.id] || {}),
        isPaid: true,
        txnId: defaultTxn,
        receiptFileName: `SBI_eChallan_${farmer.id.replace("MP-2026-FST-", "")}.pdf`,
        receiptUrl: "",
      },
    }));
    setSuccessToast(
      language === "hi"
        ? `आधिकारिक ई-चालान रसीद नमूना संलग्न!`
        : `Sample official e-Challan receipt attached!`,
    );
    setTimeout(() => setSuccessToast(null), 3000);
  };

  const handleKrishakSave = (farmer: FarmerApplication) => {
    const today = new Date().toISOString().split("T")[0];
    const rState = krishakRowState[farmer.id] || {};

    const txnId =
      rState.txnId ||
      farmer.farmerShareTxnId ||
      `UPI-2026-${Math.floor(10000000 + Math.random() * 90000000)}`;
    const receiptNo =
      farmer.farmerShareReceiptNo ||
      `REC-FS-${farmer.id.replace("MP-2026-FST-", "")}-${Math.floor(1000 + Math.random() * 9000)}`;
    const receiptFileName =
      rState.receiptFileName ||
      farmer.farmerShareReceiptFileName ||
      `eReceipt_${farmer.id.replace("MP-2026-FST-", "")}.pdf`;
    const receiptUrl = rState.receiptUrl || farmer.farmerShareReceiptUrl || "";

    const extraData: Partial<FarmerApplication> = {
      farmerSharePaid: true,
      farmerSharePaymentDate: today,
      farmerShareTxnId: txnId,
      farmerShareReceiptUploaded: true,
      farmerShareReceiptNo: receiptNo,
      farmerShareReceiptUrl: receiptUrl,
      farmerShareReceiptFileName: receiptFileName,
    };

    onAdvanceFarmer(farmer.id, extraData);
    setSuccessToast(
      language === "hi"
        ? `कृषक अंश राशि एवं रसीद सफलतापूर्वक सुरक्षित!`
        : `Farmer share payment and receipt saved successfully!`,
    );
    setTimeout(() => setSuccessToast(null), 3500);
  };

  const handleViewReceipt = (farmer: FarmerApplication) => {
    const rState = krishakRowState[farmer.id];
    const updatedFarmer: FarmerApplication = {
      ...farmer,
      farmerSharePaid: true,
      farmerShareReceiptUploaded: true,
      farmerShareReceiptFileName:
        rState?.receiptFileName ||
        farmer.farmerShareReceiptFileName ||
        `eReceipt_${farmer.id}.pdf`,
      farmerShareReceiptUrl: rState?.receiptUrl || farmer.farmerShareReceiptUrl,
      farmerShareTxnId: rState?.txnId || farmer.farmerShareTxnId,
    };

    if (onViewFarmerReceipt) {
      onViewFarmerReceipt(updatedFarmer);
    } else {
      setPreviewReceiptFarmer(updatedFarmer);
    }
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Toast Notification */}
      {successToast && (
        <div className="fixed top-20 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-2xl bg-emerald-600 text-white text-xs font-bold shadow-xl animate-in fade-in slide-in-from-top-4">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Floating Bottom-Right Corner Action Button with Summary */}
      {selectedIds.length > 0 && !showDispatched && !isStage8 && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col sm:flex-row items-end sm:items-center gap-2.5">
          {/* Grouped Consignment (Stages 3, 4, 5) Calculation Pill */}
          {isGroupedConsignmentStage && activeVendorTotals.farmerCount > 0 && (
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-slate-900/95 backdrop-blur-md text-white text-xs font-black shadow-2xl border border-slate-700 animate-in fade-in slide-in-from-bottom-2">
              <span className="text-amber-400 font-bold">
                {language === "hi" ? "कुल योग:" : "Total:"}
              </span>
              {activeVendorTotals.weightKg > 0 && (
                <span className="px-2 py-0.5 rounded-lg bg-emerald-500/30 text-emerald-300">
                  {activeVendorTotals.weightKg}{" "}
                  {language === "hi" ? "किग्रा" : "kg"}
                </span>
              )}
              {activeVendorTotals.pieces > 0 && (
                <span className="px-2 py-0.5 rounded-lg bg-blue-500/30 text-blue-300">
                  {activeVendorTotals.pieces}{" "}
                  {language === "hi" ? "नग" : "items"}
                </span>
              )}
              {activeVendorTotals.weightKg === 0 &&
                activeVendorTotals.pieces === 0 && (
                  <span className="px-2 py-0.5 rounded-lg bg-blue-500/30 text-blue-300">
                    {activeVendorTotals.farmerCount}{" "}
                    {language === "hi" ? "नग" : "items"}
                  </span>
                )}
            </div>
          )}

          {/* Stage 2 (MP Agro): Vendor selection dropdown placed BEFORE Forward Button */}
          {isStage2 && (
            <div className="relative inline-block text-left">
              <button
                type="button"
                onClick={() => setIsVendorDropdownOpen((prev) => !prev)}
                className={`inline-flex items-center gap-2 px-4 py-3 rounded-2xl text-xs font-black shadow-2xl transition cursor-pointer border-2 backdrop-blur-md ${
                  selectedVendors.length === 0
                    ? "bg-amber-500 text-white border-amber-300 hover:bg-amber-600 animate-pulse"
                    : "bg-slate-900/95 text-white border-slate-700 hover:bg-slate-800"
                }`}
              >
                <Building2
                  className={`w-4 h-4 ${selectedVendors.length === 0 ? "text-white" : "text-amber-400"}`}
                />
                <span className="max-w-[190px] truncate">
                  {selectedVendors.length === 0
                    ? language === "hi"
                      ? "वेंडर चुनें *"
                      : "Select Vendor *"
                    : selectedVendors.length === 1
                      ? selectedVendors[0]
                      : language === "hi"
                        ? `चयनित वेंडर (${selectedVendors.length})`
                        : `Vendors (${selectedVendors.length})`}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-300" />
              </button>

              {isVendorDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsVendorDropdownOpen(false)}
                  />
                  <div className="absolute bottom-full mb-3 right-0 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 p-3.5 z-50 space-y-2 text-slate-800 animate-in fade-in slide-in-from-bottom-2">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <span className="text-xs font-black text-slate-800">
                        {language === "hi"
                          ? "अधिकृत वेंडर चयन"
                          : "Select Empanelled Vendors"}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          if (
                            selectedVendors.length === EMPANELLED_VENDORS.length
                          ) {
                            setSelectedVendors([]);
                          } else {
                            setSelectedVendors([...EMPANELLED_VENDORS]);
                          }
                        }}
                        className="text-[10px] font-bold text-[#0a4b8f] hover:underline cursor-pointer"
                      >
                        {selectedVendors.length === EMPANELLED_VENDORS.length
                          ? language === "hi"
                            ? "सभी हटाएं"
                            : "Clear All"
                          : language === "hi"
                            ? "सभी चुनें"
                            : "Select All"}
                      </button>
                    </div>

                    <div className="max-h-48 overflow-y-auto space-y-1 py-1">
                      {EMPANELLED_VENDORS.map((v) => {
                        const isChecked = selectedVendors.includes(v);
                        return (
                          <label
                            key={v}
                            className="flex items-start gap-2 p-1.5 rounded-lg hover:bg-slate-50 cursor-pointer text-xs"
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleVendorSelection(v)}
                              className="mt-0.5 w-4 h-4 rounded text-[#0a4b8f] cursor-pointer"
                            />
                            <span
                              className={`leading-tight ${
                                isChecked
                                  ? "text-slate-900 font-bold"
                                  : "text-slate-600"
                              }`}
                            >
                              {v}
                            </span>
                          </label>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsVendorDropdownOpen(false)}
                      className="w-full flex items-center justify-center gap-1.5 py-2 px-3 bg-[#0a4b8f] hover:bg-blue-800 text-white rounded-xl text-xs font-bold transition cursor-pointer"
                    >
                      <Check className="w-4 h-4" />
                      <span>
                        {language === "hi"
                          ? "चयन पुष्टि करें"
                          : "Confirm Selection"}
                      </span>
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={handleBatchAction}
            disabled={isStage2 && selectedVendors.length === 0}
            title={
              isStage2 && selectedVendors.length === 0
                ? language === "hi"
                  ? "कृपया पहले वेंडर का चयन करें"
                  : "Please select vendor first"
                : ""
            }
            className={`flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-black text-sm shadow-2xl transition border-2 ${
              isStage2 && selectedVendors.length === 0
                ? "bg-slate-400 text-white border-slate-300 cursor-not-allowed opacity-75"
                : isStage7
                  ? "bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white border-emerald-400 shadow-emerald-700/20 cursor-pointer"
                  : "bg-[#0a4b8f] hover:bg-blue-800 active:scale-95 text-white border-white/30 cursor-pointer"
            }`}
          >
            {isStage7 ? (
              <CheckCircle2 className="w-5 h-5" />
            ) : (
              <ArrowRight className="w-5 h-5" />
            )}
            <span>
              {isStage7
                ? "Distributed"
                : isStage8
                  ? language === "hi"
                    ? `चयनित ${selectedIds.length} का बिल अपलोड करें`
                    : `Upload Bills for (${selectedIds.length})`
                  : stage.stageNumber === 4
                    ? language === "hi"
                      ? `चयनित ${selectedIds.length} ADH प्राप्ति स्वीकारें`
                      : `Accept ADH Inward (${selectedIds.length})`
                    : stage.stageNumber === 5
                      ? language === "hi"
                        ? `चयनित ${selectedIds.length} SDO प्राप्ति स्वीकारें`
                        : `Accept SDO Inward (${selectedIds.length})`
                      : isStage9
                        ? language === "hi"
                          ? `चयनित ${selectedIds.length} वेंडर को भुगतान करें`
                          : `Pay to Vendor (${selectedIds.length})`
                      : language === "hi"
                        ? `चयनित ${selectedIds.length} रिकॉर्ड अग्रेषित करें`
                        : `Forward Selected (${selectedIds.length})`}
            </span>
          </button>
        </div>
      )}

      {/* Stage Header Banner */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-[#0a4b8f] text-white flex items-center justify-center font-black text-sm shadow-xs shrink-0">
              {stage.stageNumber}
            </span>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-slate-900 m-0">
                {language === "hi" ? stage.titleHi : stage.titleEn}
              </h2>
            </div>
          </div>

          {/* Right Side: Current Login Badge + Records Badge */}
          <div className="flex items-center gap-2.5 shrink-0 self-end md:self-auto">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-slate-900 text-white shadow-xs border border-slate-800">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-black tracking-wide">
                {language === "hi" ? stage.loginNameHi : stage.loginNameEn}
              </span>
            </div>

            <span
              className={`px-3 py-1.5 rounded-2xl text-xs font-black border ${stage.badgeColor}`}
            >
              {showDispatched ? dispatchedFarmers.length : stageFarmers.length}{" "}
              {showDispatched
                ? isStage7
                  ? language === "hi"
                    ? "डिस्पैच रिकॉर्ड"
                    : "Dispatch Records"
                  : language === "hi"
                  ? "प्रेषित रिकॉर्ड"
                  : "Dispatched Records"
                : language === "hi"
                  ? "सक्रिय रिकॉर्ड"
                  : "Active Records"}
            </span>
          </div>
        </div>
      </div>

      {/* SDO Available Stock & Inventory Header (Stage 7) */}
      {isStage7 && (
        <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white rounded-3xl p-5 shadow-sm space-y-4 border border-emerald-800/60 animate-in fade-in duration-150">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-emerald-800/80">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center justify-center font-black">
                <Package className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-base font-black text-white">
                  {language === "hi"
                    ? "SDO भौतिक स्टॉक एवं उपलब्ध सामग्री स्थिति"
                    : "SDO Material Stock & Available Inventory"}
                </h3>
                <p className="text-xs text-emerald-200">
                  {language === "hi"
                    ? "गोदाम में उपलब्ध सामग्री (जैसे ही कृषक को सामग्री वितरित होगी, उपलब्ध मात्रा स्वतः घट जाएगी)"
                    : "Available quantity with SDO (decreases automatically as items are distributed to farmers)"}
                </p>
              </div>
            </div>

            {/* Highlight Pill: Available Quantity with SDO */}
            <div className="flex items-center gap-2 bg-emerald-500/20 border border-emerald-400/40 px-3.5 py-1.5 rounded-2xl self-start sm:self-auto">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-bold text-emerald-100">
                {language === "hi" ? "लाइव स्टॉक ट्रैकर" : "Live Inventory Tracker"}
              </span>
            </div>
          </div>

          {/* KPI Cards: Inward Stock, Distributed, and AVAILABLE QUANTITY */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Card 1: Total Inward Stock Received by SDO */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 border border-white/10 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-200 block">
                {language === "hi"
                  ? "SDO कुल प्राप्त स्टॉक"
                  : "Total Inward Stock Received"}
              </span>
              <div className="text-2xl font-black text-white">
                {sdoTotalInwardStock}{" "}
                <span className="text-xs font-bold text-emerald-200">
                  {language === "hi" ? "नग / सेट" : "Sets"}
                </span>
              </div>
              <div className="text-[11px] text-emerald-300 font-medium">
                {language === "hi"
                  ? "चरण 5 में भौतिक रूप से स्वीकृत"
                  : "Accepted inward at Stage 5"}
              </div>
            </div>

            {/* Card 2: Distributed Quantity */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 border border-white/10 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-200 block">
                {language === "hi"
                  ? "कृषकों को वितरित सामग्री"
                  : "Distributed to Farmers"}
              </span>
              <div className="text-2xl font-black text-blue-300">
                {sdoDistributedCount}{" "}
                <span className="text-xs font-bold text-blue-200">
                  {language === "hi" ? "नग / सेट" : "Sets"}
                </span>
              </div>
              <div className="text-[11px] text-blue-200 font-medium">
                {language === "hi"
                  ? "पावती एवं वितरण प्रविष्टि संपन्न"
                  : "Dispatched with proof"}
              </div>
            </div>

            {/* Card 3: AVAILABLE QUANTITY WITH SDO (Decreases as distributed!) */}
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-3.5 border border-emerald-400/50 shadow-lg space-y-1 text-white">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-100 block">
                  {language === "hi"
                    ? "SDO के पास उपलब्ध सामग्री"
                    : "Available Quantity with SDO"}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-white/20 text-white">
                  {Math.round(
                    (sdoAvailableQuantity / sdoTotalInwardStock) * 100,
                  )}
                  % {language === "hi" ? "शेष" : "left"}
                </span>
              </div>
              <div className="text-3xl font-black text-white">
                {sdoAvailableQuantity}{" "}
                <span className="text-sm font-bold text-emerald-100">
                  {language === "hi" ? "नग उपलब्ध" : "Sets Available"}
                </span>
              </div>
              <div className="text-[11px] text-emerald-100 font-semibold">
                {language === "hi"
                  ? "* कृषक को वितरण करने पर यह मात्रा स्वतः कम हो जाती है।"
                  : "* Decreases whenever items are distributed to farmers."}
              </div>
            </div>
          </div>

          {/* Quick Item-wise breakdown badges */}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
            <span className="text-[11px] font-bold text-emerald-200">
              {language === "hi" ? "घटकवार उपलब्ध स्टॉक:" : "Item-wise Available:"}
            </span>
            {sdoItemStockBreakdown.map((b) => (
              <span
                key={b.key}
                className="px-2.5 py-1 rounded-xl bg-white/10 border border-white/10 text-white text-[11px] font-semibold flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>{language === "hi" ? b.nameHi : b.nameEn}:</span>
                <strong className="text-emerald-300 font-black">
                  {b.avail} {language === "hi" ? "उपलब्ध" : "avail"}
                </strong>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Records Table Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 space-y-4">
        {/* Controls Bar: Filters & Dispatch Button */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            {/* Dispatch Button in Stages 1, 2, 3, 4, 5, 6, 7, 8 */}
            {(isStage1 ||
              isStage2 ||
              isGroupedConsignmentStage ||
              isStage6 ||
              isStage7 ||
              isStage8) && (
              <button
                type="button"
                onClick={() => {
                  setShowDispatched((prev) => !prev);
                  setSelectedIds([]);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer border ${
                  showDispatched
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
              >
                <Send className="w-3.5 h-3.5" />
                <span>
                  {showDispatched
                    ? isStage7
                      ? language === "hi"
                        ? "लंबित वितरण रिकॉर्ड देखें"
                        : "View Pending Records"
                      : isStage8
                        ? language === "hi"
                          ? "लंबित बिल रिकॉर्ड देखें"
                          : "View Pending Bills"
                        : language === "hi"
                          ? "सक्रिय रिकॉर्ड देखें"
                          : "View Pending Records"
                    : isStage7
                      ? language === "hi"
                        ? `डिस्पैच रिकॉर्ड (${dispatchedFarmers.length})`
                        : `Dispatch (${dispatchedFarmers.length})`
                      : isStage8
                        ? language === "hi"
                          ? `अपलोड किए गए बिल (${dispatchedFarmers.length})`
                          : `Uploaded Bills (${dispatchedFarmers.length})`
                      : isStage6
                        ? language === "hi"
                          ? `भुगतान एवं रसीद अग्रेषित (${dispatchedFarmers.length})`
                          : `Paid & Forwarded (${dispatchedFarmers.length})`
                        : language === "hi"
                          ? `प्रेषित रिकॉर्ड (${dispatchedFarmers.length})`
                          : `Dispatched (${dispatchedFarmers.length})`}
                </span>
              </button>
            )}

            {/* ADH & SDO: Block Option */}
            {(isStage1 || isStage4 || isStage5) && (
              <select
                value={blockFilter}
                onChange={(e) => setBlockFilter(e.target.value)}
                className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 outline-none cursor-pointer"
              >
                {blocks.map((b) => (
                  <option key={b} value={b}>
                    {b === "All"
                      ? language === "hi"
                        ? "सभी विकासखंड"
                        : "All Blocks"
                      : b}
                  </option>
                ))}
              </select>
            )}

            {/* MP Agro: District Option */}
            {isStage2 && (
              <select
                value={districtFilter}
                onChange={(e) => setDistrictFilter(e.target.value)}
                className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 outline-none cursor-pointer"
              >
                {districts.map((d) => (
                  <option key={d} value={d}>
                    {d === "All"
                      ? language === "hi"
                        ? "सभी जिले"
                        : "All Districts"
                      : d}
                  </option>
                ))}
              </select>
            )}

            {/* Scheme Filter */}
            {(isStage1 || isStage2 || isGroupedConsignmentStage) && (
              <select
                value={schemeFilter}
                onChange={(e) => {
                  setSchemeFilter(e.target.value);
                  setSubSchemeFilter("All");
                }}
                className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 outline-none cursor-pointer max-w-[170px] truncate"
              >
                {schemes.map((s) => (
                  <option key={s} value={s}>
                    {s === "All"
                      ? language === "hi"
                        ? "सभी योजनाएं"
                        : "All Schemes"
                      : s}
                  </option>
                ))}
              </select>
            )}

            {/* Sub-Scheme Filter */}
            {(isStage1 || isStage2 || isGroupedConsignmentStage) && (
              <select
                value={subSchemeFilter}
                onChange={(e) => setSubSchemeFilter(e.target.value)}
                className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 outline-none cursor-pointer max-w-[170px] truncate"
              >
                {subSchemes.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub === "All"
                      ? language === "hi"
                        ? "सभी उप-योजनाएं"
                        : "All Sub-Schemes"
                      : sub}
                  </option>
                ))}
              </select>
            )}

            {/* Scheme-Type / Item-Type Filter */}
            {(isStage1 || isStage2 || isGroupedConsignmentStage) && (
              <select
                value={schemeTypeFilter}
                onChange={(e) => setSchemeTypeFilter(e.target.value)}
                className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 outline-none cursor-pointer max-w-[170px] truncate"
              >
                {schemeTypes.map((st) => (
                  <option key={st} value={st}>
                    {st === "All"
                      ? language === "hi"
                        ? "सभी सामग्री प्रकार"
                        : "All Item Types"
                      : st}
                  </option>
                ))}
              </select>
            )}

            {/* Batch Mark as Received button for Stages 4 & 5 */}
            {(isStage4 || isStage5) &&
              selectedIds.length > 0 &&
              onBatchToggleReceivingStatus && (
                <button
                  type="button"
                  onClick={() =>
                    onBatchToggleReceivingStatus(
                      selectedIds,
                      isStage4 ? "adhStatus" : "sdoStatus",
                      "Received",
                    )
                  }
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-100 text-emerald-800 hover:bg-emerald-200 transition cursor-pointer"
                >
                  {language === "hi" ? "प्राप्त दर्ज करें" : "Mark as Received"}
                </button>
              )}
          </div>

          {/* Search bar */}
          <div className="relative shrink-0">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder={language === "hi" ? "खोजें..." : "Search..."}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#0a4b8f] w-full sm:w-56"
            />
          </div>
        </div>

        {/* ========================================================
            CASE A: FIRST TWO LOGINS -> STAGE 1 (ADH) & STAGE 2 (MP AGRO)
            Columns strictly:
            radio button for check | S.NO | Farmer Name | Block | Scheme | sub-scheme | item-type | Hectare | Weight | Farmer Share | subsidy | Subsidy amount
            ======================================================== */}
        {(isStage1 || isStage2) && (
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-100 text-slate-700 font-black uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3 w-8">
                    {!showDispatched && (
                      <input
                        type="checkbox"
                        checked={isAllSelected}
                        onChange={toggleSelectAll}
                        className="w-4 h-4 rounded text-[#0a4b8f] cursor-pointer"
                      />
                    )}
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    {language === "hi" ? "क्र." : "S.No."}
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    {language === "hi" ? "कृषक का नाम" : "Farmer Name"}
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    {language === "hi" ? "विकासखंड" : "Block"}
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    {language === "hi" ? "योजना" : "Scheme"}
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    {language === "hi" ? "उप-योजना" : "Sub-Scheme"}
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    {language === "hi" ? "सामग्री का प्रकार" : "Item Type"}
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    {language === "hi" ? "रकबा (हेक्टेयर)" : "Hectare"}
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    {language === "hi" ? "मांग वजन/मात्रा" : "Weight"}
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    {language === "hi" ? "कृषक अंश" : "Farmer Share"}
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    {language === "hi" ? "अनुदान %" : "Subsidy"}
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    {language === "hi" ? "अनुदान राशि" : "Subsidy Amount"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-medium text-slate-800">
                {filteredFarmers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={12}
                      className="py-8 text-center text-slate-400 font-bold"
                    >
                      {showDispatched
                        ? language === "hi"
                          ? "कोई प्रेषित रिकॉर्ड नहीं मिला।"
                          : "No dispatched records found."
                        : language === "hi"
                          ? "इस चरण में वर्तमान में कोई सक्रिय रिकॉर्ड नहीं है।"
                          : "No active records in this stage currently."}
                    </td>
                  </tr>
                ) : (
                  filteredFarmers.map((f, idx) => {
                    const isChecked = selectedIds.includes(f.id);

                    return (
                      <tr
                        key={f.id}
                        className={`hover:bg-slate-50 transition ${isChecked ? "bg-sky-50/40" : ""}`}
                      >
                        <td className="py-2.5 px-3">
                          {!showDispatched ? (
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleSelectRow(f.id)}
                              className="w-4 h-4 rounded text-[#0a4b8f] cursor-pointer"
                            />
                          ) : (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          )}
                        </td>
                        <td className="py-2.5 px-3 font-mono text-slate-500">
                          {idx + 1}
                        </td>
                        <td className="py-2.5 px-3 font-bold text-slate-900 whitespace-nowrap">
                          {language === "hi" ? f.farmerNameHi : f.farmerName}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          {f.block}
                        </td>
                        <td
                          className="py-2.5 px-3 max-w-[180px] truncate"
                          title={f.scheme}
                        >
                          {f.scheme}
                        </td>
                        <td
                          className="py-2.5 px-3 max-w-[180px] truncate"
                          title={f.subScheme}
                        >
                          {f.subScheme}
                        </td>
                        <td
                          className="py-2.5 px-3 max-w-[150px] truncate"
                          title={f.schemeType}
                        >
                          {f.schemeType}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          {f.hectareArea}
                        </td>
                        <td
                          className="py-2.5 px-3 max-w-[160px] truncate"
                          title={f.weightOrQuantity}
                        >
                          {f.weightOrQuantity}
                        </td>
                        <td className="py-2.5 px-3 font-bold text-amber-700 whitespace-nowrap">
                          {f.farmerShare}
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-emerald-700 whitespace-nowrap">
                          {f.subsidyPercentage}
                        </td>
                        <td className="py-2.5 px-3 font-bold text-slate-900 whitespace-nowrap">
                          {f.subsidyAmount}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
              {filteredFarmers.length > 0 && (
                <tfoot className="bg-slate-100/95 text-slate-900 font-black border-t-2 border-slate-300 text-xs">
                  <tr
                    className={
                      stage1And2Totals.hasSelection
                        ? "bg-amber-50/90 border-t-2 border-amber-400"
                        : ""
                    }
                  >
                    <td className="py-3 px-3">
                      {stage1And2Totals.hasSelection && (
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block animate-pulse" />
                      )}
                    </td>
                    <td className="py-3 px-3 font-black text-xs text-slate-900 whitespace-nowrap">
                      {language === "hi" ? "कुल योग" : "TOTAL"}
                    </td>
                    <td colSpan={5} className="py-3 px-3">
                      <span
                        className={`px-2.5 py-1 rounded-lg text-xs font-black ${
                          stage1And2Totals.hasSelection
                            ? "bg-amber-200 text-amber-950 border border-amber-400"
                            : "bg-slate-200 text-slate-800"
                        }`}
                      >
                        {stage1And2Totals.hasSelection
                          ? language === "hi"
                            ? `चयनित: ${stage1And2Totals.count} कृषक`
                            : `Selected: ${stage1And2Totals.count} Farmers`
                          : language === "hi"
                            ? `समस्त: ${stage1And2Totals.count} कृषक`
                            : `Total: ${stage1And2Totals.count} Farmers`}
                      </span>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      {stage1And2Totals.totalHa > 0 && (
                        <span className="px-2 py-0.5 rounded-md bg-purple-100 text-purple-800 border border-purple-300">
                          {stage1And2Totals.totalHa.toFixed(2)} Ha
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      {stage1And2Totals.totalWeightKg > 0 && (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-300">
                          {stage1And2Totals.totalWeightKg}{" "}
                          {language === "hi" ? "किग्रा" : "kg"}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 font-bold text-amber-800 whitespace-nowrap">
                      ₹
                      {stage1And2Totals.totalFarmerShare.toLocaleString(
                        "en-IN",
                      )}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap text-slate-500">
                      -
                    </td>
                    <td className="py-3 px-3 font-bold text-slate-900 whitespace-nowrap">
                      ₹{stage1And2Totals.totalSubsidy.toLocaleString("en-IN")}
                    </td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        )}

        {/* ========================================================
            CASE B: STAGES 3 (VENDOR), 4 (ADH INWARD) & 5 (SDO INWARD)
            Exact same details sent to/by vendor:
            sn | scheme-name | sub-scheme-name | district name | block name | number of farmers | type of item | total amount of item (+ Receiving Status for ADH & SDO)
            ======================================================== */}
        {isGroupedConsignmentStage && (
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-100 text-slate-700 font-black uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3 w-8">
                    {!showDispatched && (
                      <input
                        type="checkbox"
                        checked={isAllVendorSelected}
                        onChange={toggleSelectAllVendor}
                        className="w-4 h-4 rounded text-[#0a4b8f] cursor-pointer"
                      />
                    )}
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    {language === "hi" ? "क्र." : "SN"}
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    {language === "hi" ? "योजना का नाम" : "Scheme Name"}
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    {language === "hi" ? "उप-योजना का नाम" : "Sub-Scheme Name"}
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    {language === "hi" ? "जिले का नाम" : "District Name"}
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    {language === "hi" ? "विकासखंड का नाम" : "Block Name"}
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    {language === "hi"
                      ? "कृषकों की संख्या"
                      : "Number of Farmers"}
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    {language === "hi" ? "सामग्री प्रकार" : "Item-Type"}
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    {language === "hi" ? "सामग्री" : "Item"}
                  </th>
                  {(isStage4 || isStage5) && (
                    <th className="py-2.5 px-3 whitespace-nowrap text-right">
                      {language === "hi"
                        ? "प्राप्ति स्वीकृति"
                        : "Receiving Status"}
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-medium text-slate-800">
                {vendorGroupRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={isStage4 || isStage5 ? 10 : 9}
                      className="py-8 text-center text-slate-400 font-bold"
                    >
                      {showDispatched
                        ? language === "hi"
                          ? "कोई प्रेषित सामग्री रिकॉर्ड नहीं मिला।"
                          : "No dispatched material records found."
                        : language === "hi"
                          ? "वर्तमान में कोई सामग्री प्राप्ति/प्रेषण हेतु उपलब्ध नहीं है।"
                          : "No records available for dispatch/receiving currently."}
                    </td>
                  </tr>
                ) : (
                  vendorGroupRows.map((grp, idx) => {
                    const isChecked = isGroupSelected(grp);
                    const currentReceivingStatus = isStage4
                      ? grp.adhStatus
                      : grp.sdoStatus;

                    return (
                      <tr
                        key={grp.groupKey}
                        className={`hover:bg-slate-50 transition ${isChecked ? "bg-sky-50/40" : ""}`}
                      >
                        <td className="py-2.5 px-3">
                          {!showDispatched ? (
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleSelectGroup(grp)}
                              className="w-4 h-4 rounded text-[#0a4b8f] cursor-pointer"
                            />
                          ) : (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          )}
                        </td>
                        <td className="py-2.5 px-3 font-mono text-slate-500">
                          {idx + 1}
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-slate-900 whitespace-nowrap">
                          {grp.scheme}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          {grp.subScheme}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap font-bold text-slate-800">
                          {grp.district}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          {grp.block}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <span className="px-2 py-0.5 rounded-full bg-sky-100 text-[#0a4b8f] font-bold text-xs">
                            {grp.farmerCount}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          {grp.itemType}
                        </td>
                        <td
                          className="py-2.5 px-3 font-medium text-slate-900 max-w-xs truncate"
                          title={grp.totalAmount}
                        >
                          {grp.totalAmount}
                        </td>
                        {(isStage4 || isStage5) && (
                          <td className="py-2.5 px-3 text-right">
                            <button
                              type="button"
                              onClick={() =>
                                handleToggleGroupReceiving(
                                  grp,
                                  isStage4 ? "adhStatus" : "sdoStatus",
                                )
                              }
                              className={`px-3 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
                                currentReceivingStatus === "Received"
                                  ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                                  : "bg-amber-100 text-amber-800 hover:bg-amber-200"
                              }`}
                            >
                              {currentReceivingStatus === "Received"
                                ? language === "hi"
                                  ? "✓ प्राप्त"
                                  : "✓ Received"
                                : language === "hi"
                                  ? "लंबित (स्वीकारें)"
                                  : "Pending (Accept)"}
                            </button>
                          </td>
                        )}
                      </tr>
                    );
                  })
                )}
              </tbody>
              {vendorGroupRows.length > 0 && (
                <tfoot className="bg-slate-100/95 text-slate-900 font-black border-t-2 border-slate-300 text-xs">
                  <tr
                    className={
                      hasVendorSelection
                        ? "bg-amber-50/90 border-t-2 border-amber-400"
                        : ""
                    }
                  >
                    <td className="py-3 px-3">
                      {hasVendorSelection && (
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block animate-pulse" />
                      )}
                    </td>
                    <td className="py-3 px-3 font-black text-xs text-slate-900 whitespace-nowrap">
                      {language === "hi" ? "कुल योग" : "TOTAL"}
                    </td>
                    <td colSpan={4} className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2.5 py-1 rounded-lg text-xs font-black ${
                            hasVendorSelection
                              ? "bg-amber-200 text-amber-950 border border-amber-400"
                              : "bg-slate-200 text-slate-800"
                          }`}
                        >
                          {hasVendorSelection
                            ? language === "hi"
                              ? `चयनित: ${activeVendorTotals.groupCount} लॉट`
                              : `Selected: ${activeVendorTotals.groupCount} Lots`
                            : language === "hi"
                              ? `समस्त: ${activeVendorTotals.groupCount} लॉट`
                              : `All: ${activeVendorTotals.groupCount} Lots`}
                        </span>
                        {hasVendorSelection && (
                          <span className="text-[11px] font-bold text-slate-500">
                            {language === "hi"
                              ? `(कुल ${allVendorTotals.groupCount} लॉट में से)`
                              : `(out of ${allVendorTotals.groupCount} lots)`}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span className="px-2.5 py-1 rounded-full bg-[#0a4b8f] text-white font-black text-xs shadow-xs">
                        {activeVendorTotals.farmerCount}{" "}
                        {language === "hi" ? "कृषक" : "Farmers"}
                      </span>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap text-slate-500 font-bold text-xs">
                      -
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs font-black">
                        {activeVendorTotals.weightKg > 0 && (
                          <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-300">
                            {activeVendorTotals.weightKg}{" "}
                            {language === "hi" ? "किग्रा" : "kg"}
                          </span>
                        )}
                        {activeVendorTotals.pieces > 0 && (
                          <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 border border-blue-300">
                            {activeVendorTotals.pieces}{" "}
                            {language === "hi" ? "नग" : "items"}
                          </span>
                        )}
                        {activeVendorTotals.weightKg === 0 &&
                          activeVendorTotals.pieces === 0 && (
                            <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 border border-blue-300">
                              {activeVendorTotals.farmerCount}{" "}
                              {language === "hi" ? "नग" : "items"}
                            </span>
                          )}
                      </div>
                    </td>
                    {(isStage4 || isStage5) && (
                      <td className="py-3 px-3 text-right">-</td>
                    )}
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        )}

        {/* ========================================================
            CASE C: STAGE 6 (KRISHAK LOGIN)
            Applied Scheme, Pay column (QR modal), Upload Receipt, Save button
            ======================================================== */}
        {isStage6 && (
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-100 text-slate-700 font-black uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3 w-8">
                    <input
                      type="checkbox"
                      checked={isAllSelected}
                      onChange={toggleSelectAll}
                      className="w-4 h-4 rounded text-[#0a4b8f] cursor-pointer"
                    />
                  </th>
                  <th className="py-2.5 px-3">
                    {language === "hi" ? "कृषक विवरण" : "Farmer Details"}
                  </th>
                  <th className="py-2.5 px-3">
                    {language === "hi" ? "स्थान" : "Location"}
                  </th>
                  <th className="py-2.5 px-3">
                    {language === "hi" ? "योजना / घटक" : "Scheme / Component"}
                  </th>
                  <th className="py-2.5 px-3">
                    {language === "hi" ? "अंश राशि" : "Farmer Share"}
                  </th>
                  <th className="py-2.5 px-3 text-center">
                    {language === "hi" ? "भुगतान (Pay)" : "Pay"}
                  </th>
                  <th className="py-2.5 px-3 text-center">
                    {language === "hi" ? "रसीद अपलोड" : "Upload Receipt"}
                  </th>
                  <th className="py-2.5 px-3 text-right">
                    {language === "hi" ? "सुरक्षित करें" : "Save"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-medium text-slate-800">
                {filteredFarmers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="py-8 text-center text-slate-400 font-bold"
                    >
                      {language === "hi"
                        ? "इस चरण में वर्तमान में कोई सक्रिय रिकॉर्ड नहीं है।"
                        : "No active records in this stage currently."}
                    </td>
                  </tr>
                ) : (
                  filteredFarmers.map((f) => {
                    const isChecked = selectedIds.includes(f.id);
                    const rowState = krishakRowState[f.id];
                    const isPaid = rowState?.isPaid || f.farmerSharePaid;
                    const receiptFileName =
                      rowState?.receiptFileName ||
                      f.farmerShareReceiptFileName ||
                      (f.farmerShareReceiptUploaded
                        ? "official_receipt.pdf"
                        : null);

                    return (
                      <tr
                        key={f.id}
                        className={`hover:bg-slate-50 transition ${isChecked ? "bg-emerald-50/40" : ""}`}
                      >
                        <td className="py-3 px-3">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleSelectRow(f.id)}
                            className="w-4 h-4 rounded text-emerald-600 cursor-pointer"
                          />
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="font-bold text-slate-900">
                            {language === "hi" ? f.farmerNameHi : f.farmerName}
                          </div>
                          <div className="text-[10px] font-mono text-slate-400">
                            {f.id}
                          </div>
                        </td>
                        <td className="py-2.5 px-3">
                          <div>{f.district}</div>
                          <div className="text-[10px] text-slate-500">
                            {f.block}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 max-w-xs">
                          <div className="truncate font-semibold">
                            {f.scheme}
                          </div>
                          <div className="text-[10px] text-slate-500 truncate">
                            {f.subScheme}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 font-bold text-amber-700">
                          {f.farmerShare}
                        </td>

                        {/* Pay Column: Button 'Pay Money' opens QR Modal */}
                        <td className="py-3 px-3 text-center">
                          {isPaid ? (
                            <div className="inline-flex flex-col items-center gap-0.5">
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                <span>
                                  {language === "hi" ? "भुगतान संपन्न" : "Paid"}
                                </span>
                              </span>
                              <button
                                type="button"
                                onClick={() => setQrFarmer(f)}
                                className="text-[10px] font-bold text-emerald-700 hover:text-emerald-900 underline cursor-pointer mt-0.5"
                              >
                                {language === "hi" ? "QR विवरण" : "View QR"}
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setQrFarmer(f)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white shadow-sm shadow-emerald-700/20 transition cursor-pointer"
                            >
                              <QrCode className="w-3.5 h-3.5" />
                              <span>
                                {language === "hi"
                                  ? "राशि भुगतान करें"
                                  : "Pay Money"}
                              </span>
                            </button>
                          )}
                        </td>

                        {/* Upload Receipt Column */}
                        <td className="py-3 px-3 text-center">
                          {receiptFileName ? (
                            <div className="inline-flex flex-col items-center gap-0.5">
                              <div className="inline-flex items-center gap-1 px-2 py-1 rounded-xl text-[10px] font-bold bg-blue-50 text-blue-800 border border-blue-200">
                                <FileText className="w-3 h-3 text-blue-600 shrink-0" />
                                <span className="truncate max-w-[100px]">
                                  {receiptFileName}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleViewReceipt(f)}
                                  className="p-0.5 hover:bg-blue-100 rounded text-blue-700 cursor-pointer"
                                  title={
                                    language === "hi"
                                      ? "रसीद देखें"
                                      : "Preview Receipt"
                                  }
                                >
                                  <Eye className="w-3 h-3" />
                                </button>
                              </div>
                              <label
                                htmlFor={`receipt-change-${f.id}`}
                                className="text-[10px] font-bold text-[#0a4b8f] hover:underline cursor-pointer mt-0.5"
                              >
                                <input
                                  type="file"
                                  id={`receipt-change-${f.id}`}
                                  accept="image/*,application/pdf"
                                  className="hidden"
                                  onChange={(e) => handleFileUpload(f.id, e)}
                                />
                                {language === "hi" ? "रसीद बदलें" : "Change"}
                              </label>
                            </div>
                          ) : (
                            <div className="inline-flex items-center gap-1.5">
                              <label
                                htmlFor={`receipt-upload-${f.id}`}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 shadow-2xs transition cursor-pointer"
                              >
                                <UploadCloud className="w-3.5 h-3.5 text-slate-600" />
                                <span>
                                  {language === "hi"
                                    ? "रसीद अपलोड"
                                    : "Upload Receipt"}
                                </span>
                                <input
                                  type="file"
                                  id={`receipt-upload-${f.id}`}
                                  accept="image/*,application/pdf"
                                  className="hidden"
                                  onChange={(e) => handleFileUpload(f.id, e)}
                                />
                              </label>
                              <button
                                type="button"
                                onClick={() => handleUseSampleReceipt(f)}
                                className="px-2 py-1.5 rounded-xl text-[10px] font-bold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 transition cursor-pointer"
                                title={
                                  language === "hi"
                                    ? "नमूना ई-चालान रसीद उपयोग करें"
                                    : "Use sample e-challan receipt"
                                }
                              >
                                {language === "hi" ? "नमूना" : "Sample"}
                              </button>
                            </div>
                          )}
                        </td>

                        {/* Save Button Column */}
                        <td className="py-3 px-3 text-right">
                          <button
                            type="button"
                            onClick={() => handleKrishakSave(f)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black bg-[#0a4b8f] hover:bg-blue-800 active:scale-95 text-white shadow-md shadow-blue-900/10 transition cursor-pointer"
                          >
                            <Save className="w-3.5 h-3.5" />
                            <span>
                              {language === "hi" ? "सुरक्षित करें" : "Save"}
                            </span>
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* ========================================================
            CASE D: STAGE 7 (SDO DISTRIBUTION TO FARMERS WHO PAID SHARE)
            Columns: Checkbox, Farmer Name, Block, District, Item Type, Quantity, Date of Distribution, View Receipt
            ======================================================== */}
        {isStage7 && (
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-100 text-slate-700 font-black uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3 w-8">
                    <input
                      type="checkbox"
                      checked={isAllSelected}
                      onChange={toggleSelectAll}
                      className="w-4 h-4 rounded text-[#0a4b8f] cursor-pointer"
                      title={language === "hi" ? "सभी चुनें" : "Select All"}
                    />
                  </th>
                  <th className="py-2.5 px-3">
                    {language === "hi" ? "कृषक का नाम" : "Farmer Name"}
                  </th>
                  <th className="py-2.5 px-3">
                    {language === "hi" ? "विकासखंड" : "Block"}
                  </th>
                  <th className="py-2.5 px-3">
                    {language === "hi" ? "जिला" : "District"}
                  </th>
                  <th className="py-2.5 px-3">
                    {language === "hi" ? "सामग्री का प्रकार" : "Item Type"}
                  </th>
                  <th className="py-2.5 px-3">
                    {language === "hi" ? "मात्रा" : "Quantity"}
                  </th>
                  <th className="py-2.5 px-3 text-center">
                    {language === "hi" ? "वितरण दिनांक" : "Date of Distribution"}
                  </th>
                  <th className="py-2.5 px-3 text-right">
                    {language === "hi" ? "रसीद देखें" : "View Receipt"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-medium text-slate-800">
                {filteredFarmers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="py-8 text-center text-slate-400 font-bold"
                    >
                      {showDispatched
                        ? language === "hi"
                          ? "डिस्पैच में कोई वितरित रिकॉर्ड उपलब्ध नहीं है।"
                          : "No distributed records stored in dispatch currently."
                        : language === "hi"
                          ? "अंशदान भुगतान प्राप्त कोई भी कृषक वर्तमान में वितरण हेतु लंबित नहीं है।"
                          : "No farmers with paid share pending distribution currently."}
                    </td>
                  </tr>
                ) : (
                  filteredFarmers.map((f) => {
                    const isChecked = selectedIds.includes(f.id);

                    return (
                      <tr
                        key={f.id}
                        className={`hover:bg-slate-50 transition ${isChecked ? "bg-sky-50/50" : ""}`}
                      >
                        <td className="py-2.5 px-3">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleSelectRow(f.id)}
                            className="w-4 h-4 rounded text-[#0a4b8f] cursor-pointer"
                          />
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="font-bold text-slate-900 text-sm">
                            {language === "hi" ? f.farmerNameHi : f.farmerName}
                          </div>
                          <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                            {f.id}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 font-medium text-slate-700">
                          {f.block}
                        </td>
                        <td className="py-2.5 px-3 font-medium text-slate-700">
                          {f.district}
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-slate-800">
                          <div>{f.subScheme || f.scheme}</div>
                        </td>
                        <td className="py-2.5 px-3 font-medium text-slate-700">
                          {f.weightOrQuantity || f.dispatchQty || f.hectareArea}
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          {f.delivered && f.deliveredDate ? (
                            <span className="font-mono text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                              {f.deliveredDate}
                            </span>
                          ) : (
                            <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                              {language === "hi" ? "वितरण लंबित" : "Pending"}
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-right">
                          <div className="inline-flex items-center gap-2">
                            {f.delivered && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                                {language === "hi" ? "वितरित" : "Distributed"}
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => handleViewReceipt(f)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-300 transition cursor-pointer"
                              title={
                                language === "hi"
                                  ? "कृषक अंशदान रसीद देखें"
                                  : "View Farmer Share Receipt"
                              }
                            >
                              <Receipt className="w-3.5 h-3.5 text-amber-700" />
                              <span>
                                {language === "hi"
                                  ? "रसीद देखें"
                                  : "View Receipt"}
                              </span>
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
        )}

        {/* ========================================================
            CASE E1: STAGE 8 (Vendor Bill Upload)
            Columns: ITEM NAME | QUANTITY | TOTAL AMOUNT | UPLOAD BILL | VIEW RECEIPT
            ======================================================== */}
        {isStage8 && (
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-100 text-slate-700 font-black uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-4">
                    {language === "hi" ? "सामग्री का नाम" : "ITEM NAME"}
                  </th>
                  <th className="py-2.5 px-4">
                    {language === "hi" ? "मात्रा" : "QUANTITY"}
                  </th>
                  <th className="py-2.5 px-4">
                    {language === "hi" ? "कुल राशि" : "TOTAL AMOUNT"}
                  </th>
                  <th className="py-2.5 px-4 text-center">
                    {language === "hi" ? "बिल अपलोड" : "UPLOAD BILL"}
                  </th>
                  <th className="py-2.5 px-4 text-right">
                    {language === "hi" ? "रसीद देखें" : "VIEW RECEIPT"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-medium text-slate-800">
                {filteredFarmers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-8 text-center text-slate-400 font-bold"
                    >
                      {language === "hi"
                        ? "इस चरण में वर्तमान में कोई सक्रिय रिकॉर्ड नहीं है।"
                        : "No active records in this stage currently."}
                    </td>
                  </tr>
                ) : (
                  filteredFarmers.map((f) => {
                    const isUploaded = f.billUploaded;

                    return (
                      <tr
                        key={f.id}
                        title={`${f.farmerName} (${f.id}) - ${f.village}, ${f.district}`}
                        className="hover:bg-slate-50 transition"
                      >
                        {/* ITEM NAME */}
                        <td className="py-3 px-4">
                          <div className="font-bold text-slate-900 text-xs">
                            {f.subScheme}
                          </div>
                        </td>

                        {/* QUANTITY */}
                        <td className="py-3 px-3">
                          <div className="font-semibold text-slate-800 text-xs">
                            {f.weightOrQuantity}
                          </div>
                        </td>

                        {/* TOTAL AMOUNT */}
                        <td className="py-3 px-3">
                          <div className="font-black text-sm text-[#0a4b8f] font-mono">
                            {f.subsidyAmount || f.moneyNeeded}
                          </div>
                        </td>

                        {/* UPLOAD BILL */}
                        <td className="py-3 px-4 text-center">
                          <div className="inline-flex items-center gap-2 justify-center">
                            {isUploaded ? (
                              <>
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                  <span className="font-mono truncate max-w-[150px]">
                                    {f.billFileName || f.billNo || "Bill.pdf"}
                                  </span>
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setBillFarmer(f);
                                    setBillModalMode("view");
                                  }}
                                  className="px-2 py-1 rounded-lg text-[10px] font-bold text-blue-700 bg-white hover:bg-blue-50 border border-blue-300 transition cursor-pointer flex items-center gap-1"
                                  title={language === "hi" ? "बिल देखें" : "View Bill"}
                                >
                                  <Eye className="w-3 h-3" />
                                  <span>{language === "hi" ? "देखें" : "View"}</span>
                                </button>
                                <label
                                  htmlFor={`bill-upload-change-${f.id}`}
                                  className="px-2.5 py-1 rounded-lg text-[10px] font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 transition cursor-pointer"
                                  title={
                                    language === "hi"
                                      ? "दूसरी फाइल चुनें"
                                      : "Change File"
                                  }
                                >
                                  {language === "hi" ? "बदलें" : "Change"}
                                  <input
                                    id={`bill-upload-change-${f.id}`}
                                    type="file"
                                    accept="image/*,application/pdf"
                                    className="hidden"
                                    onChange={(e) =>
                                      handleDirectBillUpload(f, e)
                                    }
                                  />
                                </label>
                              </>
                            ) : (
                              <label
                                htmlFor={`bill-upload-${f.id}`}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black bg-[#0a4b8f] hover:bg-blue-800 active:scale-95 text-white shadow-sm shadow-blue-900/20 transition cursor-pointer"
                              >
                                <UploadCloud className="w-3.5 h-3.5" />
                                <span>
                                  {language === "hi"
                                    ? "बिल अपलोड करें"
                                    : "Upload Bill"}
                                </span>
                                <input
                                  id={`bill-upload-${f.id}`}
                                  type="file"
                                  accept="image/*,application/pdf"
                                  className="hidden"
                                  onChange={(e) => handleDirectBillUpload(f, e)}
                                />
                              </label>
                            )}
                          </div>
                        </td>

                        {/* VIEW RECEIPT (Stage 8) */}
                        <td className="py-3 px-4 text-right">
                          {f.vendorPaid || f.vendorPaymentProofUploaded ? (
                            <button
                              type="button"
                              onClick={() => onViewPaymentProof && onViewPaymentProof(f)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 transition cursor-pointer"
                              title={
                                language === "hi"
                                  ? "MP एग्रो द्वारा जारी भुगतान पावती रसीद देखें"
                                  : "View Official Payment Proof Receipt from MP Agro"
                              }
                            >
                              <Receipt className="w-3.5 h-3.5 text-emerald-700" />
                              <span>
                                {language === "hi"
                                  ? "रसीद देखें"
                                  : "View Receipt"}
                              </span>
                            </button>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                              <Clock className="w-3 h-3 text-amber-600" />
                              <span>
                                {language === "hi" ? "लंबित" : "Pending"}
                              </span>
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* ========================================================
            CASE E2: STAGE 9 & OTHER STAGES
            MP Agro Settlement / Generic view
            ======================================================== */}
        {!isStage1 &&
          !isStage2 &&
          !isGroupedConsignmentStage &&
          !isStage6 &&
          !isStage7 &&
          !isStage8 && (
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-100 text-slate-700 font-black uppercase text-[10px] tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3 w-8">
                      <input
                        type="checkbox"
                        checked={isAllSelected}
                        onChange={toggleSelectAll}
                        className="w-4 h-4 rounded text-[#0a4b8f] cursor-pointer"
                      />
                    </th>
                    <th className="py-2.5 px-3">
                      {language === "hi" ? "कृषक विवरण" : "Farmer Details"}
                    </th>
                    <th className="py-2.5 px-3">
                      {language === "hi" ? "स्थान" : "Location"}
                    </th>
                    <th className="py-2.5 px-3">
                      {language === "hi" ? "योजना / घटक" : "Scheme / Component"}
                    </th>
                    <th className="py-2.5 px-3">
                      {language === "hi" ? "मांग वजन/मात्रा" : "Quantity"}
                    </th>
                    <th className="py-2.5 px-3">
                      {language === "hi" ? "अंश राशि" : "Farmer Share"}
                    </th>
                    <th className="py-2.5 px-3">
                      {language === "hi" ? "बिल देखें" : "View Bill"}
                    </th>
                    <th className="py-2.5 px-3 text-right">
                      {language === "hi" ? "बिल अपलोड" : "Upload Bill"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-medium text-slate-800">
                  {filteredFarmers.length === 0 ? (
                    <tr>
                      <td
                        colSpan={8}
                        className="py-8 text-center text-slate-400 font-bold"
                      >
                        {language === "hi"
                          ? "इस चरण में वर्तमान में कोई सक्रिय रिकॉर्ड नहीं है।"
                          : "No active records in this stage currently."}
                      </td>
                    </tr>
                  ) : (
                    filteredFarmers.map((f) => {
                      const isChecked = selectedIds.includes(f.id);

                      return (
                        <tr
                          key={f.id}
                          className={`hover:bg-slate-50 transition ${isChecked ? "bg-sky-50/40" : ""}`}
                        >
                          <td className="py-2.5 px-3">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleSelectRow(f.id)}
                              className="w-4 h-4 rounded text-[#0a4b8f] cursor-pointer"
                            />
                          </td>
                          <td className="py-2.5 px-3">
                            <div className="font-bold text-slate-900">
                              {language === "hi"
                                ? f.farmerNameHi
                                : f.farmerName}
                            </div>
                            <div className="text-[10px] font-mono text-slate-400">
                              {f.id}
                            </div>
                          </td>
                          <td className="py-2.5 px-3">
                            <div>{f.district}</div>
                            <div className="text-[10px] text-slate-500">
                              {f.block}
                            </div>
                          </td>
                          <td className="py-2.5 px-3 max-w-xs">
                            <div className="truncate font-semibold">
                              {f.scheme}
                            </div>
                            <div className="text-[10px] text-slate-500 truncate">
                              {f.subScheme}
                            </div>
                          </td>
                          <td className="py-2.5 px-3 max-w-xs truncate">
                            {f.weightOrQuantity}
                          </td>
                          <td className="py-2.5 px-3 font-bold text-amber-700">
                            {f.farmerShare}
                          </td>

                          {/* 1. View Bill Column (Uploaded by Vendor in Stage 8) */}
                          <td className="py-2.5 px-3">
                            {f.billUploaded ? (
                              <div className="inline-flex items-center gap-1.5 flex-wrap">
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-blue-50 text-blue-800 border border-blue-200">
                                  <FileText className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                  <span className="font-mono">{f.billFileName || f.billNo || "Tax_Invoice.pdf"}</span>
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setBillFarmer(f);
                                    setBillModalMode("view");
                                  }}
                                  className="px-2 py-0.5 rounded-lg text-[10px] font-bold text-blue-700 bg-white hover:bg-blue-100 border border-blue-300 transition cursor-pointer flex items-center gap-1"
                                  title={language === "hi" ? "वेंडर द्वारा अपलोड किया गया बिल देखें" : "View Bill Uploaded by Vendor"}
                                >
                                  <Eye className="w-3 h-3" />
                                  <span>{language === "hi" ? "देखें" : "View"}</span>
                                </button>
                              </div>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-500 border border-slate-200">
                                <Clock className="w-3 h-3 text-slate-400" />
                                <span>{language === "hi" ? "बिल लंबित" : "Bill Pending"}</span>
                              </span>
                            )}
                          </td>

                          {/* 2. Upload Bill Column (Proof that MP Agro has paid to Vendor) */}
                          <td className="py-2.5 px-3 text-right">
                            {f.vendorPaid || f.vendorPaymentProofUploaded ? (
                              <div className="inline-flex items-center gap-1.5 justify-end flex-wrap">
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                  <span>{language === "hi" ? "भुगतान संपन्न" : "Paid"}</span>
                                </span>
                                {f.vendorPaymentTxnId && (
                                  <span className="text-[10px] font-mono text-slate-500 font-bold hidden sm:inline">
                                    {f.vendorPaymentTxnId}
                                  </span>
                                )}
                                <button
                                  type="button"
                                  onClick={() => onViewPaymentProof && onViewPaymentProof(f)}
                                  className="px-2.5 py-1 rounded-xl text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 transition cursor-pointer flex items-center gap-1"
                                  title={
                                    language === "hi"
                                      ? "भुगतान रसीद / प्रमाण देखें"
                                      : "View Payment Proof Receipt"
                                  }
                                >
                                  <Receipt className="w-3.5 h-3.5 text-emerald-700" />
                                  <span>{language === "hi" ? "रसीद देखें" : "View Receipt"}</span>
                                </button>
                                <label
                                  htmlFor={`s9-payment-proof-change-${f.id}`}
                                  className="px-2 py-1 rounded-lg text-[10px] font-bold text-slate-600 bg-white hover:bg-slate-100 border border-slate-300 transition cursor-pointer"
                                  title={language === "hi" ? "रसीद बदलें" : "Change Receipt"}
                                >
                                  <span>{language === "hi" ? "बदलें" : "Change"}</span>
                                  <input
                                    id={`s9-payment-proof-change-${f.id}`}
                                    type="file"
                                    accept="image/*,application/pdf"
                                    className="hidden"
                                    onChange={(e) => handleDirectPaymentProofUpload(f, e)}
                                  />
                                </label>
                              </div>
                            ) : (
                              <div className="inline-flex items-center gap-2 justify-end">
                                <label
                                  htmlFor={`s9-payment-proof-upload-${f.id}`}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 shadow-2xs transition cursor-pointer"
                                  title={language === "hi" ? "भुगतान प्रमाण रसीद अपलोड करें" : "Upload Payment Proof Bill/Receipt"}
                                >
                                  <UploadCloud className="w-3.5 h-3.5 text-[#0a4b8f]" />
                                  <span>{language === "hi" ? "बिल अपलोड करें" : "Upload Bill"}</span>
                                  <input
                                    id={`s9-payment-proof-upload-${f.id}`}
                                    type="file"
                                    accept="image/*,application/pdf"
                                    className="hidden"
                                    onChange={(e) => handleDirectPaymentProofUpload(f, e)}
                                  />
                                </label>
                                <button
                                  type="button"
                                  onClick={() => setVendorQrFarmer(f)}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#0a4b8f] hover:bg-blue-800 text-white shadow-xs transition cursor-pointer whitespace-nowrap"
                                  title={language === "hi" ? "QR से वेंडर को भुगतान करें" : "Pay to Vendor via QR"}
                                >
                                  <QrCode className="w-3.5 h-3.5" />
                                  <span>{language === "hi" ? "भुगतान करें" : "Pay"}</span>
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          )}
      </div>

      {/* Krishak Payment QR Modal */}
      <KrishakPaymentQRModal
        farmer={qrFarmer}
        onClose={() => setQrFarmer(null)}
        onConfirmPayment={handlePaymentSuccess}
        language={language}
      />

      {/* Farmer Share Receipt Modal */}
      <FarmerReceiptModal
        farmer={previewReceiptFarmer}
        onClose={() => setPreviewReceiptFarmer(null)}
        language={language}
      />

      {/* Vendor Material Tax Bill Modal (Stage 8 & 9) */}
      <VendorBillModal
        farmer={billFarmer}
        mode={billModalMode}
        onClose={() => setBillFarmer(null)}
        onSubmitBill={handleVendorBillSubmit}
        language={language}
      />

      {/* Vendor Payment Settlement QR Modal (Stage 9) */}
      <VendorPaymentQRModal
        farmer={vendorQrFarmer}
        onClose={() => setVendorQrFarmer(null)}
        onConfirmPayment={handleVendorPaymentSuccess}
        language={language}
      />
    </div>
  );
};
