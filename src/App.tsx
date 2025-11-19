import React, { useState, useEffect, useCallback } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Button } from "./components/ui/button";
import { Switch } from "./components/ui/switch";
import { Label } from "./components/ui/label";
import PropertyDetails from "./components/PropertyDetails";
import FloorDetails from "./components/FloorDetails";
import TaxDetails from "./components/TaxDetails";
import ApartmentDetails from "./components/ApartmentDetails";
import DualMethodTaxComparison from "./components/DualMethodTaxComparison";
import PropertyMediaPanel from "./components/PropertyMediaPanel";
import PropertyOwnerDialog from "./components/PropertyOwnerDialog";
import MasterDashboardHeader from "./components/MasterDashboardHeader";
import Sidebar from "./components/Sidebar";
import BottomActionBar from "./components/BottomActionBar";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import {
  comparePropertyData,
  splitAreaIncreases,
  type ComparisonResult,
  type ChangeHistoryEntry,
} from "./utils/reassessmentComparison";
import ChangeHistoryDialog from "./components/ChangeHistoryDialog";
import { TooltipProvider } from "./components/ui/tooltip";
import { WelcomeLanding } from "./components/WelcomeLanding";
import { AssetSearch } from "./components/AssetSearch";
import { DocumentsSection } from "./components/DocumentsSection";

export default function App() {
  // Navigation state: 'welcome' | 'asset-search' | 'main-app'
  const [currentScreen, setCurrentScreen] = useState<'welcome' | 'asset-search' | 'main-app'>('asset-search');
  const [assetSearchData, setAssetSearchData] = useState<any>(null);

  // Shared language state for Society Details and KYC Details (default: marathi)
  const [sharedLanguage, setSharedLanguage] = useState<
    "english" | "marathi"
  >("marathi");

  const [floorRateableTotal, setFloorRateableTotal] =
    useState<number>(0);
  const [floorCapitalTotal, setFloorCapitalTotal] =
    useState<number>(0);
  const [
    floorReassessmentRateableTotal,
    setFloorReassessmentRateableTotal,
  ] = useState<number>(0);
  const [
    floorReassessmentCapitalTotal,
    setFloorReassessmentCapitalTotal,
  ] = useState<number>(0);

  const [taxRateableTotal, setTaxRateableTotal] =
    useState<number>(0);
  const [taxCapitalTotal, setTaxCapitalTotal] =
    useState<number>(0);
  const [
    taxReassessmentRateableTotal,
    setTaxReassessmentRateableTotal,
  ] = useState<number>(0);
  const [
    taxReassessmentCapitalTotal,
    setTaxReassessmentCapitalTotal,
  ] = useState<number>(0);

  // Reassessment: Old Area RV and New Area RV (for increased area only)
  const [oldAreaRV, setOldAreaRV] = useState<number>(0);
  const [newAreaRV, setNewAreaRV] = useState<number>(0);
  const [oldAreaTax, setOldAreaTax] = useState<number>(0);
  const [newAreaTax, setNewAreaTax] = useState<number>(0);

  // Old details additional fields
  const [oldDetailsUse, setOldDetailsUse] =
    useState<string>("Residential");
  const [oldDetailsConType, setOldDetailsConType] =
    useState<string>("RCC");
  const [oldDetailsTotalSqFt, setOldDetailsTotalSqFt] =
    useState<number>(0);

  // Calculate totals for reassessment (Old RV + New Area RV only)
  const reassessmentTotalRV = oldAreaRV + newAreaRV;
  const reassessmentTotalTax = oldAreaTax + newAreaTax;

  // Dual method totals
  const [dualMethodRateableTotal, setDualMethodRateableTotal] =
    useState<number>(0);
  const [dualMethodCapitalTotal, setDualMethodCapitalTotal] =
    useState<number>(0);
  const [dualMethodRateableTax, setDualMethodRateableTax] =
    useState<number>(0);
  const [dualMethodCapitalTax, setDualMethodCapitalTax] =
    useState<number>(0);

  // Dual method split totals (residential vs commercial)
  const [
    dualMethodRateableResidential,
    setDualMethodRateableResidential,
  ] = useState<number>(0);
  const [
    dualMethodRateableCommercial,
    setDualMethodRateableCommercial,
  ] = useState<number>(0);
  const [
    dualMethodCapitalResidential,
    setDualMethodCapitalResidential,
  ] = useState<number>(0);
  const [
    dualMethodCapitalCommercial,
    setDualMethodCapitalCommercial,
  ] = useState<number>(0);

  // Shared floor data for Dual Method (so both rateable and capital use same base data)
  const [
    dualMethodSharedFloorData,
    setDualMethodSharedFloorData,
  ] = useState<any[] | null>(null);

  // Reassessment split totals (residential vs commercial)
  const [
    reassessmentRateableResidential,
    setReassessmentRateableResidential,
  ] = useState<number>(0);
  const [
    reassessmentRateableCommercial,
    setReassessmentRateableCommercial,
  ] = useState<number>(0);
  const [
    reassessmentCapitalResidential,
    setReassessmentCapitalResidential,
  ] = useState<number>(0);
  const [
    reassessmentCapitalCommercial,
    setReassessmentCapitalCommercial,
  ] = useState<number>(0);

  // Shared floor data for Reassessment (so both rateable and capital use same base data)
  const [
    reassessmentSharedFloorData,
    setReassessmentSharedFloorData,
  ] = useState<any[] | null>(null);

  // Reassessment Comparison State - ROW BY ROW
  const [baselinePropertyData, setBaselinePropertyData] =
    useState<any[] | null>(null);
  const [currentPropertyData, setCurrentPropertyData] =
    useState<any[] | null>(null);
  const [reassessmentComparison, setReassessmentComparison] =
    useState<ComparisonResult | null>(null);

  // Filtered datasets for Old Area and New Area sections
  const [oldAreaFilteredData, setOldAreaFilteredData] =
    useState<any[]>([]);
  const [newAreaFilteredData, setNewAreaFilteredData] =
    useState<any[]>([]);

  // NEW: Rateable section data tracking (source of truth)
  const [rateableFloorData, setRateableFloorData] = useState<
    any[] | null
  >(null);
  const [rateableDataCaptured, setRateableDataCaptured] =
    useState(false);

  // NEW: Enhanced Reassessment Features
  const [enableAreaSplitting, setEnableAreaSplitting] =
    useState(false); // Show only area increase
  const [changeHistory, setChangeHistory] = useState<
    ChangeHistoryEntry[]
  >([]); // Track all changes
  const [baselineHistory, setBaselineHistory] = useState<
    any[][]
  >([]); // Store multiple baselines for undo
  const [changeHistoryDialogOpen, setChangeHistoryDialogOpen] =
    useState(false);

  // Run comparison whenever Rateable data changes
  useEffect(() => {
    if (rateableFloorData && rateableFloorData.length > 0) {
      // If baseline not set yet, capture current Rateable data as baseline
      if (!baselinePropertyData) {
        setBaselinePropertyData([...rateableFloorData]);
        setOldAreaFilteredData([...rateableFloorData]);
        setNewAreaFilteredData([]);
        setRateableDataCaptured(true);
        console.log(
          "Baseline captured from Rateable section:",
          rateableFloorData,
        );
      } else {
        // Run comparison between baseline and current Rateable data
        const comparison = comparePropertyData(
          baselinePropertyData,
          rateableFloorData,
        );
        setReassessmentComparison(comparison);

        // Update filtered datasets for each section
        setOldAreaFilteredData(comparison.oldAreaRecords);
        setNewAreaFilteredData(comparison.newAreaRecords);

        console.log(
          "Reassessment Comparison (Rateable → Reassessment):",
          {
            changeType: comparison.changeType,
            oldAreaRecords: comparison.oldAreaRecords.length,
            newAreaRecords: comparison.newAreaRecords.length,
            comparison,
          },
        );
      }
    }
  }, [rateableFloorData]);

  // LEGACY: Keep existing reassessmentSharedFloorData comparison for manual entry
  // Run comparison whenever current data changes
  useEffect(() => {
    if (reassessmentSharedFloorData) {
      setCurrentPropertyData(reassessmentSharedFloorData);

      // If we have baseline data, run comparison
      if (baselinePropertyData) {
        const comparison = comparePropertyData(
          baselinePropertyData,
          reassessmentSharedFloorData,
        );
        setReassessmentComparison(comparison);

        // Update filtered datasets for each section
        setOldAreaFilteredData(comparison.oldAreaRecords);
        setNewAreaFilteredData(comparison.newAreaRecords);

        console.log("Reassessment Comparison (Row by Row):", {
          changeType: comparison.changeType,
          oldAreaRecords: comparison.oldAreaRecords.length,
          newAreaRecords: comparison.newAreaRecords.length,
          comparison,
        });
      } else {
        // First time: set current data as baseline
        setBaselinePropertyData(reassessmentSharedFloorData);
        setOldAreaFilteredData(reassessmentSharedFloorData);
        setNewAreaFilteredData([]);
      }
    }
  }, [reassessmentSharedFloorData, baselinePropertyData]);

  // Main tab state (rateable/capital/dualmethod/reassessment/renterdetails/apartment)
  const [mainTab, setMainTab] = useState<string>("rateable");

  // Dual Method floor details visibility
  const [
    showDualMethodFloorDetails,
    setShowDualMethodFloorDetails,
  ] = useState(false);

  // Property Details tab control - set to societydetails when apartment is selected
  const propertyDetailsActiveTab =
    mainTab === "apartment" ? "societydetails" : undefined;

  // Selected apartment property for linking to Rateable/Capital/Dual Method
  const [
    selectedApartmentProperty,
    setSelectedApartmentProperty,
  ] = useState<any>(null);

  // Property Owner Dialog state
  const [ownerDialogOpen, setOwnerDialogOpen] = useState(false);
  const [ownerDialogProperty, setOwnerDialogProperty] =
    useState<any>(null);
  const [allDialogProperties, setAllDialogProperties] =
    useState<any[]>([]);
  const [dialogPropertyIndex, setDialogPropertyIndex] =
    useState<number>(0);

  // Image hover preview state
  const [hoveredImage, setHoveredImage] = useState<{
    src: string;
    title: string;
  } | null>(null);

  // Sidebar state
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [activeSidebarItem, setActiveSidebarItem] =
    useState("auto-qc");

  // Property identification fields (synced with PropertyDetails)
  const [wardNo, setWardNo] = useState<string>("15");
  const [propertyNo, setPropertyNo] =
    useState<string>("2024/1234");
  const [partitionNo, setPartitionNo] = useState<string>("A1");
  const [propertyHolderName, setPropertyHolderName] =
    useState<string>("Rajesh Kumar Sharma");
  const [
    propertyHolderNameMarathi,
    setPropertyHolderNameMarathi,
  ] = useState<string>("राजेश कुमार शर्मा");

  // Handler for when an apartment row is clicked - Opens dialog
  const handleApartmentRowClick = useCallback(
    (
      propertyData: any,
      allProperties: any[],
      index: number,
    ) => {
      setOwnerDialogProperty(propertyData);
      setAllDialogProperties(allProperties);
      setDialogPropertyIndex(index);
      setOwnerDialogOpen(true);
    },
    [],
  );

  // Handler for image hover
  const handleImageHover = useCallback(
    (src: string, title: string) => {
      setHoveredImage({ src, title });
    },
    [],
  );

  const handleImageLeave = useCallback(() => {
    setHoveredImage(null);
  }, []);

  // Bottom action bar handlers
  const handleRefreshTaxes = useCallback(() => {
    console.log("Refreshing taxes...");
    // Implement tax refresh logic
  }, []);

  const handleSaveLastRow = useCallback(() => {
    console.log("Saving last row...");
    // Implement save last row logic
  }, []);

  // Handle navigation from Welcome to Asset Search
  const handleEnterAssetSearch = () => {
    setCurrentScreen('asset-search');
  };

  // Handle search completion and navigate to main app
  const handleAssetSearchComplete = (searchData: any) => {
    setAssetSearchData(searchData);
    setCurrentScreen('main-app');
    console.log("Asset search completed with data:", searchData);
  };

  // Conditional screen rendering
  if (currentScreen === 'welcome') {
    return <WelcomeLanding onEnter={handleEnterAssetSearch} />;
  }

  if (currentScreen === 'asset-search') {
    return <AssetSearch onSearch={handleAssetSearchComplete} />;
  }

  // Main Floor Management App (currentScreen === 'main-app')
  return (
    <TooltipProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100">
        {/* Header */}
        <MasterDashboardHeader onBack={() => setCurrentScreen('asset-search')} />

        {/* Sidebar */}
        <Sidebar
          activeItem={activeSidebarItem}
          onItemSelect={setActiveSidebarItem}
          onExpandChange={setSidebarExpanded}
        />

      {/* Image Hover Preview Overlay */}
      {hoveredImage && (
        <div className="fixed right-60 top-[100px] bottom-16 left-8 z-[9999] pointer-events-none">
          <div className="h-full flex items-center justify-end p-4">
            <div className="relative max-w-2xl max-h-full border-6 border-blue-600 rounded-lg shadow-2xl overflow-hidden bg-white animate-in fade-in zoom-in-95 duration-200">
              <ImageWithFallback
                src={hoveredImage.src}
                alt="Preview"
                className="max-w-full max-h-[calc(100vh-300px)] w-auto object-contain"
              />
              {/* Image Title */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-3 pointer-events-none">
                <p className="text-white text-xs">
                  {hoveredImage.title}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Container - Two Column Layout */}
      <div
        className={`pt-[84px] pb-4 px-2 flex gap-2 transition-all duration-300 ${
          sidebarExpanded ? "ml-[230px]" : "ml-[70px]"
        }`}
      >
        {/* Left Column - Main Content */}
        <div className="flex-1 space-y-0 overflow-auto">
          {/* Property Details Section */}
          <PropertyDetails
            forceActiveTab={propertyDetailsActiveTab}
            sharedLanguage={sharedLanguage}
            onPropertyHolderNameChange={(
              englishName,
              marathiName,
            ) => {
              setPropertyHolderName(englishName);
              setPropertyHolderNameMarathi(marathiName);
            }}
          />
          {/* Top Level Tabs */}
          <Tabs
            value={mainTab}
            className="w-full"
            onValueChange={setMainTab}
          >
            <div className="bg-white rounded shadow-lg border border-indigo-100 overflow-hidden mb-0.5">
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-indigo-100 px-0.5 py-0.5 bg-[rgba(118,102,102,0)]">
                <div className="flex items-end justify-between gap-2 mb-1">
                  {/* Tabs on Left */}
                  <TabsList className="bg-white/80 backdrop-blur-sm border border-indigo-200 shadow-md h-8">
                    
                    <TabsTrigger
                      value="capital"
                      className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white transition-all duration-200 px-2 py-1 text-sm"
                    >
                      Capital
                    </TabsTrigger>
                    <TabsTrigger
                      value="dualmethod"
                      className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-600 data-[state=active]:to-red-600 data-[state=active]:text-white transition-all duration-200 px-2 py-1 text-sm"
                    >
                      Dual Method
                    </TabsTrigger>
                    <TabsTrigger
                      value="reassessment"
                      className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-600 data-[state=active]:to-teal-600 data-[state=active]:text-white transition-all duration-200 px-2 py-1 text-sm"
                    >
                      Reassessment
                    </TabsTrigger>
                   
                  </TabsList>
                </div>
              </div>
            </div>

            {/* Rateable Content */}
            <TabsContent
              value="rateable"
              className="mt-0 space-y-0.5"
            >
              {/* Floor Management Section */}
              <div className="bg-white rounded shadow-lg border border-indigo-100 overflow-hidden">
                <div className="p-0.5">
                  <FloorDetails
                    valueType="rateable"
                    onTotalChange={setFloorRateableTotal}
                    apartmentProperty={
                      selectedApartmentProperty
                    }
                    onDataChange={setRateableFloorData}
                    sharedLanguage={sharedLanguage}
                  />
                </div>
              </div>

              {/* Tax Details Section */}
              <div className="bg-white rounded shadow-lg border border-indigo-100 overflow-hidden">
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-indigo-100 px-0.5 py-0.5">
                  <div className="flex items-center justify-between gap-0.5">
                    <h3 className="text-indigo-700 text-xs">
                      Tax Details
                    </h3>

                    <div className="flex items-center gap-0.5">
                      <div className="bg-gradient-to-r from-sky-100 font-semibold to-blue-100 text-blue-700 border border-blue-500 px-1.5 py-0.5 rounded shadow-sm text-sm">
                        <span className="opacity-70 ">
                          Old Total RV :-{" "}
                        </span>
                        <span>
                          {oldAreaRV.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r font-semibold from-sky-100 to-blue-100 text-blue-700 border border-blue-500 px-1.5 py-0.5 rounded shadow-sm text-sm">
                        <span className="opacity-70 ">
                          Old Total Tax :-{" "}
                        </span>
                        <span>
                          {oldAreaTax.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r font-semibold from-violet-100 to-purple-100 text-violet-700 border border-violet-500 px-1.5 py-0.5 rounded shadow-sm text-sm">
                        <span className="opacity-70">
                          Total RV :-{" "}
                        </span>
                        <span>
                          {floorRateableTotal.toLocaleString(
                            "en-IN",
                          )}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r font-semibold from-violet-100 to-purple-100 text-violet-700 border border-violet-500 px-1.5 py-0.5 rounded shadow-sm text-sm">
                        <span className="opacity-70">
                          Total Tax :-{" "}
                        </span>
                        <span>
                          {taxRateableTotal.toLocaleString(
                            "en-IN",
                          )}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r font-semibold from-rose-100 to-pink-100 text-rose-700 border-rose-500 border px-1.5 py-0.5 rounded shadow-sm text-sm">
                        <span className="opacity-70">
                          Reassessment RV :-{" "}
                        </span>
                        <span>
                          {floorReassessmentRateableTotal.toLocaleString(
                            "en-IN",
                          )}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r font-semibold from-rose-100 to-pink-100 text-rose-700 border-rose-500 border px-1.5 py-0.5 rounded shadow-sm text-sm">
                        <span className="opacity-70">
                          Reassess Total Tax :-{" "}
                        </span>
                        <span>
                          {taxReassessmentRateableTotal.toLocaleString(
                            "en-IN",
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-0.5">
                  <TaxDetails
                    valueType="rateable"
                    onTotalChange={setTaxRateableTotal}
                    baseValue={floorRateableTotal}
                  />
                </div>

                {/* Documents Section */}
                <DocumentsSection />
              </div>
            </TabsContent>

            {/* Capital Content */}
            <TabsContent
              value="capital"
              className="mt-0 mb-0 space-y-0.5"
            >
              {/* Floor Management Section */}
              <div className="bg-white rounded shadow-lg border border-purple-100 overflow-hidden">
                <div className="p-0.5">
                  <FloorDetails
                    valueType="capital"
                    onTotalChange={setFloorCapitalTotal}
                    sharedLanguage={sharedLanguage}
                  />
                </div>
              </div>

              {/* Tax Details Section */}
              <div className="bg-white rounded shadow-lg border border-purple-100 overflow-hidden mb-0">
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-purple-100 px-0.5 py-0.5">
                  <div className="flex items-center justify-between gap-0.5">
                    <h3 className="text-purple-700 text-xs">
                      Tax Details
                    </h3>

                    <div className="flex items-center gap-0.5">
                      <div className="bg-gradient-to-r from-sky-100 font-semibold to-blue-100 text-blue-700 border border-blue-500 px-1.5 py-0.5 rounded shadow-sm text-sm">
                        <span className="opacity-70">
                          Old Total CV :-{" "}
                        </span>
                        <span>
                          {oldAreaRV.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r from-sky-100 font-semibold to-blue-100 text-blue-700 border border-blue-500 px-1.5 py-0.5 rounded shadow-sm text-sm">
                        <span className="opacity-70">
                          Old Total Tax :-{" "}
                        </span>
                        <span>
                          {oldAreaTax.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r font-semibold from-violet-100 to-purple-100 text-violet-700 border border-violet-500 px-1.5 py-0.5 rounded shadow-sm text-sm">
                        <span className="opacity-70">
                          Total CV :-{" "}
                        </span>
                        <span>
                          {floorCapitalTotal.toLocaleString(
                            "en-IN",
                          )}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r font-semibold from-violet-100 to-purple-100 text-violet-700 border border-violet-500 px-1.5 py-0.5 rounded shadow-sm text-sm">
                        <span className="opacity-70">
                          Total Tax :-{" "}
                        </span>
                        <span>
                          {taxCapitalTotal.toLocaleString(
                            "en-IN",
                          )}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r font-semibold from-rose-100 to-pink-100 text-rose-700 border-rose-500 border px-1.5 py-0.5 rounded shadow-sm text-sm">
                        <span className="opacity-70">
                          Reassess CV :-{" "}
                        </span>
                        <span>
                          {floorReassessmentCapitalTotal.toLocaleString(
                            "en-IN",
                          )}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r font-semibold from-rose-100 to-pink-100 text-rose-700 border-rose-500 border px-1.5 py-0.5 rounded shadow-sm text-sm">
                        <span className="opacity-70">
                          Reassess Total Tax :-{" "}
                        </span>
                        <span>
                          {taxReassessmentCapitalTotal.toLocaleString(
                            "en-IN",
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pb-0">
                  <TaxDetails
                    valueType="capital"
                    onTotalChange={setTaxCapitalTotal}
                    baseValue={floorCapitalTotal}
                  />
                </div>
              </div>
            </TabsContent>

            {/* Dual Method Content */}
            <TabsContent
              value="dualmethod"
              className="mt-0 space-y-1"
            >
              {/* RV CV Comparison Tax Details Section - Moved to Top */}
              <div className="bg-white rounded-lg shadow-lg border border-slate-200 overflow-hidden">
                <div className="bg-gradient-to-r from-slate-50 to-blue-50 border-b border-slate-200 px-2 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-slate-700 pb-1 text-sm">
                      RV CV Comparison
                    </h3>

                    <div className="flex items-center gap-2 pb-1">
                      <div className="bg-gradient-to-r from-slate-100 to-slate-200 text-slate-800 border border-slate-400 px-3 py-1 rounded shadow-md text-xs font-semibold">
                        <span className="opacity-70">
                          Old RV :-{" "}
                        </span>
                        <span>
                          {dualMethodRateableTotal.toLocaleString(
                            "en-IN",
                          )}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r from-slate-100 to-slate-200 text-slate-800 border border-slate-400 px-3 py-1 rounded shadow-md text-xs font-semibold">
                        <span className="opacity-70">
                          Total Tax :-{" "}
                        </span>
                        <span>
                          {dualMethodRateableTotal.toLocaleString(
                            "en-IN",
                          )}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r from-sky-100 font-semibold to-blue-100 text-blue-700 border border-blue-500 px-3 py-1 rounded shadow-md text-xs">
                        <span className="opacity-70">
                          Total RV :-{" "}
                        </span>
                        <span>
                          {dualMethodRateableTotal.toLocaleString(
                            "en-IN",
                          )}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r from-sky-100 font-semibold to-blue-100 text-blue-700 border border-blue-500 px-3 py-1 rounded shadow-md text-xs">
                        <span className="opacity-70">
                          Total RV Tax :-{" "}
                        </span>
                        <span>
                          {dualMethodRateableTax.toLocaleString(
                            "en-IN",
                          )}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r font-semibold from-violet-100 to-purple-100 text-violet-700 border border-violet-500 px-3 py-1 rounded shadow-md text-xs">
                        <span className="opacity-70">
                          Total CV :-{" "}
                        </span>
                        <span>
                          {dualMethodCapitalTotal.toLocaleString(
                            "en-IN",
                          )}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r font-semibold from-violet-100 to-purple-100 text-violet-700 border border-violet-500 px-3 py-1 rounded shadow-md text-xs">
                        <span className="opacity-70">
                          Total CV Tax :-{" "}
                        </span>
                        <span>
                          {dualMethodCapitalTax.toLocaleString(
                            "en-IN",
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-1">
                  <DualMethodTaxComparison
                    rvBaseValue={dualMethodRateableTotal}
                    cvBaseValue={dualMethodCapitalTotal}
                    rvResidentialValue={
                      dualMethodRateableResidential
                    }
                    rvCommercialValue={
                      dualMethodRateableCommercial
                    }
                    cvResidentialValue={
                      dualMethodCapitalResidential
                    }
                    cvCommercialValue={
                      dualMethodCapitalCommercial
                    }
                    onRvTaxChange={setDualMethodRateableTax}
                    onCvTaxChange={setDualMethodCapitalTax}
                  />
                </div>

                {/* Show Floor Details Button */}
                <div className="p-2 border-t border-slate-200 bg-gradient-to-r from-slate-50 to-blue-50 flex justify-center">
                  <Button
                    onClick={() =>
                      setShowDualMethodFloorDetails(
                        !showDualMethodFloorDetails,
                      )
                    }
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-2 rounded-lg shadow-md transition-all"
                  >
                    {showDualMethodFloorDetails
                      ? "Hide Floor Details"
                      : "Show Floor Details"}
                  </Button>
                </div>
              </div>

              {/* Floor Details Tables - Conditionally Shown */}
              {showDualMethodFloorDetails && (
                <>
                  {/* Rateable Floor Management Section */}
                  <div className="bg-white rounded-lg shadow-lg border border-indigo-100 overflow-hidden">
                    <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-indigo-100 px-2 py-1">
                      <h3 className="text-indigo-700 text-sm">
                        Rateable Method
                      </h3>
                    </div>
                    <div className="p-1">
                      <FloorDetails
                        valueType="rateable"
                        onTotalChange={
                          setDualMethodRateableTotal
                        }
                        onResidentialTotalChange={
                          setDualMethodRateableResidential
                        }
                        onCommercialTotalChange={
                          setDualMethodRateableCommercial
                        }
                        onDataChange={
                          setDualMethodSharedFloorData
                        }
                        sharedLanguage={sharedLanguage}
                      />
                    </div>
                  </div>

                  {/* Capital Floor Management Section */}
                  <div className="bg-white rounded-lg shadow-lg border border-purple-100 overflow-hidden">
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-purple-100 px-2 py-1">
                      <h3 className="text-purple-700 text-sm">
                        Capital Method
                      </h3>
                    </div>
                    <div className="p-1">
                      <FloorDetails
                        valueType="capital"
                        onTotalChange={
                          setDualMethodCapitalTotal
                        }
                        onResidentialTotalChange={
                          setDualMethodCapitalResidential
                        }
                        onCommercialTotalChange={
                          setDualMethodCapitalCommercial
                        }
                        sharedData={dualMethodSharedFloorData}
                        sharedLanguage={sharedLanguage}
                      />
                    </div>
                  </div>
                </>
              )}
            </TabsContent>

            {/* Reassessment Content */}
            <TabsContent
              value="reassessment"
              className="mt-0 space-y-1"
            >
              {/* Data Source Info & Capture Button */}
              <div className="bg-white rounded-lg shadow-md border border-indigo-200 overflow-hidden"></div>

              {/* Enhanced Features: Area Splitting & Change History */}
              {rateableDataCaptured && (
                <div className="bg-white rounded-lg shadow-md border border-purple-200 overflow-hidden">
                  <div className="px-3 py-2 bg-gradient-to-r from-purple-50 to-pink-50">
                    <div className="flex items-center justify-between">
                      {/* Area Splitting Toggle */}
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          <Switch
                            id="area-splitting"
                            checked={enableAreaSplitting}
                            onCheckedChange={(checked) => {
                              setEnableAreaSplitting(checked);
                              // Re-run comparison with area splitting
                              if (
                                reassessmentComparison &&
                                checked &&
                                rateableFloorData &&
                                baselinePropertyData
                              ) {
                                const splitComparison =
                                  splitAreaIncreases(
                                    reassessmentComparison,
                                    baselinePropertyData,
                                    rateableFloorData,
                                  );
                                setReassessmentComparison(
                                  splitComparison,
                                );
                                setOldAreaFilteredData(
                                  splitComparison.oldAreaRecords,
                                );
                                setNewAreaFilteredData(
                                  splitComparison.newAreaRecords,
                                );
                              } else if (!checked) {
                                // Clear filter to show all data
                                setNewAreaFilteredData(null);
                                // Revert to normal comparison
                                if (
                                  reassessmentComparison &&
                                  rateableFloorData &&
                                  baselinePropertyData
                                ) {
                                  const normalComparison =
                                    comparePropertyData(
                                      baselinePropertyData,
                                      rateableFloorData,
                                    );
                                  setReassessmentComparison(
                                    normalComparison,
                                  );
                                }
                              }
                            }}
                            className="data-[state=checked]:bg-green-600"
                          />
                          <Label
                            htmlFor="area-splitting"
                            className="text-xs text-purple-700 cursor-pointer"
                          >
                            Show Only Area Increases
                          </Label>
                          {enableAreaSplitting && (
                            <div className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs border border-green-300">
                              Area Splitting Active
                            </div>
                          )}
                        </div>

                        {reassessmentComparison?.areaIncreases &&
                          reassessmentComparison.areaIncreases
                            .size > 0 && (
                            <div className="text-xs text-gray-600 italic">
                              {
                                reassessmentComparison
                                  .areaIncreases.size
                              }{" "}
                              floor(s) with area increases
                            </div>
                          )}
                      </div>

                      {/* Change History Button */}
                      {/* Removed - View Change History button */}
                    </div>
                  </div>
                </div>
              )}

              {/* Comparison Status Banner */}
              {reassessmentComparison && (
                <div className="bg-white rounded-lg shadow-md border-2 border-emerald-200 overflow-hidden"></div>
              )}

              {/* Rateable Floor Management Section - Old Area (June) */}
              <div
                className={`bg-white rounded-lg shadow-lg border border-emerald-100 overflow-hidden ${
                  reassessmentComparison?.disableOldSection
                    ? "opacity-60"
                    : ""
                }`}
              >
                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-100 px-2 py-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-0.5 rounded shadow-sm text-xs">
                        as per old Record
                      </div>
                      {reassessmentComparison?.disableOldSection && (
                        <div className="bg-gray-500 text-white px-2 py-0.5 rounded text-xs">
                          Reference Only
                        </div>
                      )}
                      <div className="bg-gradient-to-r from-slate-600 to-slate-700 text-white px-2 py-0.5 rounded shadow-sm text-xs">
                        <span className="opacity-70">RV: </span>
                        <span>
                          {oldAreaRV.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r from-slate-600 to-slate-700 text-white px-2 py-0.5 rounded shadow-sm text-xs">
                        <span className="opacity-70">
                          Tax:{" "}
                        </span>
                        <span>
                          {oldAreaTax.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r from-slate-600 to-slate-700 text-white px-2 py-0.5 rounded shadow-sm text-xs">
                        <span className="opacity-70">
                          Use:{" "}
                        </span>
                        <span>{oldDetailsUse}</span>
                      </div>
                      <div className="bg-gradient-to-r from-slate-600 to-slate-700 text-white px-2 py-0.5 rounded shadow-sm text-xs">
                        <span className="opacity-70">
                          Con Type:{" "}
                        </span>
                        <span>{oldDetailsConType}</span>
                      </div>
                      <div className="bg-gradient-to-r from-slate-600 to-slate-700 text-white px-2 py-0.5 rounded shadow-sm text-xs">
                        <span className="opacity-70">
                          Total Sq.ft:{" "}
                        </span>
                        <span>
                          {oldDetailsTotalSqFt.toLocaleString(
                            "en-IN",
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-1">
                  <FloorDetails
                    valueType="rateable"
                    onTotalChange={setOldAreaRV}
                    onResidentialTotalChange={
                      setReassessmentRateableResidential
                    }
                    onCommercialTotalChange={
                      setReassessmentRateableCommercial
                    }
                    onDataChange={
                      setReassessmentSharedFloorData
                    }
                    hideFormSection={true}
                    filteredData={oldAreaFilteredData}
                    showStatusBadges={true}
                    sharedLanguage={sharedLanguage}
                  />
                </div>
              </div>

              {/* Rateable Floor Management Section - New Area */}
              <div className="bg-white rounded-lg shadow-lg border-2 border-blue-400 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b-2 border-blue-300 px-2 py-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-3 py-0.5 rounded shadow-sm text-xs">
                        New Area (Increased Area Only)
                      </div>
                      {reassessmentComparison?.newRecords
                        .length > 0 && (
                        <div className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs border border-blue-300">
                          {
                            reassessmentComparison.newRecords
                              .length
                          }{" "}
                          New Floor(s)
                        </div>
                      )}
                      {reassessmentComparison?.changedRecords
                        .length > 0 && (
                        <div className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded text-xs border border-amber-300">
                          {
                            reassessmentComparison
                              .changedRecords.length
                          }{" "}
                          Modified
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="p-1">
                  <FloorDetails
                    valueType="rateable"
                    onTotalChange={setNewAreaRV}
                    onResidentialTotalChange={
                      setReassessmentCapitalResidential
                    }
                    onCommercialTotalChange={
                      setReassessmentCapitalCommercial
                    }
                    hideFormSection={true}
                    filteredData={newAreaFilteredData}
                    showStatusBadges={true}
                    sharedLanguage={sharedLanguage}
                  />
                </div>
              </div>

              {/* Total Section - Reassessment */}
              <div className="bg-white rounded-lg shadow-lg border border-emerald-200 overflow-hidden">
                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-200 px-2 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-emerald-700 pb-1 text-sm">
                      Total
                    </h3>

                    <div className="flex items-center gap-2 pb-1">
                      <div className="bg-gradient-to-r from-sky-100 font-semibold to-blue-100 text-blue-700 border border-blue-500 px-3 py-1 rounded shadow-md text-xs">
                        <span className="opacity-70">
                          As per Old :-{" "}
                        </span>
                        <span>
                          {oldAreaRV.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r from-sky-100 font-semibold to-blue-100 text-blue-700 border border-blue-500 px-3 py-1 rounded shadow-md text-xs">
                        <span className="opacity-70">
                          As per Old Tax :-{" "}
                        </span>
                        <span>
                          {oldAreaTax.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r font-semibold from-violet-100 to-purple-100 text-violet-700 border border-violet-500 px-3 py-1 rounded shadow-md text-xs">
                        <span className="opacity-70">
                          New Area :-{" "}
                        </span>
                        <span>
                          {newAreaRV.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r font-semibold from-violet-100 to-purple-100 text-violet-700 border border-violet-500 px-3 py-1 rounded shadow-md text-xs">
                        <span className="opacity-70">
                          New Area Tax :-{" "}
                        </span>
                        <span>
                          {newAreaTax.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r font-semibold from-rose-100 to-pink-100 text-rose-700 border-rose-500 border px-3 py-1 rounded shadow-md text-xs">
                        <span className="opacity-70">
                          Total RV :-{" "}
                        </span>
                        <span>
                          {reassessmentTotalRV.toLocaleString(
                            "en-IN",
                          )}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r font-semibold from-rose-100 to-pink-100 text-rose-700 border-rose-500 border px-3 py-1 rounded shadow-md text-xs">
                        <span className="opacity-70">
                          Total Tax :-{" "}
                        </span>
                        <span>
                          {reassessmentTotalTax.toLocaleString(
                            "en-IN",
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-1">
                  <DualMethodTaxComparison
                    rvBaseValue={oldAreaRV}
                    cvBaseValue={newAreaRV}
                    rvResidentialValue={
                      reassessmentRateableResidential
                    }
                    rvCommercialValue={
                      reassessmentRateableCommercial
                    }
                    cvResidentialValue={
                      reassessmentCapitalResidential
                    }
                    cvCommercialValue={
                      reassessmentCapitalCommercial
                    }
                    onRvTaxChange={setOldAreaTax}
                    onCvTaxChange={setNewAreaTax}
                    isReassessment={true}
                  />
                </div>
              </div>
            </TabsContent>

            {/* Apartment Content */}
            <TabsContent value="apartment" className="mt-0">
              <ApartmentDetails
                onRowClick={handleApartmentRowClick}
              />
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column - Property Media Panel (Fixed Width) */}
        <div className="w-56 flex-shrink-0 overflow-visible relative z-0">
          <div className="sticky top-[60px] h-[calc(100vh-68px)] overflow-visible relative z-0">
            <PropertyMediaPanel
              onImageHover={handleImageHover}
              onImageLeave={handleImageLeave}
              sharedLanguage={sharedLanguage}
              onLanguageChange={setSharedLanguage}
              propertyHolderName={propertyHolderName}
              propertyHolderNameMarathi={propertyHolderNameMarathi}
              wardNo={wardNo}
              propertyNo={propertyNo}
              partitionNo={partitionNo}
            />
          </div>
        </div>
      </div>

      {/* Property Owner Dialog */}
      <PropertyOwnerDialog
        open={ownerDialogOpen}
        onOpenChange={setOwnerDialogOpen}
        propertyData={ownerDialogProperty}
        allProperties={allDialogProperties}
        currentIndex={dialogPropertyIndex}
      />

      {/* Change History Dialog */}
      <ChangeHistoryDialog
        open={changeHistoryDialogOpen}
        onOpenChange={setChangeHistoryDialogOpen}
        history={changeHistory}
        onRevertToBaseline={(entry) => {
          if (
            confirm(
              `Revert to baseline from ${new Date(entry.timestamp).toLocaleString()}?`,
            )
          ) {
            setBaselinePropertyData([...entry.baseline]);
            setRateableDataCaptured(true);
            setChangeHistoryDialogOpen(false);
            // Re-run comparison with reverted baseline
            if (rateableFloorData) {
              const comparison = comparePropertyData(
                entry.baseline,
                rateableFloorData,
              );
              setReassessmentComparison(comparison);
              setOldAreaFilteredData(comparison.oldAreaRecords);
              setNewAreaFilteredData(comparison.newAreaRecords);
            }
          }
        }}
      />

      {/* Bottom Action Bar */}
      <BottomActionBar
        onRefreshTaxes={handleRefreshTaxes}
        onSaveLastRow={handleSaveLastRow}
      />
    </div>
    </TooltipProvider>
  );
}