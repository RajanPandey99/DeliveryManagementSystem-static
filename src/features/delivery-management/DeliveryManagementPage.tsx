import React, { useState, useMemo } from "react";
import {
  CheckCircle2,
  Search,
  Printer,
  ShieldCheck,
  User,
  Package,
  Layers,
} from "lucide-react";
import {
  PageHead,
  Card,
  Kpi,
  KpiGrid,
  Button,
  Badge,
  useText,
  bi,
} from "../../shared/components/panel";
import type { Tone } from "../../shared/components/panel";
import {
  DELIVERY_HEADER,
  WORKFLOW_STAGES,
  DELIVERY_MANAGEMENT_STEPS,
  MATERIAL_SUPPLY_STEPS,
  REQUIRED_FEATURES,
  STATUS_RECOMMENDATIONS,
  KPI_SUMMARY,
  MOCK_ORDERS,
} from "./deliveryManagementData";
import type { DeliveryStep, MockFarmerOrder } from "./deliveryManagementData";

const ACTOR_BADGE_STYLE: Record<DeliveryStep["actorCode"], string> = {
  adh: "bg-sky-100 text-[#0a4b8f] border-sky-200",
  mp_agro: "bg-emerald-100 text-emerald-900 border-emerald-200",
  vendor: "bg-violet-100 text-violet-900 border-violet-200",
  sdo: "bg-amber-100 text-amber-900 border-amber-200",
  farmer: "bg-green-100 text-green-900 border-green-300 font-extrabold",
};

export const DeliveryManagementPage: React.FC = () => {
  const tx = useText();
  const [activeStepTab, setActiveStepTab] = useState<"delivery" | "supply">(
    "delivery",
  );
  const [featureSearch, setFeatureSearch] = useState("");
  const [selectedMockOrder, setSelectedMockOrder] = useState<MockFarmerOrder>(
    MOCK_ORDERS[0],
  );
  const [activeView, setActiveView] = useState<"all" | "spec" | "demo">("all");

  const steps =
    activeStepTab === "delivery"
      ? DELIVERY_MANAGEMENT_STEPS
      : MATERIAL_SUPPLY_STEPS;

  const filteredFeatures = useMemo(() => {
    if (!featureSearch.trim()) return REQUIRED_FEATURES;
    const q = featureSearch.toLowerCase();
    return REQUIRED_FEATURES.filter(
      (f) =>
        tx(f.title).toLowerCase().includes(q) ||
        tx(f.description).toLowerCase().includes(q) ||
        tx(f.category).toLowerCase().includes(q),
    );
  }, [featureSearch, tx]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex-1 bg-[#f4f7f4] text-slate-900 min-h-screen">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Page Head */}
        <PageHead
          crumbs={[
            bi("पोर्टल", "Portal"),
            bi("वितरण प्रबंधन (DMS)", "Delivery Management (DMS)"),
            bi("प्रोटोटाइप समीक्षा", "Prototype Review"),
          ]}
          title={DELIVERY_HEADER.title}
          subtitle={DELIVERY_HEADER.subtitle}
          actions={
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={handlePrint}>
                <span className="inline-flex items-center gap-1.5">
                  <Printer className="w-4 h-4 text-slate-600" />
                  <span>
                    {tx(bi("प्रक्रिया चार्ट प्रिंट करें", "Print Process"))}
                  </span>
                </span>
              </Button>
            </div>
          }
        />

        {/* View Switcher for Reviewing with Senior */}
        <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
            <Layers className="w-4 h-4 text-[#0a4b8f]" />
            <span>
              {tx(bi("वरिष्ठ समीक्षा मोड (Review Mode):", "Review Mode:"))}
            </span>
          </div>
          <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => setActiveView("all")}
              className={`px-3 py-1 rounded-lg text-xs font-extrabold transition-all ${
                activeView === "all"
                  ? "bg-[#0a4b8f] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tx(bi("पूर्ण अवलोकन (Overview + Demo)", "All Sections"))}
            </button>
            <button
              type="button"
              onClick={() => setActiveView("spec")}
              className={`px-3 py-1 rounded-lg text-xs font-extrabold transition-all ${
                activeView === "spec"
                  ? "bg-[#0a4b8f] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tx(bi("प्रक्रिया के चरण (Process Steps)", "Process Steps Only"))}
            </button>
            <button
              type="button"
              onClick={() => setActiveView("demo")}
              className={`px-3 py-1 rounded-lg text-xs font-extrabold transition-all ${
                activeView === "demo"
                  ? "bg-[#0a4b8f] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tx(
                bi("लाइव प्रोटोटाइप ट्रैकर (Live Demo)", "Mock Demo Tracker"),
              )}
            </button>
          </div>
        </div>

        {/* Operational KPI Counters */}
        <KpiGrid cols={4}>
          {KPI_SUMMARY.map((kpi, idx) => (
            <Kpi
              key={idx}
              label={kpi.label}
              value={kpi.value}
              note={kpi.note}
              tone={kpi.tone}
            />
          ))}
        </KpiGrid>

        {/* SECTION A: PROCESS SPECIFICATION (Workflow & 8 Steps) */}
        {(activeView === "all" || activeView === "spec") && (
          <>
            {/* Proposed Workflow Strip */}
            <Card
              title={bi("प्रस्तावित वर्कफ़्लो", "Proposed Workflow")}
              headerRight={
                <span className="text-xs font-semibold text-slate-500">
                  {tx(
                    bi(
                      "ADH से किसान तक पूरी श्रृंखला",
                      "Complete chain from ADH to Farmer",
                    ),
                  )}
                </span>
              }
            >
              <div className="space-y-4">
                <p className="text-xs sm:text-sm text-slate-600">
                  {tx(
                    bi(
                      "योजना अंतर्गत चयनित किसानों को स्वीकृत सामग्री का वितरण सुनिश्चित करने की 7-चरणीय श्रृंखला:",
                      "7-stage custody flow from administrative sanction to verified farmer handover:",
                    ),
                  )}
                </p>

                {/* Visual Workflow Steps */}
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-1">
                  {WORKFLOW_STAGES.map((stage, idx) => {
                    const isFinal = stage.isEnd;
                    return (
                      <React.Fragment key={stage.id}>
                        <div
                          className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border transition-all duration-200 shadow-xs ${
                            isFinal
                              ? "bg-amber-400 border-amber-500 text-slate-950 font-black shadow-amber-200/50"
                              : "bg-white hover:bg-slate-50 border-slate-200 text-slate-800"
                          }`}
                        >
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                              isFinal
                                ? "bg-slate-900 text-amber-300"
                                : "bg-[#0a4b8f] text-white"
                            }`}
                          >
                            {idx + 1}
                          </div>
                          <div className="leading-tight">
                            <div className="text-xs sm:text-[13px] font-extrabold tracking-tight">
                              {tx(stage.name)}
                            </div>
                            <div
                              className={`text-[10px] hidden md:block mt-0.5 ${
                                isFinal
                                  ? "text-slate-800 font-bold"
                                  : "text-slate-500"
                              }`}
                            >
                              {tx(stage.role)}
                            </div>
                          </div>
                        </div>

                        {idx < WORKFLOW_STAGES.length - 1 && (
                          <span className="text-amber-500 font-black text-lg px-0.5 select-none shrink-0">
                            ›
                          </span>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            </Card>

            {/* Process Steps Section with Tabs */}
            <Card
              title={bi("प्रक्रिया के चरण", "Process Steps")}
              headerRight={
                <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setActiveStepTab("delivery")}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-black transition-all ${
                      activeStepTab === "delivery"
                        ? "bg-[#1f4d3a] text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {tx(
                      bi(
                        "Delivery Management (ऑर्डर प्रवाह)",
                        "Delivery Management",
                      ),
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveStepTab("supply")}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-black transition-all ${
                      activeStepTab === "supply"
                        ? "bg-[#1f4d3a] text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {tx(
                      bi(
                        "Material Supply (सामग्री आपूर्ति)",
                        "Material Supply",
                      ),
                    )}
                  </button>
                </div>
              }
            >
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <p className="text-xs sm:text-sm text-slate-500 font-medium">
                    {activeStepTab === "delivery"
                      ? tx(
                          bi(
                            "ऑर्डर स्वीकृति, वेंडर आमंत्रण, सत्यापन एवं वितरण प्रक्रिया के 8 चरण:",
                            "8 stages of order approval, vendor manifest, verification, and distribution:",
                          ),
                        )
                      : tx(
                          bi(
                            "सामग्री उत्पादन, प्रेषण, गुणवत्ता परीक्षण एवं वितरण के 8 चरण:",
                            "8 stages of material manufacturing, dispatch, testing, and delivery:",
                          ),
                        )}
                  </p>
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 w-fit">
                    {steps.length} {tx(bi("चरण उपलब्ध", "Stages Defined"))}
                  </span>
                </div>

                {/* Vertical Chain Steps */}
                <ol className="relative border-l-2 border-[#cfd9d2] ml-4 sm:ml-6 my-4 space-y-5">
                  {steps.map((step) => {
                    return (
                      <li
                        key={step.stepNumber}
                        className="relative pl-7 sm:pl-9 group"
                      >
                        {/* Numbered circular bullet */}
                        <span className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full flex items-center justify-center text-xs font-black bg-[#1f4d3a] text-white shadow-xs">
                          {step.stepNumber}
                        </span>

                        {/* Step Card Box */}
                        <div className="p-4 rounded-xl border bg-white border-slate-200 shadow-xs hover:border-slate-300 transition-all">
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-black border ${
                                ACTOR_BADGE_STYLE[step.actorCode]
                              }`}
                            >
                              {tx(step.actor)}
                            </span>
                            <span className="text-[11px] text-slate-400 font-semibold">
                              {tx(
                                bi(
                                  `चरण ${step.stepNumber}`,
                                  `Step ${step.stepNumber}`,
                                ),
                              )}
                            </span>
                          </div>

                          <p className="text-sm sm:text-[15px] font-bold text-slate-800 leading-snug">
                            {tx(step.description)}
                          </p>

                          {step.actionDetail && (
                            <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-start gap-1.5 text-xs text-slate-600">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                              <span>{tx(step.actionDetail)}</span>
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </Card>

            {/* Required Features Section */}
            <Card
              title={bi(
                "आवश्यक फीचर्स (प्रस्तावित 10 फीचर)",
                "Required System Features",
              )}
              headerRight={
                <div className="relative w-48 sm:w-64">
                  <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder={tx(bi("फीचर खोजें...", "Search features..."))}
                    value={featureSearch}
                    onChange={(e) => setFeatureSearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  />
                </div>
              }
            >
              <div className="space-y-3">
                <p className="text-xs sm:text-sm text-slate-600">
                  {tx(
                    bi(
                      "प्रस्तावित सिस्टम में शामिल होने वाले 10 प्रमुख फीचर्स एवं उनकी परिचालन स्थिति:",
                      "10 core features integrated in the proposed system with operational scope:",
                    ),
                  )}
                </p>

                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
                    <thead className="bg-[#dcebe2] text-[#1f4d3a] font-extrabold">
                      <tr>
                        <th scope="col" className="px-4 py-3 w-16 text-center">
                          {tx(bi("क्र.", "S.No."))}
                        </th>
                        <th scope="col" className="px-4 py-3">
                          {tx(bi("फीचर", "Feature"))}
                        </th>
                        <th scope="col" className="px-4 py-3">
                          {tx(bi("विवरण", "Description"))}
                        </th>
                        <th scope="col" className="px-4 py-3">
                          {tx(bi("श्रेणी", "Category"))}
                        </th>
                        <th scope="col" className="px-4 py-3 text-center">
                          {tx(bi("स्थिति", "Status"))}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {filteredFeatures.map((feat) => {
                        const statusTone: Tone =
                          feat.status === "core"
                            ? "ok"
                            : feat.status === "active"
                              ? "info"
                              : "neutral";
                        const statusLabel =
                          feat.status === "core"
                            ? bi("अनिवार्य (Core)", "Core")
                            : feat.status === "active"
                              ? bi("सक्रिय (Active)", "Active")
                              : bi("नियोजित (Planned)", "Planned");

                        return (
                          <tr
                            key={feat.id}
                            className="hover:bg-slate-50/80 transition-colors"
                          >
                            <td className="px-4 py-3 font-bold text-center text-slate-500">
                              {feat.id}
                            </td>
                            <td className="px-4 py-3 font-black text-slate-900 whitespace-nowrap">
                              {tx(feat.title)}
                            </td>
                            <td className="px-4 py-3 text-slate-700">
                              {tx(feat.description)}
                            </td>
                            <td className="px-4 py-3">
                              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                                {tx(feat.category)}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-center">
                              <Badge tone={statusTone} text={statusLabel} />
                            </td>
                          </tr>
                        );
                      })}
                      {filteredFeatures.length === 0 && (
                        <tr>
                          <td
                            colSpan={5}
                            className="text-center py-6 text-slate-400"
                          >
                            {tx(
                              bi("कोई फीचर नहीं मिला।", "No features found."),
                            )}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </Card>

            {/* Important Advice / Recommendations Section */}
            <div className="bg-[#fbefcf] border-l-4 border-[#e0a82e] rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-[#e0a82e] text-slate-950 rounded-lg">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <h2 className="text-base sm:text-lg font-black text-slate-900">
                  {tx(
                    bi(
                      "महत्वपूर्ण सुझाव (Key Architectural Rule)",
                      "Important Recommendation",
                    ),
                  )}
                </h2>
              </div>

              <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                {tx(
                  bi(
                    "इस मॉड्यूल में Order Status और Material Delivery Status अलग-अलग रखे जाने चाहिए, ताकि यह स्पष्ट रहे कि किसान का ऑर्डर स्वीकृत हुआ है या सामग्री वेंडर द्वारा भेजी गई है, MP Agro को प्राप्त हुई है अथवा किसान को वितरित हो चुकी है:",
                    "In this module, Order Status and Material Delivery Status should be tracked separately to distinguish between administrative order approval and physical material custody/delivery:",
                  ),
                )}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {STATUS_RECOMMENDATIONS.map((stat, i) => (
                  <div
                    key={i}
                    className="bg-white/95 rounded-xl border border-amber-200 p-4 shadow-xs"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          stat.type === "order"
                            ? "bg-[#0a4b8f]"
                            : "bg-emerald-600"
                        }`}
                      />
                      <h3 className="font-extrabold text-sm text-slate-900">
                        {tx(stat.title)}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-slate-800 mb-1.5">
                      {tx(stat.description)}
                    </p>
                    <p className="text-xs text-slate-500 leading-relaxed mb-3">
                      {tx(stat.meaning)}
                    </p>
                    <div className="bg-slate-50 rounded-lg px-2.5 py-1.5 border border-slate-200 flex items-center justify-between text-xs">
                      <span className="text-slate-400 font-bold">
                        {tx(bi("मान:", "Values:"))}
                      </span>
                      <span className="font-bold text-slate-700">
                        {tx(stat.example)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-800">
                <span className="text-emerald-700">✓</span>
                <span>
                  {tx(
                    bi(
                      "इससे संपूर्ण प्रक्रिया की पारदर्शिता एवं जवाबदेही सुनिश्चित होगी।",
                      "This ensures complete transparency and accountability throughout the delivery cycle.",
                    ),
                  )}
                </span>
              </div>
            </div>
          </>
        )}

        {/* SECTION B: INTERACTIVE MOCK PROTOTYPE (Live Example of the 8 Process Steps in Action) */}
        {(activeView === "all" || activeView === "demo") && (
          <Card
            title={bi(
              "प्रोटोटाइप लाइव डेमो: किसानवार सामग्री डिलीवरी ट्रैकर",
              "Live Mock Prototype: Farmer Order Tracker",
            )}
            headerRight={
              <span className="px-2.5 py-1 rounded-full text-xs font-black bg-emerald-100 text-emerald-800 border border-emerald-300">
                {tx(
                  bi(
                    "प्रक्रिया के 8 चरणों का लाइव उदाहरण",
                    "8 Process Steps Live Demo",
                  ),
                )}
              </span>
            }
          >
            <div className="space-y-5">
              <p className="text-xs sm:text-sm text-slate-600">
                {tx(
                  bi(
                    "नीचे दिए गए किसी भी कृषक ऑर्डर पर क्लिक करके देखें कि सिस्टम प्रक्रिया के 8 चरणों को और ऑर्डर बनाम डिलीवरी स्टेटस को किस प्रकार ट्रैक करता है:",
                    "Click on any farmer order below to preview how the 8 process steps track order status vs physical delivery status in real-time:",
                  ),
                )}
              </p>

              {/* Farmer Order Selector Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                {MOCK_ORDERS.map((order) => {
                  const isSelected =
                    selectedMockOrder.orderId === order.orderId;
                  return (
                    <div
                      key={order.orderId}
                      onClick={() => setSelectedMockOrder(order)}
                      className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? "bg-sky-50/80 border-[#0a4b8f] ring-2 ring-sky-200 shadow-sm"
                          : "bg-white hover:bg-slate-50 border-slate-200"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                        <span className="font-mono font-bold text-[#0a4b8f]">
                          {order.orderId}
                        </span>
                        <span className="font-semibold">
                          {order.lastUpdated}
                        </span>
                      </div>
                      <div className="font-black text-sm text-slate-900 flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        <span>{tx(order.farmerName)}</span>
                      </div>
                      <div className="text-xs text-slate-600 font-semibold mt-1">
                        {tx(order.district)} • {tx(order.block)}
                      </div>
                      <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                        {tx(order.material)}
                      </div>

                      <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                          {tx(
                            bi(
                              `चरण ${order.currentStep} / 8`,
                              `Step ${order.currentStep} of 8`,
                            ),
                          )}
                        </span>
                        <span className="text-xs font-bold text-emerald-700">
                          {order.currentStep === 8
                            ? "✓ Delivered"
                            : "In Transit ›"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Selected Order Detailed Progress Panel */}
              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-200 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-black text-slate-900">
                        {tx(selectedMockOrder.farmerName)}
                      </h4>
                      <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-white border border-slate-300 font-bold text-slate-700">
                        {selectedMockOrder.orderId}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 font-semibold mt-0.5">
                      {tx(selectedMockOrder.village)},{" "}
                      {tx(selectedMockOrder.block)},{" "}
                      {tx(selectedMockOrder.district)} |{" "}
                      {tx(bi("आपूर्तिकर्ता:", "Supplier:"))}{" "}
                      {tx(selectedMockOrder.vendor)}
                    </p>
                  </div>

                  {/* Decoupled Status Display */}
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="bg-white px-3 py-1.5 rounded-xl border border-slate-200">
                      <div className="text-[10px] uppercase font-bold text-slate-400">
                        {tx(bi("Order Status", "Order Status"))}
                      </div>
                      <div className="text-xs font-black text-[#0a4b8f]">
                        {tx(selectedMockOrder.orderStatus)}
                      </div>
                    </div>
                    <div className="bg-white px-3 py-1.5 rounded-xl border border-slate-200">
                      <div className="text-[10px] uppercase font-bold text-slate-400">
                        {tx(
                          bi(
                            "Material Delivery Status",
                            "Material Delivery Status",
                          ),
                        )}
                      </div>
                      <div className="text-xs font-black text-emerald-700">
                        {tx(selectedMockOrder.deliveryStatus)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 8-Step Progress Chain Visualization for Selected Order */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-800">
                      {tx(
                        bi(
                          "ऑर्डर एवं सामग्री वितरण के 8 चरण (Live Progress):",
                          "8-Stage Delivery Progress:",
                        ),
                      )}
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      {tx(
                        bi(
                          `वर्तमान स्थिति: चरण ${selectedMockOrder.currentStep} पर प्रक्रियाधीन`,
                          `Currently at Stage ${selectedMockOrder.currentStep}`,
                        ),
                      )}
                      :{" "}
                      {tx(
                        DELIVERY_MANAGEMENT_STEPS[
                          selectedMockOrder.currentStep - 1
                        ].actor,
                      )}
                    </span>
                  </div>

                  {/* Horizontal Stage Stepper */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
                    {DELIVERY_MANAGEMENT_STEPS.map((step) => {
                      const isPast =
                        step.stepNumber < selectedMockOrder.currentStep;
                      const isCurrent =
                        step.stepNumber === selectedMockOrder.currentStep;

                      let stepBoxClass =
                        "bg-white border-slate-200 text-slate-400";
                      let badgeClass = "bg-slate-200 text-slate-600";

                      if (isPast) {
                        stepBoxClass =
                          "bg-emerald-50/80 border-emerald-300 text-emerald-900";
                        badgeClass = "bg-emerald-600 text-white";
                      } else if (isCurrent) {
                        stepBoxClass =
                          "bg-amber-100 border-amber-400 text-amber-950 ring-2 ring-amber-300 shadow-xs font-black";
                        badgeClass = "bg-amber-500 text-slate-950 font-black";
                      }

                      return (
                        <div
                          key={step.stepNumber}
                          className={`p-2.5 rounded-xl border flex flex-col justify-between transition-all ${stepBoxClass}`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span
                              className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 ${badgeClass}`}
                            >
                              {isPast ? "✓" : step.stepNumber}
                            </span>
                            <span className="text-[10px] font-bold">
                              {isCurrent
                                ? tx(bi("सक्रिय", "Now"))
                                : isPast
                                  ? tx(bi("पूर्ण", "Done"))
                                  : tx(bi("शेष", "Pending"))}
                            </span>
                          </div>
                          <div className="text-[11px] font-extrabold line-clamp-2 leading-tight">
                            {tx(step.actor)}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Active Step Explanation */}
                  <div className="bg-white p-3.5 rounded-xl border border-slate-200 flex items-start gap-3 mt-2">
                    <div className="p-2 bg-amber-100 text-amber-900 rounded-lg shrink-0 mt-0.5">
                      <Package className="w-4 h-4" />
                    </div>
                    <div className="text-xs space-y-1">
                      <div className="font-black text-slate-900">
                        {tx(
                          bi(
                            "वर्तमान चरण विवरण (Stage Detail):",
                            "Current Stage Action:",
                          ),
                        )}{" "}
                        {tx(
                          DELIVERY_MANAGEMENT_STEPS[
                            selectedMockOrder.currentStep - 1
                          ].description,
                        )}
                      </div>
                      <div className="text-slate-600 font-semibold">
                        {tx(
                          DELIVERY_MANAGEMENT_STEPS[
                            selectedMockOrder.currentStep - 1
                          ].actionDetail,
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default DeliveryManagementPage;
