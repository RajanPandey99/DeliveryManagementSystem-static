import React, { useState } from 'react';
import type {
  StageId,
  FarmerApplication,
  ReceivingStatus,
} from './features/delivery-management/types';
import {
  STAGE_CONFIGS,
  INITIAL_FARMERS,
} from './features/delivery-management/mockData';
import {
  Header,
  Sidebar,
  HomeDashboard,
  StageView,
  FarmerDetailModal,
  EBillModal,
  PaymentProofModal,
  FarmerReceiptModal,
} from './features/delivery-management/components';

export const App: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<StageId>('home');
  const [farmers, setFarmers] = useState<FarmerApplication[]>(INITIAL_FARMERS);
  const [selectedFarmer, setSelectedFarmer] = useState<FarmerApplication | null>(null);
  const [eBillFarmer, setEBillFarmer] = useState<FarmerApplication | null>(null);
  const [paymentProofFarmer, setPaymentProofFarmer] = useState<FarmerApplication | null>(null);
  const [farmerReceiptFarmer, setFarmerReceiptFarmer] = useState<FarmerApplication | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [language, setLanguage] = useState<'hi' | 'en'>('hi');

  const currentStageConfig =
    STAGE_CONFIGS.find((s) => s.id === activeStageId) || STAGE_CONFIGS[0];

  const getCurrentLoginName = () => {
    if (activeStageId.startsWith('stage-')) {
      return language === 'hi'
        ? currentStageConfig.loginNameHi
        : currentStageConfig.loginNameEn;
    }
    return language === 'hi' ? 'प्रशासनिक लॉगिन' : 'Admin Login';
  };

  // Advance single farmer through the 10-step lifecycle
  const handleAdvanceFarmer = (
    farmerId: string,
    extraData?: Partial<FarmerApplication>
  ) => {
    handleAdvanceMultipleFarmers([farmerId], extraData);
  };

  // Advance multiple farmers at once
  const handleAdvanceMultipleFarmers = (
    farmerIds: string[],
    extraData?: Partial<FarmerApplication>
  ) => {
    const today = new Date().toISOString().split('T')[0];

    setFarmers((prev) =>
      prev.map((f) => {
        if (!farmerIds.includes(f.id)) return f;

        if (f.currentStage < 9) {
          const nextStage = f.currentStage + 1;
          let stageUpdates: Partial<FarmerApplication> = {};

          if (nextStage === 2) {
            stageUpdates = {
              componentForwarded: true,
              componentForwardedDate: today,
            };
          } else if (nextStage === 3) {
            const vName = extraData?.vendorName || f.vendorName;
            stageUpdates = {
              vendorAssigned: true,
              vendorName: vName,
              assignedVendors: [vName],
              workOrderDate: today,
              packed: true,
            };
          } else if (nextStage === 4) {
            stageUpdates = {
              dispatched: true,
              dispatchDate: today,
              dispatchVehicleNo: 'MP-04-HE-8921',
              eBillGenerated: true,
              adhStatus: 'Pending',
            };
          } else if (nextStage === 5) {
            stageUpdates = {
              adhStatus: 'Received',
              adhReceivedDate: today,
              sdoStatus: 'Pending',
            };
          } else if (nextStage === 6) {
            stageUpdates = {
              sdoStatus: 'Received',
              sdoReceivedDate: today,
            };
          } else if (nextStage === 7) {
            stageUpdates = {
              farmerSharePaid: true,
              farmerSharePaymentDate: today,
              farmerShareTxnId: `PFMS-2026-${Math.floor(100000 + Math.random() * 900000)}`,
              farmerShareReceiptUploaded: true,
              farmerShareReceiptNo: `REC-FS-${Math.floor(1000 + Math.random() * 9000)}`,
            };
          } else if (nextStage === 8) {
            stageUpdates = {
              delivered: true,
              deliveredDate: today,
              distributionEntryDone: true,
              otpVerified: true,
              otpTransactionId: `OTP-${Math.floor(100000 + Math.random() * 900000)}`,
              acknowledgementNo: `ACK-MPFSTS-${f.id}`,
            };
          } else if (nextStage === 9) {
            stageUpdates = {
              billUploaded: true,
              billNo: `INV-${f.id}-2026`,
              billDate: today,
              billAmount: f.subsidyAmount,
            };
          }

          return {
            ...f,
            ...stageUpdates,
            ...(extraData || {}),
            currentStage: nextStage,
          };
        } else if (f.currentStage === 9) {
          return {
            ...f,
            billVerified: true,
            billVerificationDate: today,
            vendorPaid: true,
            vendorPaymentDate: today,
            vendorPaymentTxnId: `UTR-SBIN-${Math.floor(1000000 + Math.random() * 9000000)}`,
            vendorPaymentProofUploaded: true,
            vendorPaymentProofReceiptNo: `PAY-PROOF-${f.id}`,
            processCompleted: true,
            ...(extraData || {}),
          };
        }

        return f;
      })
    );
  };

  // Toggle Received vs Pending status for single farmer
  const handleToggleReceivingStatus = (
    farmerId: string,
    field: 'adhStatus' | 'sdoStatus'
  ) => {
    const today = new Date().toISOString().split('T')[0];
    setFarmers((prev) =>
      prev.map((f) => {
        if (f.id === farmerId) {
          const currentVal = f[field];
          const nextVal: ReceivingStatus =
            currentVal === 'Received' ? 'Pending' : 'Received';

          if (field === 'adhStatus') {
            return {
              ...f,
              adhStatus: nextVal,
              adhReceivedDate: nextVal === 'Received' ? today : undefined,
            };
          } else {
            return {
              ...f,
              sdoStatus: nextVal,
              sdoReceivedDate: nextVal === 'Received' ? today : undefined,
            };
          }
        }
        return f;
      })
    );
  };

  // Batch toggle receiving status for multiple farmers
  const handleBatchToggleReceivingStatus = (
    farmerIds: string[],
    field: 'adhStatus' | 'sdoStatus',
    status: ReceivingStatus
  ) => {
    const today = new Date().toISOString().split('T')[0];
    setFarmers((prev) =>
      prev.map((f) => {
        if (farmerIds.includes(f.id)) {
          if (field === 'adhStatus') {
            return {
              ...f,
              adhStatus: status,
              adhReceivedDate: status === 'Received' ? today : undefined,
            };
          } else {
            return {
              ...f,
              sdoStatus: status,
              sdoReceivedDate: status === 'Received' ? today : undefined,
            };
          }
        }
        return f;
      })
    );
  };

  const handleResetData = () => {
    setFarmers(INITIAL_FARMERS);
    alert(
      language === 'hi'
        ? 'प्रोटोटाइप डेटा प्रारंभिक स्थिति में रीसेट कर दिया गया है।'
        : 'Prototype data has been reset to initial state.'
    );
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#f4f7f4] text-slate-900 flex flex-col font-sans antialiased">
      {/* Top Navigation Header */}
      <Header
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        language={language}
        onToggleLanguage={() => setLanguage(language === 'hi' ? 'en' : 'hi')}
        onResetData={handleResetData}
        onPrint={() => window.print()}
        currentLoginName={getCurrentLoginName()}
      />

      {/* Main Layout: Fixed Sidebar + Main Scrollable Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Navigation Sidebar */}
        <Sidebar
          activeStageId={activeStageId}
          onSelectStage={(id) => setActiveStageId(id)}
          farmers={farmers}
          language={language}
          isOpen={isSidebarOpen}
        />

        {/* Main Content Workspace */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-[1400px] mx-auto">
            {activeStageId === 'home' ? (
              <HomeDashboard
                farmers={farmers}
                onSelectStage={(id) => setActiveStageId(id)}
                onViewFarmer={(f) => setSelectedFarmer(f)}
                language={language}
              />
            ) : (
              <StageView
                stage={currentStageConfig}
                farmers={farmers}
                onViewFarmer={(f) => setSelectedFarmer(f)}
                onViewEBill={(f) => setEBillFarmer(f)}
                onViewPaymentProof={(f) => setPaymentProofFarmer(f)}
                onViewFarmerReceipt={(f) => setFarmerReceiptFarmer(f)}
                onAdvanceFarmer={handleAdvanceFarmer}
                onAdvanceMultipleFarmers={handleAdvanceMultipleFarmers}
                onToggleReceivingStatus={handleToggleReceivingStatus}
                onBatchToggleReceivingStatus={handleBatchToggleReceivingStatus}
                language={language}
              />
            )}
          </div>
        </main>
      </div>

      {/* Farmer Full Detail Inspection Modal */}
      <FarmerDetailModal
        farmer={selectedFarmer}
        onClose={() => setSelectedFarmer(null)}
        onViewEBill={(f) => {
          setSelectedFarmer(null);
          setEBillFarmer(f);
        }}
        onViewPaymentProof={(f) => {
          setSelectedFarmer(null);
          setPaymentProofFarmer(f);
        }}
        onViewFarmerReceipt={(f) => {
          setSelectedFarmer(null);
          setFarmerReceiptFarmer(f);
        }}
        language={language}
      />

      {/* Official e-Bill & Delivery Challan Modal */}
      <EBillModal
        farmer={eBillFarmer}
        onClose={() => setEBillFarmer(null)}
        language={language}
      />

      {/* Payment Proof & Voucher Modal */}
      <PaymentProofModal
        farmer={paymentProofFarmer}
        onClose={() => setPaymentProofFarmer(null)}
        language={language}
      />

      {/* Farmer Share Payment Receipt Modal */}
      <FarmerReceiptModal
        farmer={farmerReceiptFarmer}
        onClose={() => setFarmerReceiptFarmer(null)}
        language={language}
      />
    </div>
  );
};

export default App;
