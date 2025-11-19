import React, { useState, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Building2,
  TrendingUp,
  Upload,
  Eye,
  Info,
  Download,
  Calendar,
  Plus,
  X,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from "recharts";
import Swal from "sweetalert2";
import { RentIncrementCalculator } from "./RentIncrementCalculator";

interface RenterManagementDialogProps {
  isOpen: boolean;
  onClose: () => void;
  formData: any;
  setFormData: (data: any) => void;
  propertyInfo?: {
    propertyName?: string;
    floorNumber?: string;
    zone?: string;
  };
  onRenterAdd?: (
    renterName: string,
    annualRent: number,
  ) => void;
}

const RenterManagementDialog: React.FC<
  RenterManagementDialogProps
> = ({
  isOpen,
  onClose,
  formData,
  setFormData,
  propertyInfo = {
    propertyName: "Sunrise Tower, Plot 156",
    floorNumber: "3rd Floor – Shop A3",
    zone: "Central Ward No.15",
  },
  onRenterAdd,
}) => {
  // State for uploaded document
  const [uploadedDocument, setUploadedDocument] =
    useState<File | null>(null);
  const [showDocumentPreview, setShowDocumentPreview] =
    useState(false);

  // State for button animations
  const [addButtonFlipped, setAddButtonFlipped] = useState(false);
  const [cancelButtonFlipped, setCancelButtonFlipped] = useState(false);
  const [addButtonSuccess, setAddButtonSuccess] = useState(false);
  const [cancelButtonDismiss, setCancelButtonDismiss] = useState(false);

  // State for Rent Increment section collapse
  const [incrementSectionVisible, setIncrementSectionVisible] = useState(true);
  const [incrementSectionCollapsing, setIncrementSectionCollapsing] = useState(false);
  const [incrementCancelFlipped, setIncrementCancelFlipped] = useState(false);

  // Calculate rent based on agreement type
  const calculateNextRent = (
    monthlyRent: number,
    incrementPercent: number,
    agreementType: string,
  ) => {
    if (!monthlyRent || !incrementPercent) return 0;

    switch (agreementType) {
      case "Quarterly":
        return (
          monthlyRent + (monthlyRent * incrementPercent) / 400
        );
      case "Yearly":
        return (
          monthlyRent + (monthlyRent * incrementPercent) / 100
        );
      case "Custom":
        return (
          monthlyRent + (monthlyRent * incrementPercent) / 100
        );
      default:
        return monthlyRent;
    }
  };

  // Generate escalation preview data
  const generateEscalationData = useMemo(() => {
    const monthlyRent = parseFloat(
      formData.renterDetails?.monthlyRentAgreement || "0",
    );
    const increment = parseFloat(
      formData.renterDetails?.incrementRent || "0",
    );
    const agreementType =
      formData.renterDetails?.agreementType || "Yearly";
    const startDate =
      formData.renterDetails?.agreementDateFrom ||
      new Date().toISOString().split("T")[0];

    if (!monthlyRent || !increment) return [];

    const data = [];
    let currentRent = monthlyRent;
    const start = new Date(startDate);

    if (agreementType === "Quarterly") {
      for (let i = 0; i < 8; i++) {
        const periodStart = new Date(start);
        periodStart.setMonth(start.getMonth() + i * 3);
        const periodEnd = new Date(periodStart);
        periodEnd.setMonth(periodEnd.getMonth() + 3);
        periodEnd.setDate(periodEnd.getDate() - 1);

        const newRent =
          i === 0
            ? currentRent
            : currentRent + (currentRent * increment) / 400;

        data.push({
          period: `Q${(i % 4) + 1} Y${Math.floor(i / 4) + 1}`,
          startDate: periodStart.toLocaleDateString("en-GB"),
          endDate: periodEnd.toLocaleDateString("en-GB"),
          rent: currentRent,
          increment: increment,
          newRent: newRent,
        });

        currentRent = newRent;
      }
    } else {
      for (let i = 0; i < 5; i++) {
        const periodStart = new Date(start);
        periodStart.setFullYear(start.getFullYear() + i);
        const periodEnd = new Date(periodStart);
        periodEnd.setFullYear(periodEnd.getFullYear() + 1);
        periodEnd.setDate(periodEnd.getDate() - 1);

        const newRent =
          i === 0
            ? currentRent
            : currentRent + (currentRent * increment) / 100;

        data.push({
          period: `Year ${i + 1}`,
          startDate: periodStart.toLocaleDateString("en-GB"),
          endDate: periodEnd.toLocaleDateString("en-GB"),
          rent: currentRent,
          increment: increment,
          newRent: newRent,
        });

        currentRent = newRent;
      }
    }

    return data;
  }, [
    formData.renterDetails?.monthlyRentAgreement,
    formData.renterDetails?.incrementRent,
    formData.renterDetails?.agreementType,
    formData.renterDetails?.agreementDateFrom,
  ]);

  // Generate chart data
  const chartData = useMemo(() => {
    return generateEscalationData.map((item) => ({
      period: item.period,
      rent: Math.round(item.newRent),
    }));
  }, [generateEscalationData]);

  // Mock rateable table data
  const rateableData = [
    {
      floorNo: "GF",
      carpetArea: 1200,
      renterName: "ABC Stores",
      rate: 850,
      agreementId: "AG-2024-001",
      annualRent: 1020000,
      incrementType: "Yearly",
    },
    {
      floorNo: "1st",
      carpetArea: 1150,
      renterName: "XYZ Electronics",
      rate: 900,
      agreementId: "AG-2024-002",
      annualRent: 1035000,
      incrementType: "Quarterly",
    },
    {
      floorNo: "2nd",
      carpetArea: 1180,
      renterName: "Fashion Hub",
      rate: 875,
      agreementId: "AG-2024-003",
      annualRent: 1032500,
      incrementType: "Yearly",
    },
    {
      floorNo: "3rd",
      carpetArea: 1200,
      renterName: formData.renterDetails?.renterName || "—",
      rate: formData.renterDetails?.monthlyRentAgreement
        ? Math.round(
            (parseFloat(
              formData.renterDetails.monthlyRentAgreement,
            ) *
              12) /
              1200,
          )
        : 0,
      agreementId: "AG-2025-NEW",
      annualRent: formData.renterDetails?.monthlyRentAgreement
        ? parseFloat(
            formData.renterDetails.monthlyRentAgreement,
          ) * 12
        : 0,
      incrementType:
        formData.renterDetails?.agreementType || "—",
    },
  ];

  const monthlyRentAgreement = parseFloat(
    formData.renterDetails?.monthlyRentAgreement || "0",
  );
  const incrementRent = parseFloat(
    formData.renterDetails?.incrementRent || "0",
  );
  const agreementType =
    formData.renterDetails?.agreementType || "Yearly";
  const nextRent = calculateNextRent(
    monthlyRentAgreement,
    incrementRent,
    agreementType,
  );

  // Handler for collapsing the Rent Increment section
  const handleIncrementSectionCancel = () => {
    setIncrementCancelFlipped(true);
    
    setTimeout(() => {
      setIncrementSectionCollapsing(true);
      
      setTimeout(() => {
        setIncrementSectionVisible(false);
        setIncrementSectionCollapsing(false);
        setIncrementCancelFlipped(false);
      }, 600); // Match animation duration
    }, 300); // Delay for button flip animation
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-[90vw] w-[90vw] lg:max-w-[1200px] lg:w-[1200px] max-h-[90vh] overflow-y-auto p-0 gap-0 rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
        <DialogTitle className="sr-only">
          Renter & Agreement Management
        </DialogTitle>
        <DialogDescription className="sr-only">
          Manage renter details and rent agreements
        </DialogDescription>

        {/* Main Content Frame - vertical auto-layout, padding 24px, gap 24px */}
        <div className="relative z-10 flex flex-col gap-6 p-6">
          {/* Header: Property Info, Floor Info, Zone Info */}
          <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border-b border-gray-200 -mx-6 -mt-6 px-5 py-3.5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 flex-wrap">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-sm">
                          <Building2 className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">
                            Property
                          </div>
                          <div className="text-sm font-semibold text-gray-800">
                            {propertyInfo.propertyName}
                          </div>
                        </div>
                      </div>
                      <div className="h-8 w-px bg-gray-300"></div>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center shadow-sm">
                          <svg
                            className="w-4 h-4 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                            />
                          </svg>
                        </div>
                        <div>
                          <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">
                            Floor
                          </div>
                          <div className="text-sm font-semibold text-gray-800">
                            {propertyInfo.floorNumber}
                          </div>
                        </div>
                      </div>
                      <div className="h-8 w-px bg-gray-300"></div>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center shadow-sm">
                          <svg
                            className="w-4 h-4 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                          </svg>
                        </div>
                        <div>
                          <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">
                            Zone
                          </div>
                          <div className="text-sm font-semibold text-gray-800">
                            {propertyInfo.zone}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
                      Renter Property Details
                    </div>
                  </div>
                </div>

                {/* Form Section: Agreement ID, Renter Name, Duration, Rent Amount, Upload Document */}
                <div className="flex flex-col gap-4">
                  {/* Single Row - horizontal layout with all fields, gap 3 */}
                  <div className="flex items-end gap-3">
                    {/* Agreement Document Upload - compact */}
                    <div className="w-auto">
                      <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                        Agreement Document
                      </Label>
                      <div className="flex items-center gap-2">
                        <Input
                          type="file"
                          id="document-upload"
                          className="hidden"
                          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              setUploadedDocument(file);
                              Swal.fire({
                                icon: "success",
                                title: "Document Uploaded",
                                text: `${file.name} has been uploaded successfully!`,
                                timer: 2000,
                                showConfirmButton: false,
                              });
                            }
                          }}
                        />
                        <label htmlFor="document-upload">
                          <Button
                            type="button"
                            variant="outline"
                            className="h-9 w-9 p-0 text-xs bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-none hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:scale-110 active:scale-95 transition-all duration-300 group relative overflow-hidden"
                            asChild
                          >
                            <span className="flex items-center justify-center cursor-pointer">
                              <Upload className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                            </span>
                          </Button>
                        </label>
                        {uploadedDocument && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setShowDocumentPreview(true);
                            }}
                            className="h-9 w-9 p-0 border-2 border-blue-400 bg-white hover:bg-gradient-to-br hover:from-blue-50 hover:to-cyan-50 transition-all duration-500 hover:border-cyan-500 hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] group relative overflow-hidden"
                          >
                            <Eye className="w-4 h-4 text-blue-600 group-hover:text-cyan-600 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500" />
                          </Button>
                        )}
                      </div>
                      {uploadedDocument && (
                        <p className="text-[9px] text-green-600 mt-1 flex items-center gap-1 whitespace-nowrap">
                          <span className="inline-block w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                          {uploadedDocument.name.length > 12 
                            ? uploadedDocument.name.substring(0, 12) + '...' 
                            : uploadedDocument.name}
                        </p>
                      )}
                    </div>

                    {/* Agreement ID - compact */}
                    <div className="w-32">
                      <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                        Agreement ID
                      </Label>
                      <div className="relative group/input">
                        <Input
                          value={formData.renterDetails?.agreementId || ""}
                          onChange={(e) =>
                            setFormData((prev: any) => ({
                              ...prev,
                              renterDetails: {
                                ...prev.renterDetails,
                                agreementId: e.target.value,
                              },
                            }))
                          }
                          className="h-9 text-sm bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300 transition-all duration-200"
                          placeholder="AGR-2025"
                        />
                        <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-blue-500 to-purple-500 group-focus-within/input:w-full transition-all duration-300"></div>
                      </div>
                    </div>

                    {/* Renter Name - flexible */}
                    <div className="flex-1 min-w-[180px]">
                      <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                        Renter Name <span className="text-red-500">*</span>
                      </Label>
                      <div className="relative group/input">
                        <Input
                          value={formData.renterDetails?.renterName || ""}
                          onChange={(e) =>
                            setFormData((prev: any) => ({
                              ...prev,
                              renterDetails: {
                                ...prev.renterDetails,
                                renterName: e.target.value,
                              },
                            }))
                          }
                          className="h-9 text-sm bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300 transition-all"
                          placeholder="Enter renter name"
                        />
                        <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-blue-500 to-purple-500 group-focus-within/input:w-full transition-all duration-300"></div>
                      </div>
                    </div>

                    {/* Duration From-To - compact dates */}
                    <div className="w-auto">
                      <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                        Duration (From – To) <span className="text-red-500">*</span>
                      </Label>
                      <div className="flex items-center gap-1.5">
                        <div className="relative w-36 group/input">
                          <Input
                            type="date"
                            value={formData.renterDetails?.agreementDateFrom || ""}
                            onChange={(e) =>
                              setFormData((prev: any) => ({
                                ...prev,
                                renterDetails: {
                                  ...prev.renterDetails,
                                  agreementDateFrom: e.target.value,
                                },
                              }))
                            }
                            className="h-9 text-xs bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300 transition-all pr-9"
                            style={{ colorScheme: "light" }}
                          />
                          <svg
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                          </svg>
                          <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-blue-500 to-purple-500 group-focus-within/input:w-full transition-all duration-300"></div>
                        </div>
                        <span className="text-xs text-gray-400 font-medium">to</span>
                        <div className="relative w-36 group/input">
                          <Input
                            type="date"
                            value={formData.renterDetails?.agreementDateTo || ""}
                            onChange={(e) =>
                              setFormData((prev: any) => ({
                                ...prev,
                                renterDetails: {
                                  ...prev.renterDetails,
                                  agreementDateTo: e.target.value,
                                },
                              }))
                            }
                            className="h-9 text-xs bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300 transition-all pr-9"
                            style={{ colorScheme: "light" }}
                          />
                          <svg
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                          </svg>
                          <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-blue-500 to-purple-500 group-focus-within/input:w-full transition-all duration-300"></div>
                        </div>
                      </div>
                    </div>

                    {/* Rent Amount - compact */}
                    <div className="w-44">
                      <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                        Rent Amount <span className="text-red-500">*</span>
                      </Label>
                      <div className="flex items-center gap-2">
                        <div className="flex flex-col items-center gap-1 h-9 bg-gradient-to-r from-gray-100 to-gray-50 rounded-lg p-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              setFormData((prev: any) => ({
                                ...prev,
                                renterDetails: {
                                  ...prev.renterDetails,
                                  rentSource: "agreement",
                                },
                              }))
                            }
                            className={`flex-1 px-2 py-1 rounded-md text-[9px] font-bold transition-all duration-200 whitespace-nowrap ${
                              (formData.renterDetails?.rentSource || "agreement") === "agreement"
                                ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md"
                                : "text-gray-600 hover:text-gray-800 hover:bg-white/50"
                            }`}
                          >
                            AGR
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setFormData((prev: any) => ({
                                ...prev,
                                renterDetails: {
                                  ...prev.renterDetails,
                                  rentSource: "survey",
                                },
                              }))
                            }
                            className={`flex-1 px-2 py-1 rounded-md text-[9px] font-bold transition-all duration-200 whitespace-nowrap ${
                              formData.renterDetails?.rentSource === "survey"
                                ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-md"
                                : "text-gray-600 hover:text-gray-800 hover:bg-white/50"
                            }`}
                          >
                            SUR
                          </button>
                        </div>
                        <div className="relative flex-1 group/input">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-semibold">
                            ₹
                          </span>
                          <Input
                            type="number"
                            min="1"
                            value={formData.renterDetails?.rentAmount || ""}
                            onChange={(e) => {
                              const value = parseFloat(e.target.value);
                              if (e.target.value === "" || value > 0) {
                                setFormData((prev: any) => ({
                                  ...prev,
                                  renterDetails: {
                                    ...prev.renterDetails,
                                    rentAmount: e.target.value,
                                  },
                                }));
                              }
                            }}
                            className="h-9 text-sm bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300 transition-all pl-8"
                            placeholder="Monthly rent"
                          />
                          <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-blue-500 to-purple-500 group-focus-within/input:w-full transition-all duration-300"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Rent Increment Card - Added Section */}
                {incrementSectionVisible && (
                  <div 
                    className={`bg-gradient-to-br from-white via-blue-50/20 to-white rounded-xl border-2 shadow-sm p-5 space-y-4 transition-all duration-500 origin-top group/card relative overflow-hidden ${
                      incrementSectionCollapsing 
                        ? 'animate-[slideUpFade_0.6s_ease-in-out_forwards] opacity-50 scale-y-95 border-gray-200' 
                        : 'animate-[fadeIn_0.3s_ease-out] border-gray-300 hover:border-blue-400 focus-within:border-blue-500 focus-within:shadow-[0_0_20px_rgba(59,130,246,0.2)]'
                    }`}
                    style={{
                      borderColor: incrementSectionCollapsing ? 'rgba(229, 231, 235, 0.5)' : '',
                      boxShadow: incrementSectionCollapsing ? 'none' : '',
                    }}
                  >
                    {/* Animated border glow on hover */}
                    <div className="absolute inset-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl"
                      style={{
                        background: 'linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.1), rgba(168, 85, 247, 0.1), transparent)',
                        backgroundSize: '200% 100%',
                        animation: 'shimmer 3s linear infinite'
                      }}
                    ></div>
                    {/* Title Row with Actions */}
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-gray-700 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-blue-600" />
                        Rent Management & Increment Calculator
                      </h3>
                      <div className="flex items-center gap-2">
                        {/* View Toggle */}
                        {formData?.renterDetails?.rentAmount && (
                          <div className="flex items-center gap-1 bg-white border border-gray-300 rounded-lg p-0.5">
                            <button
                              className={`px-2 py-1 text-[10px] font-medium rounded transition-all ${
                                !formData?.renterDetails?.viewMode || formData?.renterDetails?.viewMode === 'monthly'
                                  ? 'bg-blue-500 text-white shadow-sm'
                                  : 'text-gray-600 hover:bg-gray-100'
                              }`}
                              onClick={() =>
                                setFormData((prev: any) => ({
                                  ...prev,
                                  renterDetails: {
                                    ...(prev?.renterDetails || {}),
                                    viewMode: 'monthly',
                                  },
                                }))
                              }
                            >
                              Monthly
                            </button>
                            <button
                              className={`px-2 py-1 text-[10px] font-medium rounded transition-all ${
                                formData?.renterDetails?.viewMode === 'annual'
                                  ? 'bg-purple-500 text-white shadow-sm'
                                  : 'text-gray-600 hover:bg-gray-100'
                              }`}
                              onClick={() =>
                                setFormData((prev: any) => ({
                                  ...prev,
                                  renterDetails: {
                                    ...(prev?.renterDetails || {}),
                                    viewMode: 'annual',
                                  },
                                }))
                              }
                            >
                              Annual
                            </button>
                          </div>
                        )}
                        
                        {/* Download Projection Button */}
                        {formData?.renterDetails?.incrementFrequency !== "No Increment" && 
                         formData?.renterDetails?.rentAmount && 
                         formData?.renterDetails?.incrementValue && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 px-2 text-[10px] gap-1 border-green-300 text-green-700 hover:bg-green-50"
                            onClick={() => {
                              Swal.fire({
                                title: 'Downloaded!',
                                text: 'Rent projection has been exported',
                                icon: 'success',
                                timer: 2000,
                                showConfirmButton: false
                              });
                            }}
                          >
                            <Download className="w-3 h-3" />
                            Export
                          </Button>
                        )}
                      </div>
                    </div>

                  {/* Increment Settings Row - horizontal layout */}
                  <div className="flex items-end gap-4">
                    {/* Increment Frequency */}
                    <div className="flex-1">
                      <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block flex items-center gap-1">
                        Increment Frequency
                        <div className="group/tooltip relative">
                          <Info className="w-3 h-3 text-blue-500 cursor-help" />
                          <div className="absolute left-0 bottom-full mb-2 hidden group-hover/tooltip:block w-56 bg-gray-900 text-white text-[9px] rounded px-2 py-1 z-50">
                            Choose how often the rent increment applies: Monthly (every month), Quarterly (every 3 months), Yearly (every year), or Custom Dates (specific dates).
                          </div>
                        </div>
                      </Label>
                      <Select
                        value={formData?.renterDetails?.incrementFrequency || "No Increment"}
                        onValueChange={(value) => {
                          setFormData((prev: any) => ({
                            ...prev,
                            renterDetails: {
                              ...(prev?.renterDetails || {}),
                              incrementFrequency: value,
                              customIncrementDates: value === "Custom Date" ? (prev?.renterDetails?.customIncrementDates || []) : [],
                            },
                          }));
                        }}
                      >
                        <SelectTrigger className="h-9 text-xs bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 hover:border-blue-300 transition-all">
                          <SelectValue placeholder="Select frequency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="No Increment">No Increment</SelectItem>
                          <SelectItem value="Monthly">Monthly</SelectItem>
                          <SelectItem value="Quarterly">Quarterly</SelectItem>
                          <SelectItem value="Half-Yearly">Half-Yearly</SelectItem>
                          <SelectItem value="Yearly">Yearly</SelectItem>
                          <SelectItem value="Custom Date">Custom Dates (Multiple)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Increment Type - Hidden when No Increment */}
                    {formData?.renterDetails?.incrementFrequency !== "No Increment" && (
                      <div className="flex-1 animate-[slideIn_0.3s_ease-out]">
                        <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block flex items-center gap-1">
                          Increment Type
                          <div className="group/tooltip relative">
                            <Info className="w-3 h-3 text-blue-500 cursor-help" />
                            <div className="absolute left-0 bottom-full mb-2 hidden group-hover/tooltip:block w-48 bg-gray-900 text-white text-[9px] rounded px-2 py-1 z-50">
                              Percentage: Increment as % of current rent. Fixed Amount: Flat increment value.
                            </div>
                          </div>
                        </Label>
                        <Select
                          value={formData?.renterDetails?.incrementType || "Percentage"}
                          onValueChange={(value) =>
                            setFormData((prev: any) => ({
                              ...prev,
                              renterDetails: {
                                ...(prev?.renterDetails || {}),
                                incrementType: value,
                                incrementValue: "",
                              },
                            }))
                          }
                        >
                          <SelectTrigger className="h-9 text-xs bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 hover:border-blue-300 transition-all">
                            <SelectValue placeholder="Select Type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Percentage">Percentage (%)</SelectItem>
                            <SelectItem value="Fixed Amount">Fixed Amount (₹)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    {/* Increment Value - Hidden when No Increment */}
                    {formData?.renterDetails?.incrementFrequency !== "No Increment" && (
                      <div className="flex-1 animate-[slideIn_0.3s_ease-out]">
                        <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                          {formData?.renterDetails?.incrementType === "Percentage"
                            ? "Increment %"
                            : "Increment Amount"}
                        </Label>
                        <div className="relative group/input">
                          {formData?.renterDetails?.incrementType === "Fixed Amount" && (
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-semibold">
                              ₹
                            </span>
                          )}
                          {formData?.renterDetails?.incrementType === "Percentage" && (
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-semibold">
                              %
                            </span>
                          )}
                          <Input
                            type="number"
                            min="0"
                            step={formData?.renterDetails?.incrementType === "Percentage" ? "0.1" : "1"}
                            value={formData?.renterDetails?.incrementValue || ""}
                            onChange={(e) =>
                              setFormData((prev: any) => ({
                                ...prev,
                                renterDetails: {
                                  ...(prev.renterDetails || {}),
                                  incrementValue: e.target.value,
                                },
                              }))
                            }
                            className={`h-9 text-sm bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300 transition-all ${
                              formData?.renterDetails?.incrementType === "Fixed Amount" ? "pl-8" : "pr-8"
                            }`}
                            placeholder="0"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* No Increment Message */}
                  {formData?.renterDetails?.incrementFrequency === "No Increment" && (
                    <div className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-6 flex flex-col items-center justify-center gap-2 animate-[fadeIn_0.3s_ease-out]">
                      <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                      </svg>
                      <span className="text-sm font-medium text-gray-500">No Increment Applied</span>
                      <span className="text-xs text-gray-400">Rent will remain constant throughout the agreement period</span>
                    </div>
                  )}

                  {/* Custom Dates Management - Multiple Dates */}
                  {formData?.renterDetails?.incrementFrequency === "Custom Date" && (
                    <div className="animate-[slideIn_0.3s_ease-out] space-y-2">
                      <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-blue-600" />
                        Custom Increment Dates (Multiple)
                        <div className="group/tooltip relative">
                          <Info className="w-3 h-3 text-blue-500 cursor-help" />
                          <div className="absolute left-0 bottom-full mb-2 hidden group-hover/tooltip:block w-56 bg-gray-900 text-white text-[9px] rounded px-2 py-1 z-50">
                            Add multiple custom dates when rent increments will apply. Each date triggers an increment. Duplicate dates are prevented automatically.
                          </div>
                        </div>
                      </Label>
                      
                      {/* Add Date Input */}
                      <div className="flex items-center gap-2">
                        <div className="relative flex-1">
                          <Input
                            type="date"
                            id="newCustomDate"
                            className="h-9 text-xs bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300 transition-all pr-9"
                            style={{ colorScheme: "light" }}
                          />
                        </div>
                        <Button
                          size="sm"
                          className="h-9 px-3 text-xs gap-1 bg-blue-500 hover:bg-blue-600"
                          onClick={() => {
                            const input = document.getElementById('newCustomDate') as HTMLInputElement;
                            const newDate = input?.value;
                            if (!newDate) {
                              Swal.fire({
                                title: 'Error',
                                text: 'Please select a date',
                                icon: 'error',
                                timer: 2000
                              });
                              return;
                            }
                            
                            const existingDates = formData?.renterDetails?.customIncrementDates || [];
                            if (existingDates.includes(newDate)) {
                              Swal.fire({
                                title: 'Duplicate Date',
                                text: 'This date has already been added',
                                icon: 'warning',
                                timer: 2000
                              });
                              return;
                            }
                            
                            setFormData((prev: any) => ({
                              ...prev,
                              renterDetails: {
                                ...(prev?.renterDetails || {}),
                                customIncrementDates: [...existingDates, newDate].sort(),
                              },
                            }));
                            input.value = '';
                          }}
                        >
                          <Plus className="w-3 h-3" />
                          Add Date
                        </Button>
                      </div>
                      
                      {/* List of Added Dates */}
                      {formData?.renterDetails?.customIncrementDates && 
                       formData.renterDetails.customIncrementDates.length > 0 && (
                        <div className="bg-white border border-gray-200 rounded-lg p-2 max-h-32 overflow-y-auto">
                          <div className="space-y-1">
                            {formData.renterDetails.customIncrementDates.map((date: string, index: number) => (
                              <div 
                                key={index}
                                className="flex items-center justify-between bg-blue-50 border border-blue-200 rounded px-2 py-1 text-xs animate-[slideIn_0.2s_ease-out]"
                              >
                                <span className="font-medium text-blue-700">
                                  📅 {new Date(date).toLocaleDateString("en-IN", { 
                                    day: '2-digit', 
                                    month: 'short', 
                                    year: 'numeric' 
                                  })}
                                </span>
                                <button
                                  onClick={() => {
                                    const updatedDates = formData.renterDetails.customIncrementDates.filter((_: any, i: number) => i !== index);
                                    setFormData((prev: any) => ({
                                      ...prev,
                                      renterDetails: {
                                        ...(prev?.renterDetails || {}),
                                        customIncrementDates: updatedDates,
                                      },
                                    }));
                                  }}
                                  className="text-red-500 hover:text-red-700 hover:bg-red-100 rounded p-0.5 transition-all"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* 🆕 NEW RENT INCREMENT CALCULATOR WITH BASE/COMPOUNDING */}
                  <RentIncrementCalculator formData={formData} setFormData={setFormData} />

                  {/* Enhanced Preview Section with Correct Formulas - HIDDEN (New component replaces this) */}
                  {false && formData?.renterDetails?.incrementFrequency &&
                    formData?.renterDetails?.incrementFrequency !== "No Increment" &&
                    formData?.renterDetails?.incrementType &&
                    formData?.renterDetails?.rentAmount &&
                    formData?.renterDetails?.incrementValue &&
                    (() => {
                      const baseRent = parseFloat(formData?.renterDetails?.rentAmount || "0");
                      const incrementValue = parseFloat(formData?.renterDetails?.incrementValue || "0");
                      const incrementType = formData?.renterDetails?.incrementType || "Percentage";
                      const incrementFrequency = formData?.renterDetails?.incrementFrequency || "Yearly";
                      const customDates = formData?.renterDetails?.customIncrementDates || [];

                      // Calculate increment amount
                      const incrementAmount = incrementType === "Percentage" 
                        ? (baseRent * incrementValue) / 100 
                        : incrementValue;

                      let nextPeriodRent = baseRent;
                      let annualRent = baseRent * 12;
                      let formulaExplanation = "";

                      if (incrementFrequency === "Monthly") {
                        // Monthly: Fixed increment added to base rent each month
                        // Each month rent = Base + Increment (same for all 12 months)
                        // Annual = (Base × 12) + (Increment × 12)
                        nextPeriodRent = baseRent + incrementAmount;
                        annualRent = (baseRent * 12) + (incrementAmount * 12);
                        formulaExplanation = `Monthly (Fixed): Each Month = ₹${baseRent} + ₹${incrementAmount.toFixed(2)} = ₹${nextPeriodRent.toFixed(2)}; Annual = (₹${baseRent} × 12) + (₹${incrementAmount.toFixed(2)} × 12) = ₹${annualRent.toFixed(2)}`;
                      } else if (incrementFrequency === "Quarterly") {
                        // Quarterly: Increment applied ONCE per quarter (not × 3)
                        // Each quarter rent = (Base × 3 months) + Increment
                        // Annual = 4 quarters total
                        const baseQuarterlyRent = baseRent * 3;
                        nextPeriodRent = baseQuarterlyRent + incrementAmount;
                        annualRent = nextPeriodRent * 4;
                        formulaExplanation = `Quarterly: Per Quarter = (₹${baseRent} × 3 months) + ₹${incrementAmount.toFixed(2)} = ₹${nextPeriodRent.toFixed(2)}; Annual = ₹${nextPeriodRent.toFixed(2)} × 4 quarters = ₹${annualRent.toFixed(2)}`;
                      } else if (incrementFrequency === "Yearly") {
                        // Yearly: Increment applied once per year
                        if (incrementAmount === 0) {
                          nextPeriodRent = baseRent;
                          annualRent = baseRent * 12;
                          formulaExplanation = `Yearly: No increase applied. Rent remains ₹${baseRent}; Annual = ₹${baseRent} × 12 = ₹${annualRent.toFixed(2)}`;
                        } else {
                          nextPeriodRent = baseRent + incrementAmount;
                          annualRent = (baseRent * 12) + incrementAmount;
                          formulaExplanation = `Yearly: Next Period = ₹${baseRent} + ₹${incrementAmount.toFixed(2)} = ₹${nextPeriodRent.toFixed(2)}; Annual = (₹${baseRent} × 12) + ₹${incrementAmount.toFixed(2)} = ₹${annualRent.toFixed(2)}`;
                        }
                      } else if (incrementFrequency === "Custom Date") {
                        // Custom: Each date applies increment exactly once
                        const dateCount = customDates.length;
                        nextPeriodRent = baseRent + (incrementAmount * dateCount);
                        annualRent = (baseRent * 12) + (incrementAmount * dateCount);
                        formulaExplanation = `Custom (${dateCount} dates): Next Period = ₹${baseRent} + (₹${incrementAmount.toFixed(2)} × ${dateCount}) = ₹${nextPeriodRent.toFixed(2)}; Annual = (₹${baseRent} × 12) + (₹${incrementAmount.toFixed(2)} × ${dateCount}) = ₹${annualRent.toFixed(2)}`;
                      }

                      const incrementApplied = incrementValue > 0
                        ? (incrementType === "Percentage" ? `${incrementValue}%` : `₹${incrementAmount.toFixed(2)}`)
                        : "None";

                      return (
                        <div className="space-y-2 animate-[fadeIn_0.3s_ease-out]">
                          {/* Real-time Calculation Preview */}
                          <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 border-2 border-blue-300 rounded-lg p-4 shadow-md">
                            <div className="grid grid-cols-3 gap-4 mb-3">
                              {/* Base Rent */}
                              <div className="bg-white rounded-lg p-3 border border-gray-200">
                                <div className="text-[10px] text-gray-500 font-medium mb-1">Base Rent (Current)</div>
                                <div className="text-lg font-bold text-gray-800">
                                  ₹{baseRent.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                                </div>
                                <div className="text-[9px] text-gray-400 mt-1">Per {incrementFrequency === "Quarterly" ? "Quarter (3 months)" : "Month"}</div>
                              </div>
                              
                              {/* Next Period Rent */}
                              <div className="bg-white rounded-lg p-3 border-2 border-blue-400 relative overflow-hidden">
                                <div className="absolute top-0 right-0 bg-blue-500 text-white text-[8px] px-2 py-0.5 rounded-bl">
                                  NEW
                                </div>
                                <div className="text-[10px] text-gray-500 font-medium mb-1">Next Period Rent</div>
                                <div className="text-lg font-bold text-blue-600">
                                  ₹{nextPeriodRent.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                                </div>
                                <div className="text-[9px] text-green-600 font-semibold mt-1 flex items-center gap-1">
                                  <span>↑</span>
                                  <span>₹{(nextPeriodRent - baseRent).toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
                                  <span className="text-gray-400">increase</span>
                                </div>
                              </div>
                              
                              {/* Annual Rent Total */}
                              <div className="bg-white rounded-lg p-3 border-2 border-purple-400 relative overflow-hidden">
                                <div className="absolute top-0 right-0 bg-purple-500 text-white text-[8px] px-2 py-0.5 rounded-bl">
                                  ANNUAL
                                </div>
                                <div className="text-[10px] text-gray-500 font-medium mb-1">Total Annual Rent</div>
                                <div className="text-lg font-bold text-purple-600">
                                  ₹{annualRent.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                                </div>
                                <div className="text-[9px] text-green-600 font-semibold mt-1 flex items-center gap-1">
                                  <span>↑</span>
                                  <span>₹{(annualRent - (incrementFrequency === "Quarterly" ? baseRent * 4 : baseRent * 12)).toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
                                  <span className="text-gray-400">vs base</span>
                                </div>
                              </div>
                            </div>
                            
                            
                            
                            
                            {/* Summary Stats */}
                            <div className="mt-3 pt-3 border-t border-gray-200 flex items-center justify-between text-[10px]">
                              <div className="flex items-center gap-1">
                                <span className="font-medium text-gray-600">Mode:</span>
                                <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded font-semibold">
                                  {incrementFrequency === "Custom Date" ? `Custom (${customDates.length} dates)` : incrementFrequency}
                                </span>
                              </div>
                              <div className="flex items-center gap-1">
                                <span className="font-medium text-gray-600">Increment:</span>
                                <span className={`px-2 py-0.5 rounded font-semibold ${
                                  incrementValue > 0 ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                                }`}>{incrementApplied}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <span className="font-medium text-gray-600">Type:</span>
                                <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded font-semibold">
                                  {incrementType}
                                </span>
                              </div>
                              <div className="flex items-center gap-1">
                                <span className="font-medium text-gray-600">Next Period Rent:</span>
                                <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded font-semibold">
                                  ₹{nextPeriodRent.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                                </span>
                              </div>
                              <div className="flex items-center gap-1">
                                <span className="font-medium text-gray-600">Total Annual Rent:</span>
                                <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded font-semibold">
                                  ₹{annualRent.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()}


                  {/* Increment Chart - Scrollable Table - HIDDEN (New component replaces this) */}
                    {false && formData.renterDetails?.incrementFrequency &&
                  formData.renterDetails?.incrementFrequency !== "No Increment" &&
                  formData.renterDetails?.incrementType &&
                  formData.renterDetails?.agreementDateFrom &&
                  formData.renterDetails?.agreementDateTo &&
                  (() => {
                    const rentAmount = parseFloat(formData.renterDetails?.rentAmount || "0");
                    const incrementValue = parseFloat(formData.renterDetails?.incrementValue || "0");
                    const incrementType = formData.renterDetails?.incrementType || "Percentage";
                    const incrementFrequency = formData.renterDetails?.incrementFrequency || "Yearly";
                    
                    if (rentAmount <= 0 || incrementValue <= 0) return null;

                    // Calculate increments based on frequency
                    const calculateIncrements = () => {
                      const increments = [];
                      const startDate = new Date(formData.renterDetails.agreementDateFrom);
                      const endDate = new Date(formData.renterDetails.agreementDateTo);
                      
                      // Calculate increment amount (fixed for the entire period)
                      const incrementAmount = incrementType === "Percentage" 
                        ? (rentAmount * incrementValue) / 100 
                        : incrementValue;
                      
                      let currentRent = rentAmount;
                      let currentDate = new Date(startDate);
                      let incrementNo = 1;

                      if (incrementFrequency === "Monthly") {
                        // Monthly: Fixed increment added to base each month
                        // Each month = Base + Increment (constant)
                        const monthlyRent = rentAmount + incrementAmount;
                        
                        while (currentDate <= endDate) {
                          currentDate = new Date(startDate);
                          currentDate.setMonth(startDate.getMonth() + incrementNo);
                          
                          if (currentDate > endDate) break;
                          
                          increments.push({
                            no: incrementNo,
                            date: currentDate.toLocaleDateString("en-IN", { day: '2-digit', month: 'short', year: 'numeric' }),
                            frequency: "Monthly",
                            type: incrementType,
                            value: incrementAmount,
                            updatedRent: monthlyRent,
                            formula: `₹${rentAmount} + ₹${incrementAmount.toFixed(2)} = ₹${monthlyRent.toFixed(2)}`,
                          });
                          
                          incrementNo++;
                        }
                      } else if (incrementFrequency === "Quarterly") {
                        // Quarterly: Each quarter = (Base × 3) + Increment
                        let quarterNo = 1;
                        while (currentDate <= endDate) {
                          currentDate = new Date(startDate);
                          currentDate.setMonth(startDate.getMonth() + (quarterNo * 3));
                          
                          if (currentDate > endDate) break;
                          
                          // Quarterly rent = (Base × 3 months) + Increment
                          const quarterlyRent = (rentAmount * 3) + incrementAmount;
                          
                          increments.push({
                            no: quarterNo,
                            date: currentDate.toLocaleDateString("en-IN", { day: '2-digit', month: 'short', year: 'numeric' }),
                            frequency: "Quarterly",
                            type: incrementType,
                            value: incrementAmount,
                            updatedRent: quarterlyRent,
                            formula: `(₹${rentAmount} × 3 months) + ₹${incrementAmount.toFixed(2)} = ₹${quarterlyRent.toFixed(2)}`,
                          });
                          
                          quarterNo++;
                        }
                      } else if (incrementFrequency === "Yearly") {
                        // Yearly: Increment applied once per year
                        while (currentDate <= endDate) {
                          currentDate = new Date(startDate);
                          currentDate.setFullYear(startDate.getFullYear() + incrementNo);
                          
                          if (currentDate > endDate) break;
                          
                          currentRent = currentRent + incrementAmount;
                          
                          increments.push({
                            no: incrementNo,
                            date: currentDate.toLocaleDateString("en-IN", { day: '2-digit', month: 'short', year: 'numeric' }),
                            frequency: "Yearly",
                            type: incrementType,
                            value: incrementAmount,
                            updatedRent: currentRent,
                            formula: incrementAmount === 0 
                              ? "No increase applied" 
                              : `Previous Year Rent + ₹${incrementAmount.toFixed(2)} = ₹${currentRent.toFixed(2)}`,
                          });
                          
                          incrementNo++;
                        }
                      } else if (incrementFrequency === "Custom Date") {
                        // Custom: Each date applies increment exactly once
                        const customDates = formData.renterDetails?.customIncrementDates || [];
                        
                        customDates.forEach((dateStr: string, index: number) => {
                          const customDate = new Date(dateStr);
                          
                          if (customDate >= startDate && customDate <= endDate) {
                            currentRent = currentRent + incrementAmount;
                            
                            increments.push({
                              no: index + 1,
                              date: customDate.toLocaleDateString("en-IN", { day: '2-digit', month: 'short', year: 'numeric' }),
                              frequency: "Custom Date",
                              type: incrementType,
                              value: incrementAmount,
                              updatedRent: currentRent,
                              formula: `Previous Rent + ₹${incrementAmount.toFixed(2)} = ₹${currentRent.toFixed(2)}`,
                            });
                          }
                        });
                      }

                      return increments;
                    };

                    const incrementData = calculateIncrements();

                    if (incrementData.length === 0) return null;

                    return (
                      <div className="bg-white border-2 border-gray-300 rounded-lg shadow-md overflow-hidden animate-[fadeIn_0.3s_ease-out]">
                        {/* Header */}
                        <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 px-4 py-3 flex items-center justify-between">
                          <h4 className="text-xs font-bold text-white flex items-center gap-2">
                            📊 Rent Increment Timeline Chart
                          </h4>
                          <span className="text-[10px] text-white/90 bg-white/20 px-2 py-0.5 rounded">
                            {incrementData.length} increment{incrementData.length !== 1 ? 's' : ''}
                          </span>
                        </div>

                        {/* Scrollable Table Container */}
                        <div 
                          className="overflow-y-auto increment-scrollable-area" 
                          style={{ maxHeight: "200px" }}
                        >
                          <table className="w-full">
                            {/* Fixed Header */}
                            <thead className="bg-gradient-to-r from-gray-100 to-gray-50 sticky top-0 z-10">
                              <tr>
                                <th className="px-3 py-2 text-left text-[10px] font-bold text-gray-700 border-b-2 border-gray-300">
                                  #
                                </th>
                                <th className="px-3 py-2 text-left text-[10px] font-bold text-gray-700 border-b-2 border-gray-300">
                                  Date
                                </th>
                                <th className="px-3 py-2 text-left text-[10px] font-bold text-gray-700 border-b-2 border-gray-300">
                                  Frequency
                                </th>
                                <th className="px-3 py-2 text-left text-[10px] font-bold text-gray-700 border-b-2 border-gray-300">
                                  Type
                                </th>
                                <th className="px-3 py-2 text-right text-[10px] font-bold text-gray-700 border-b-2 border-gray-300">
                                  Increment
                                </th>
                                <th className="px-3 py-2 text-right text-[10px] font-bold text-gray-700 border-b-2 border-gray-300">
                                  New Rent
                                </th>
                                <th className="px-3 py-2 text-left text-[10px] font-bold text-gray-700 border-b-2 border-gray-300">
                                  Formula
                                </th>
                              </tr>
                            </thead>
                            {/* Body */}
                            <tbody>
                              {incrementData.map((inc, idx) => (
                                <tr 
                                  key={idx} 
                                  className="hover:bg-blue-50 transition-colors duration-150 border-b border-gray-100 last:border-b-0 group"
                                >
                                  <td className="px-3 py-2.5 text-[11px] text-gray-800 font-bold">
                                    {inc.no}
                                  </td>
                                  <td className="px-3 py-2.5 text-[11px] text-gray-700">
                                    {inc.date}
                                  </td>
                                  <td className="px-3 py-2.5 text-[11px] text-gray-700">
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                                      inc.frequency === "Monthly" 
                                        ? "bg-blue-100 text-blue-700" 
                                        : inc.frequency === "Quarterly"
                                        ? "bg-purple-100 text-purple-700"
                                        : inc.frequency === "Yearly"
                                        ? "bg-green-100 text-green-700"
                                        : "bg-orange-100 text-orange-700"
                                    }`}>
                                      {inc.frequency}
                                    </span>
                                  </td>
                                  <td className="px-3 py-2.5 text-[11px] text-gray-700">
                                    <span className="font-medium">
                                      {inc.type === "Percentage" ? "%" : "₹"}
                                    </span>
                                  </td>
                                  <td className="px-3 py-2.5 text-[11px] text-right font-semibold">
                                    <span className="px-2 py-0.5 bg-green-50 text-green-600 rounded">
                                      {inc.type === "Percentage" 
                                        ? `${incrementValue}%` 
                                        : `₹${inc.value.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
                                      }
                                    </span>
                                  </td>
                                  <td className="px-3 py-2.5 text-[11px] text-right font-bold">
                                    <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded">
                                      ₹{inc.updatedRent.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                                    </span>
                                  </td>
                                  <td className="px-3 py-2.5 text-[10px] text-gray-600 font-mono">
                                    <div className="relative group/tooltip">
                                      <span className="truncate block max-w-[200px]">{inc.formula}</span>
                                      <div className="absolute left-0 bottom-full mb-2 hidden group-hover/tooltip:block w-64 bg-gray-900 text-white text-[9px] rounded px-2 py-1 z-50 whitespace-normal">
                                        {inc.formula}
                                      </div>
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Enhanced Summary Bar */}
                  <div className="bg-gradient-to-r from-slate-50 via-blue-50 to-purple-50 border-2 border-blue-200 rounded-lg px-4 py-3 shadow-sm">
                    <div className="flex items-center justify-between flex-wrap gap-x-5 gap-y-2 text-xs">
                      <div className="flex items-center gap-1.5">
                        <span className="text-gray-600 font-medium">Base Rent:</span>
                        <span className="font-bold text-gray-800">
                          ₹{parseFloat(formData.renterDetails?.rentAmount || "0").toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="h-4 w-px bg-gray-300"></div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-gray-600 font-medium">Increment:</span>
                        <span className={`font-bold ${parseFloat(formData.renterDetails?.incrementValue || "0") > 0 ? "text-green-600" : "text-gray-500"}`}>
                          {formData.renterDetails?.incrementFrequency === "No Increment" 
                            ? "N/A"
                            : formData.renterDetails?.incrementType === "Fixed Amount"
                              ? `₹${parseFloat(formData.renterDetails?.incrementValue || "0").toLocaleString("en-IN")}`
                              : `${formData.renterDetails?.incrementValue || "0"}%`}
                        </span>
                      </div>
                    <div className="h-4 w-px bg-gray-300"></div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-gray-600 font-medium">
                        Type:
                      </span>
                      <span className="font-bold text-gray-800">
                        {formData.renterDetails?.incrementFrequency === "No Increment" 
                          ? "N/A"
                          : formData.renterDetails?.incrementType || "Percentage"}
                      </span>
                    </div>
                    <div className="h-4 w-px bg-gray-300"></div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-gray-600 font-medium">
                        Frequency:
                      </span>
                      <span className="font-bold text-gray-800">
                        {formData.renterDetails
                          ?.incrementFrequency || "Yearly"}
                      </span>
                    </div>
                    <div className="h-4 w-px bg-gray-300"></div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-gray-600 font-medium">
                        Duration:
                      </span>
                      <span className="font-bold text-gray-800">
                        {formData.renterDetails
                          ?.agreementDateFrom &&
                        formData.renterDetails?.agreementDateTo
                          ? (() => {
                              const fromDate = new Date(
                                formData.renterDetails.agreementDateFrom,
                              );
                              const toDate = new Date(
                                formData.renterDetails.agreementDateTo,
                              );
                              if (toDate > fromDate) {
                                let years =
                                  toDate.getFullYear() -
                                  fromDate.getFullYear();
                                let months =
                                  toDate.getMonth() -
                                  fromDate.getMonth();
                                let days =
                                  toDate.getDate() -
                                  fromDate.getDate();
                                if (days < 0) {
                                  months--;
                                  const prevMonth = new Date(
                                    toDate.getFullYear(),
                                    toDate.getMonth(),
                                    0,
                                  );
                                  days += prevMonth.getDate();
                                }
                                if (months < 0) {
                                  years--;
                                  months += 12;
                                }
                                return `${years}Y ${months}M ${days}D`;
                              }
                              return "Invalid";
                            })()
                          : "Not Set"}
                      </span>
                    </div>
                      <div className="h-4 w-px bg-gray-300"></div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-gray-600 font-medium">Base Annual:</span>
                        <span className="font-bold text-blue-600">
                          ₹{(() => {
                            const baseRent = parseFloat(formData.renterDetails?.rentAmount || "0");
                            const incrementValue = parseFloat(formData.renterDetails?.incrementValue || "0");
                            const incrementType = formData.renterDetails?.incrementType || "Percentage";
                            const incrementFrequency = formData.renterDetails?.incrementFrequency || "Yearly";
                            const customDates = formData.renterDetails?.customIncrementDates || [];
                            
                            // If no increment or no increment value, just show base × 12
                            if (incrementFrequency === "No Increment" || !incrementValue || incrementValue <= 0) {
                              return (baseRent * 12).toLocaleString("en-IN", { minimumFractionDigits: 2 });
                            }
                            
                            const incrementAmount = incrementType === "Percentage" 
                              ? (baseRent * incrementValue) / 100 
                              : incrementValue;
                            
                            let totalAnnualRent = baseRent * 12;
                            
                            if (incrementFrequency === "Monthly") {
                              // Monthly: (Base × 12) + (Increment × 12)
                              totalAnnualRent = (baseRent * 12) + (incrementAmount * 12);
                            } else if (incrementFrequency === "Quarterly") {
                              const quarterlyRent = (baseRent * 3) + incrementAmount;
                              totalAnnualRent = quarterlyRent * 4;
                            } else if (incrementFrequency === "Yearly") {
                              totalAnnualRent = (baseRent * 12) + incrementAmount;
                            } else if (incrementFrequency === "Custom Date") {
                              totalAnnualRent = (baseRent * 12) + (incrementAmount * customDates.length);
                            }
                            
                            return totalAnnualRent.toLocaleString("en-IN", { minimumFractionDigits: 2 });
                          })()}
                        </span>
                      </div>
                      {/* Total Annual Rent (with increments) */}
                      {formData?.renterDetails?.incrementFrequency && 
                       formData?.renterDetails?.incrementFrequency !== "No Increment" &&
                       formData?.renterDetails?.incrementValue &&
                       parseFloat(formData?.renterDetails?.incrementValue || "0") > 0 && (
                        <>
                          <div className="h-4 w-px bg-gray-300"></div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-gray-600 font-medium">Total Annual Rent:</span>
                            <span className="font-bold text-purple-600">
                              ₹{(() => {
                                const baseRent = parseFloat(formData.renterDetails?.rentAmount || "0");
                                const incrementValue = parseFloat(formData.renterDetails?.incrementValue || "0");
                                const incrementType = formData.renterDetails?.incrementType || "Percentage";
                                const incrementFrequency = formData.renterDetails?.incrementFrequency || "Yearly";
                                const customDates = formData.renterDetails?.customIncrementDates || [];
                                
                                const incrementAmount = incrementType === "Percentage" 
                                  ? (baseRent * incrementValue) / 100 
                                  : incrementValue;
                                
                                let totalAnnualRent = baseRent * 12;
                                
                                if (incrementFrequency === "Monthly") {
                                  // Monthly: (Base × 12) + (Increment × 12)
                                  totalAnnualRent = (baseRent * 12) + (incrementAmount * 12);
                                } else if (incrementFrequency === "Quarterly") {
                                  const quarterlyRent = (baseRent * 3) + incrementAmount;
                                  totalAnnualRent = quarterlyRent * 4;
                                } else if (incrementFrequency === "Yearly") {
                                  totalAnnualRent = (baseRent * 12) + incrementAmount;
                                } else if (incrementFrequency === "Custom Date") {
                                  totalAnnualRent = (baseRent * 12) + (incrementAmount * customDates.length);
                                }
                                
                                return totalAnnualRent.toLocaleString("en-IN", { minimumFractionDigits: 2 });
                              })()}
                            </span>
                            <span className="text-[10px] text-green-600 font-semibold bg-green-50 px-1.5 py-0.5 rounded">
                              +₹{(() => {
                                const baseRent = parseFloat(formData.renterDetails?.rentAmount || "0");
                                const incrementValue = parseFloat(formData.renterDetails?.incrementValue || "0");
                                const incrementType = formData.renterDetails?.incrementType || "Percentage";
                                const incrementFrequency = formData.renterDetails?.incrementFrequency || "Yearly";
                                const customDates = formData.renterDetails?.customIncrementDates || [];
                                
                                const incrementAmount = incrementType === "Percentage" 
                                  ? (baseRent * incrementValue) / 100 
                                  : incrementValue;
                                
                                let totalAnnualRent = baseRent * 12;
                                
                                if (incrementFrequency === "Monthly") {
                                  // Monthly: (Base × 12) + (Increment × 12)
                                  totalAnnualRent = (baseRent * 12) + (incrementAmount * 12);
                                } else if (incrementFrequency === "Quarterly") {
                                  const quarterlyRent = (baseRent * 3) + incrementAmount;
                                  totalAnnualRent = quarterlyRent * 4;
                                } else if (incrementFrequency === "Yearly") {
                                  totalAnnualRent = (baseRent * 12) + incrementAmount;
                                } else if (incrementFrequency === "Custom Date") {
                                  totalAnnualRent = (baseRent * 12) + (incrementAmount * customDates.length);
                                }
                                
                                const increase = totalAnnualRent - (baseRent * 12);
                                return increase.toLocaleString("en-IN", { minimumFractionDigits: 2 });
                              })()}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
              </div>
            )}

                {/* Premium Button Animations Keyframes */}
                <style>{`
                  @keyframes neonPulse {
                    0%, 100% { box-shadow: 0 0 10px rgba(34, 211, 238, 0.4), 0 0 20px rgba(34, 211, 238, 0.2), 0 0 30px rgba(34, 211, 238, 0.1); }
                    50% { box-shadow: 0 0 15px rgba(34, 211, 238, 0.6), 0 0 30px rgba(34, 211, 238, 0.4), 0 0 45px rgba(34, 211, 238, 0.2); }
                  }
                  
                  @keyframes neonPulseLavender {
                    0%, 100% { box-shadow: 0 0 10px rgba(167, 139, 250, 0.4), 0 0 20px rgba(167, 139, 250, 0.2), 0 0 30px rgba(167, 139, 250, 0.1); }
                    50% { box-shadow: 0 0 15px rgba(167, 139, 250, 0.6), 0 0 30px rgba(167, 139, 250, 0.4), 0 0 45px rgba(167, 139, 250, 0.2); }
                  }
                  
                  @keyframes flip3D {
                    0% { transform: perspective(800px) rotateY(0deg) scale(1); }
                    50% { transform: perspective(800px) rotateY(180deg) scale(1.05); }
                    100% { transform: perspective(800px) rotateY(360deg) scale(1); }
                  }
                  
                  @keyframes ripple {
                    0% { transform: scale(0); opacity: 0.8; }
                    100% { transform: scale(2.5); opacity: 0; }
                  }
                  
                  @keyframes successGlow {
                    0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7); }
                    50% { transform: scale(1.05); box-shadow: 0 0 0 10px rgba(34, 197, 94, 0); }
                    100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
                  }
                  
                  @keyframes checkmarkShimmer {
                    0% { transform: scale(0) rotate(-45deg); opacity: 0; }
                    50% { transform: scale(1.2) rotate(-45deg); opacity: 1; }
                    100% { transform: scale(1) rotate(-45deg); opacity: 0; }
                  }
                  
                  @keyframes dissolveRipple {
                    0% { transform: scale(0); opacity: 0.6; }
                    100% { transform: scale(2); opacity: 0; }
                  }
                  
                  @keyframes bounceBack {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(0.95); }
                  }
                  
                  @keyframes slideUpFade {
                    0% { 
                      transform: scaleY(1) translateY(0); 
                      opacity: 1; 
                      max-height: 1000px;
                    }
                    50% {
                      opacity: 0.5;
                    }
                    100% { 
                      transform: scaleY(0.8) translateY(-20px); 
                      opacity: 0; 
                      max-height: 0;
                    }
                  }
                  
                  @keyframes fadeIn {
                    0% { opacity: 0; transform: translateY(10px); }
                    100% { opacity: 1; transform: translateY(0); }
                  }
                  
                  @keyframes shimmer {
                    0% { background-position: -200% 50%; }
                    100% { background-position: 200% 50%; }
                  }
                  
                  @keyframes slideIn {
                    0% { opacity: 0; transform: translateX(-10px); }
                    100% { opacity: 1; transform: translateX(0); }
                  }
                  
                  .btn-neon-glow {
                    animation: neonPulse 2s ease-in-out infinite;
                  }
                  
                  .btn-neon-glow-lavender {
                    animation: neonPulseLavender 2s ease-in-out infinite;
                  }
                  
                  .btn-flip {
                    animation: flip3D 600ms ease-in-out forwards, bounceBack 300ms ease-out 600ms forwards;
                  }
                  
                  .btn-success {
                    animation: successGlow 700ms ease-out forwards;
                  }
                  
                  .ripple-effect {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    width: 20px;
                    height: 20px;
                    border-radius: 50%;
                    background: radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%);
                    transform: translate(-50%, -50%) scale(0);
                    animation: ripple 500ms ease-out forwards;
                    pointer-events: none;
                  }
                  
                  .checkmark-shimmer {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    width: 16px;
                    height: 8px;
                    border-left: 3px solid #fff;
                    border-bottom: 3px solid #fff;
                    transform: translate(-50%, -60%) scale(0) rotate(-45deg);
                    animation: checkmarkShimmer 700ms ease-out forwards;
                    pointer-events: none;
                  }
                  
                  .dissolve-ripple {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    width: 30px;
                    height: 30px;
                    border-radius: 50%;
                    background: radial-gradient(circle, rgba(156,163,175,0.6) 0%, rgba(156,163,175,0) 70%);
                    transform: translate(-50%, -50%) scale(0);
                    animation: dissolveRipple 600ms ease-out forwards;
                    pointer-events: none;
                  }
                `}</style>

                {/* Footer Buttons */}
                <div className="flex items-center justify-end gap-3 pt-2">
                  <Button
                    onClick={() => {
                      setCancelButtonFlipped(true);
                      setCancelButtonDismiss(true);
                      
                      setTimeout(() => {
                        setCancelButtonFlipped(false);
                        setCancelButtonDismiss(false);
                        onClose();
                      }, 600);
                    }}
                    variant="outline"
                    className={`
                      relative overflow-hidden
                      border-2 px-8 h-10 rounded-lg font-semibold text-sm
                      transition-all duration-500
                      ${cancelButtonFlipped ? 'btn-flip' : ''}
                      border-red-300 hover:border-red-400
                      bg-gradient-to-r from-red-50 to-red-100
                      hover:from-red-100 hover:to-red-200
                      btn-neon-glow-lavender
                      hover:scale-105 hover:shadow-[0_0_25px_rgba(239,68,68,0.5)]
                      hover:[transform:perspective(800px)_rotateX(2deg)]
                      active:scale-95
                    `}
                  >
                    {cancelButtonDismiss && <div className="dissolve-ripple" />}
                    <span className="relative z-10">Cancel</span>
                  </Button>
                  <Button
                    onClick={() => {
                      setAddButtonFlipped(true);
                      
                      setTimeout(() => {
                        const errors = [];
                        if (
                          !formData.renterDetails?.renterName?.trim()
                        )
                          errors.push("Renter Name is required");
                        if (
                          !formData.renterDetails?.rentAmount ||
                          parseFloat(
                            formData.renterDetails.rentAmount,
                          ) <= 0
                        )
                          errors.push(
                            "Rent Amount must be greater than 0",
                          );
                        if (
                          !formData.renterDetails
                            ?.agreementDateFrom
                        )
                          errors.push(
                            "Agreement Start Date is required",
                          );
                        if (
                          !formData.renterDetails?.agreementDateTo
                        )
                          errors.push(
                            "Agreement End Date is required",
                          );
                        if (
                          formData.renterDetails
                            ?.agreementDateFrom &&
                          formData.renterDetails?.agreementDateTo
                        ) {
                          const fromDate = new Date(
                            formData.renterDetails.agreementDateFrom,
                          );
                          const toDate = new Date(
                            formData.renterDetails.agreementDateTo,
                          );
                          if (toDate <= fromDate)
                            errors.push(
                              "End date must be after start date",
                            );
                        }

                        if (errors.length > 0) {
                          setAddButtonFlipped(false);
                          Swal.fire({
                          title: "Validation Error",
                          html:
                            "<ul style='text-align: left; padding-left: 20px;'>" +
                            errors
                              .map((err) => `<li>${err}</li>`)
                              .join("") +
                            "</ul>",
                          icon: "error",
                          confirmButtonText: "OK",
                          confirmButtonColor: "#EF4444",
                        });
                        setAddButtonFlipped(false);
                        return;
                      }
                      
                      setAddButtonSuccess(true);

                      const fromDate = new Date(
                        formData.renterDetails.agreementDateFrom,
                      );
                      const toDate = new Date(
                        formData.renterDetails.agreementDateTo,
                      );
                      let years =
                        toDate.getFullYear() -
                        fromDate.getFullYear();
                      let months =
                        toDate.getMonth() - fromDate.getMonth();
                      let days =
                        toDate.getDate() - fromDate.getDate();
                        if (days < 0) {
                          months--;
                          const prevMonth = new Date(
                            toDate.getFullYear(),
                            toDate.getMonth(),
                            0,
                          );
                          days += prevMonth.getDate();
                        }
                        if (months < 0) {
                          years--;
                          months += 12;
                        }

                        const rentAmount = parseFloat(
                          formData.renterDetails.rentAmount,
                        );
                        const annualRent = rentAmount * 12;

                        const renterData = {
                          agreementId:
                            formData.renterDetails.agreementId ||
                            `AGR-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 99999) + 1).padStart(5, "0")}`,
                          renterName:
                            formData.renterDetails.renterName,
                          agreementDateFrom:
                            formData.renterDetails
                              .agreementDateFrom,
                          agreementDateTo:
                            formData.renterDetails
                              .agreementDateTo,
                          duration: `${years}Y ${months}M ${days}D`,
                          rentSource:
                            formData.renterDetails.rentSource ||
                            "agreement",
                          rentAmount: rentAmount,
                          annualRentTotal: annualRent,
                          incrementFrequency:
                            formData.renterDetails
                              .incrementFrequency || "Yearly",
                          incrementType:
                            formData.renterDetails
                              .incrementType || "Percentage",
                          incrementValue:
                            formData.renterDetails
                              .incrementValue || "0",
                          addedAt: new Date().toISOString(),
                        };

                        console.log(
                          "✅ Renter Agreement Added:",
                          renterData,
                        );

                        Swal.fire({
                          html: '<div style="text-align: center; padding: 20px;">🎉 Renter details added successfully!</div>',
                          background: "#D1FAE5",
                          showConfirmButton: false,
                          timer: 2000,
                          timerProgressBar: true,
                          position: "center",
                          toast: false,
                          backdrop: true,
                          customClass: {
                            popup: "rounded-xl shadow-2xl",
                            htmlContainer:
                              "text-green-800 font-semibold text-lg",
                          },
                        });

                        setFormData((prev: any) => ({
                          ...prev,
                          renterDetails: {
                            agreementId: "",
                            renterName: "",
                            agreementDateFrom: "",
                            agreementDateTo: "",
                            rentSource: "agreement",
                            rentAmount: "",
                            incrementFrequency: "Yearly",
                            incrementType: "Percentage",
                            incrementValue: "",
                          },
                        }));

                        onClose();
                        if (onRenterAdd)
                          onRenterAdd(
                            renterData.renterName,
                            annualRent,
                          );
                        
                        setTimeout(() => {
                          setAddButtonFlipped(false);
                          setAddButtonSuccess(false);
                        }, 1300);
                      }, 300);
                    }}
                    className={`
                      relative overflow-hidden
                      px-8 h-10 rounded-lg font-semibold text-sm
                      transition-all duration-500
                      ${addButtonFlipped ? 'btn-flip' : ''}
                      ${addButtonSuccess ? 'btn-success' : ''}
                      bg-gradient-to-r from-green-600 via-emerald-600 to-cyan-600
                      hover:from-green-700 hover:via-emerald-700 hover:to-cyan-700
                      text-white shadow-md
                      btn-neon-glow
                      hover:scale-105 hover:shadow-[0_0_30px_rgba(34,211,238,0.6)]
                      hover:[transform:perspective(800px)_rotateX(3deg)]
                      active:scale-95
                    `}
                  >
                    {addButtonFlipped && <div className="ripple-effect" />}
                    {addButtonSuccess && <div className="checkmark-shimmer" />}
                    <span className="relative z-10">Add</span>
                  </Button>
                </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RenterManagementDialog;