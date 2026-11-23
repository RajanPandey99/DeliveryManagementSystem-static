import React, { useState } from 'react';
import type { StageId, FarmerApplication } from './features/delivery-management/types';
import { STAGE_CONFIGS, INITIAL_FARMERS } from './features/delivery-management/mockData';
import {
  Header,
  Sidebar,
  HomeDashboard,
  StageView,
  FarmerDetailModal,
  EBillModal,
} from './features/delivery-management/components';

export const App: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<StageId>('home');
  const [farmers, setFarmers] = useState<FarmerApplication[]>(INITIAL_FARMERS);
  const [selectedFarmer, setSelectedFarmer] = useState<FarmerApplication | null>(null);
  const [eBillFarmer, setEBillFarmer] = useState<FarmerApplication | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [language, setLanguage] = useState<'hi' | 'en'>('hi');

  const currentStageConfig = STAGE_CONFIGS.find((s) => s.id === activeStageId)!;

  // Single Farmer Advance
  const handleAdvanceFarmer = (farmerId: string, extraData?: Partial<FarmerApplication>) => {
    handleAdvanceMultipleFarmers([farmerId], extraData);
  };

  // Multiple Farmers Advance at once (Batch Action)
  const handleAdvanceMultipleFarmers = (farmerIds: string[], extraData?: Partial<FarmerApplication>) => {
    setFarmers((prev) =>
      prev.map((f) => {
        if (farmerIds.includes(f.id) && f.currentStage < 7) {
          const nextStage = f.currentStage + 1;
          const today = new Date().toISOString().split('T')[0];

          let stageUpdates: Partial<FarmerApplication> = {};

          if (nextStage === 2) {
            stageUpdates = {
              adhChecked: true,
              adhReviewedDate: today,
            };
          } else if (nextStage === 3) {
            stageUpdates = {
              vendorAssigned: true,
              vendorName: extraData?.vendorName || f.vendorName || 'Netafim Irrigation India Pvt Ltd',
              assignedVendors: extraData?.assignedVendors || (extraData?.vendorName ? [extraData.vendorName] : [f.vendorName]),
              workOrderDate: today,
            };
          } else if (nextStage === 4) {
            stageUpdates = {
              packed: true,
              eBillGenerated: true,
              dispatchDate: today,
              mpAgroStatus: 'Pending',
            };
          } else if (nextStage === 5) {
            stageUpdates = {
              mpAgroStatus: 'Received',
              mpAgroReceivedDate: today,
              adhStatus: 'Pending',
            };
          } else if (nextStage === 6) {
            stageUpdates = {
              adhStatus: 'Received',
              adhReceivedDate: today,
              forwardedToBlock: true,
              blockDispatchDate: today,
              sdhoVerified: false,
            };
          } else if (nextStage === 7) {
            stageUpdates = {
              sdhoVerified: true,
              sdhoVerificationDate: today,
            };
          }

          return {
            ...f,
            ...stageUpdates,
            ...(extraData || {}),
            currentStage: nextStage,
          };
        } else if (farmerIds.includes(f.id) && f.currentStage === 7) {
          // Final Delivery completion
          return {
            ...f,
            delivered: true,
            deliveredDate: new Date().toISOString().split('T')[0],
            otpVerified: true,
            otpTransactionId: `OTP-${Math.floor(100000 + Math.random() * 900000)}`,
            acknowledgementNo: `ACK-MPFSTS-${f.id}`,
            ...(extraData || {}),
          };
        }
        return f;
      })
    );
  };

  // Toggle Received vs Pending status for single farmer
  const handleToggleReceivingStatus = (farmerId: string, field: 'mpAgroStatus' | 'adhStatus') => {
    setFarmers((prev) =>
      prev.map((f) => {
        if (f.id === farmerId) {
          const currentVal = f[field];
          const nextVal = currentVal === 'Received' ? 'Pending' : 'Received';
          const today = new Date().toISOString().split('T')[0];

          if (field === 'mpAgroStatus') {
            return {
              ...f,
              mpAgroStatus: nextVal,
              mpAgroReceivedDate: nextVal === 'Received' ? today : undefined,
              mpAgroRemarks: nextVal === 'Received' ? 'MP Agro केंद्रीय गोदाम पर आमद सत्यापित।' : 'गोदाम आमद लंबित',
            };
          } else {
            return {
              ...f,
              adhStatus: nextVal,
              adhReceivedDate: nextVal === 'Received' ? today : undefined,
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
    field: 'mpAgroStatus' | 'adhStatus',
    status: 'Received' | 'Pending'
  ) => {
    const today = new Date().toISOString().split('T')[0];
    setFarmers((prev) =>
      prev.map((f) => {
        if (farmerIds.includes(f.id)) {
          if (field === 'mpAgroStatus') {
            return {
              ...f,
              mpAgroStatus: status,
              mpAgroReceivedDate: status === 'Received' ? today : undefined,
              mpAgroRemarks: status === 'Received' ? 'MP Agro केंद्रीय गोदाम पर आमद सत्यापित।' : 'गोदाम आमद लंबित',
            };
          } else {
            return {
              ...f,
              adhStatus: status,
              adhReceivedDate: status === 'Received' ? today : undefined,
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
        : 'Prototype mock data has been reset to initial state.'
    );
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#f4f7f4] text-slate-900 flex flex-col font-sans antialiased">
      {/* Component 1: Top Navigation Header */}
      <Header
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        language={language}
        onToggleLanguage={() => setLanguage(language === 'hi' ? 'en' : 'hi')}
        onResetData={handleResetData}
        onPrint={() => window.print()}
      />

      {/* Main Layout: Fixed Non-Scrollable Sidebar + Scrollable Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Component 2: Non-Scrollable Sidebar */}
        <Sidebar
          activeStageId={activeStageId}
          onSelectStage={(id) => setActiveStageId(id)}
          farmers={farmers}
          language={language}
          isOpen={isSidebarOpen}
        />

        {/* Component 3: Main Workspace Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-[1400px] mx-auto">
            {activeStageId === 'home' ? (
              <HomeDashboard
                farmers={farmers}
                onSelectStage={(id) => setActiveStageId(id)}
                onViewFarmer={(f) => setSelectedFarmer(f)}
                onViewEBill={(f) => setEBillFarmer(f)}
                language={language}
              />
            ) : (
              <StageView
                stage={currentStageConfig}
                farmers={farmers}
                onViewFarmer={(f) => setSelectedFarmer(f)}
                onViewEBill={(f) => setEBillFarmer(f)}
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

      {/* Component 4: Farmer Full Detail Inspection Modal */}
      <FarmerDetailModal
        farmer={selectedFarmer}
        onClose={() => setSelectedFarmer(null)}
        onViewEBill={(f) => {
          setSelectedFarmer(null);
          setEBillFarmer(f);
        }}
        language={language}
      />

      {/* Component 5: Official e-Bill & Delivery Challan Modal */}
      <EBillModal
        farmer={eBillFarmer}
        onClose={() => setEBillFarmer(null)}
        language={language}
      />
    </div>
  );
};

export default App;
