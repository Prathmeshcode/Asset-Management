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
import { Building2, TrendingUp } from "lucide-react";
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

interface RenterManagementDialogProps {
  open: boolean;
  onClose: () => void;
  propertyInfo: {
    propertyName: string;
    floorNumber: string;
    zone: string;
  };
  onRenterAdd?: (renterName: string, annualRent: number) => void;
}

const RenterManagementDialog: React.FC<RenterManagementDialogProps> = ({
  open,
  onClose,
  propertyInfo,
  onRenterAdd,
}) => {
  const [formData, setFormData] = useState<any>({
    renterDetails: {
      agreementId: "",
      renterName: "",
      agreementDateFrom: "",
      agreementDateTo: "",
      agreementType: "Yearly",
      incrementRent: "",
      rentFrequency: "Monthly",
      rentSource: "agreement",
      rentAmount: "",
      incrementFrequency: "Yearly",
      incrementType: "Percentage",
      flatAmount: "",
      customAmount: "",
      customIncrementDate: "",
    },
  });

  return (
    <Dialog open={open} onOpenChange={(openState) => !openState && onClose()}>
      <DialogContent className="max-w-[1200px] max-h-[90vh] overflow-y-auto p-0">
        <DialogTitle className="sr-only">Renter Agreement Details</DialogTitle>
        <DialogDescription className="sr-only">
          Add renter agreement information
        </DialogDescription>

        <div className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30 px-6 py-5 sticky top-0 z-10">
          {/* Compact Card Container with Animated Border */}
          <div className="bg-white rounded-[14px] shadow-md hover:shadow-xl transition-all duration-300 border-2 border-gray-200 hover:border-blue-400 relative group overflow-hidden">
            {/* Animated Border Glow */}
            <div className="absolute inset-0 rounded-[14px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-r from-blue-400/20 via-purple-400/20 to-blue-400/20 blur-sm"></div>
            
            {/* Content */}
            <div className="relative z-10">
              {/* Top Info Bar */}
              <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border-b border-gray-200 px-5 py-3.5">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-4 flex-wrap">
                    {/* Property Name */}
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-sm">
                        <Building2 className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Property</div>
                        <div className="text-sm font-semibold text-gray-800">{propertyInfo.propertyName}</div>
                      </div>
                    </div>
                    
                    <div className="h-8 w-px bg-gray-300"></div>
                    
                    {/* Floor */}
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center shadow-sm">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Floor</div>
                        <div className="text-sm font-semibold text-gray-800">{propertyInfo.floorNumber}</div>
                      </div>
                    </div>
                    
                    <div className="h-8 w-px bg-gray-300"></div>
                    
                    {/* Zone */}
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center shadow-sm">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Zone</div>
                        <div className="text-sm font-semibold text-gray-800">{propertyInfo.zone}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Grid - Compact Layout */}
              <div className="p-5 space-y-4">
                {/* Row 1: Agreement ID, Duration, Type, Increment % */}
                <div className="grid grid-cols-12 gap-3">
                  {/* Agreement ID */}
                  <div className="col-span-3">
                    <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                      Agreement ID / Reference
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
                        placeholder="AGR-2025-00125"
                      />
                      <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-blue-500 to-purple-500 group-focus-within/input:w-full transition-all duration-300"></div>
                    </div>
                  </div>

                  {/* Agreement Duration */}
                  <div className="col-span-5">
                    <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                      Agreement Duration (From – To) <span className="text-red-500">*</span>
                    </Label>
                    <div className="flex items-center gap-2">
                      <div className="relative flex-1 group/input">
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
                        <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                          <line x1="16" y1="2" x2="16" y2="6"></line>
                          <line x1="8" y1="2" x2="8" y2="6"></line>
                          <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-blue-500 to-purple-500 group-focus-within/input:w-full transition-all duration-300"></div>
                      </div>
                      <span className="text-xs text-gray-400 font-medium">to</span>
                      <div className="relative flex-1 group/input">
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
                        <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                          <line x1="16" y1="2" x2="16" y2="6"></line>
                          <line x1="8" y1="2" x2="8" y2="6"></line>
                          <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-blue-500 to-purple-500 group-focus-within/input:w-full transition-all duration-300"></div>
                      </div>
                    </div>
                    {formData.renterDetails?.agreementDateFrom && formData.renterDetails?.agreementDateTo && (() => {
                      const fromDate = new Date(formData.renterDetails.agreementDateFrom);
                      const toDate = new Date(formData.renterDetails.agreementDateTo);
                      if (toDate > fromDate) {
                        let years = toDate.getFullYear() - fromDate.getFullYear();
                        let months = toDate.getMonth() - fromDate.getMonth();
                        let days = toDate.getDate() - fromDate.getDate();
                        if (days < 0) {
                          months--;
                          const prevMonth = new Date(toDate.getFullYear(), toDate.getMonth(), 0);
                          days += prevMonth.getDate();
                        }
                        if (months < 0) {
                          years--;
                          months += 12;
                        }
                        return (
                          <div className="mt-1.5 text-[10px] font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded inline-block">
                            📅 Duration: {years}Y {months}M {days}D
                          </div>
                        );
                      }
                      return null;
                    })()}
                  </div>

                  {/* Agreement Type */}
                  <div className="col-span-2">
                    <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                      Agreement Type
                    </Label>
                    <Select
                      value={formData.renterDetails?.agreementType || "Yearly"}
                      onValueChange={(value) =>
                        setFormData((prev: any) => ({
                          ...prev,
                          renterDetails: {
                            ...prev.renterDetails,
                            agreementType: value,
                          },
                        }))
                      }
                    >
                      <SelectTrigger className="h-9 text-xs bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 hover:border-blue-300 transition-all">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Yearly">Yearly</SelectItem>
                        <SelectItem value="Quarterly">Quarterly</SelectItem>
                        <SelectItem value="Monthly">Monthly</SelectItem>
                        <SelectItem value="Custom">Custom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Increment % */}
                  <div className="col-span-2">
                    <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                      Increment %
                    </Label>
                    <div className="relative group/input">
                      <Input
                        type="number"
                        min="0"
                        step="0.1"
                        value={formData.renterDetails?.incrementRent || ""}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (value === "" || /^\d+\.?\d{0,1}$/.test(value)) {
                            setFormData((prev: any) => ({
                              ...prev,
                              renterDetails: {
                                ...prev.renterDetails,
                                incrementRent: value,
                              },
                            }));
                          }
                        }}
                        className="h-9 text-sm bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300 transition-all"
                        placeholder="0.0"
                      />
                      <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-blue-500 to-purple-500 group-focus-within/input:w-full transition-all duration-300"></div>
                    </div>
                  </div>
                </div>

                {/* Row 2: Renter Name, Rent Frequency, Rent Source, Rent Amount */}
                <div className="grid grid-cols-12 gap-3">
                  {/* Renter Name */}
                  <div className="col-span-4">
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

                  {/* Rent Frequency */}
                  <div className="col-span-3">
                    <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                      Rent Frequency
                    </Label>
                    <Select
                      value={formData.renterDetails?.rentFrequency || "Monthly"}
                      onValueChange={(value) =>
                        setFormData((prev: any) => ({
                          ...prev,
                          renterDetails: {
                            ...prev.renterDetails,
                            rentFrequency: value,
                          },
                        }))
                      }
                    >
                      <SelectTrigger className="h-9 text-xs bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 hover:border-blue-300 transition-all">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Monthly">Monthly</SelectItem>
                        <SelectItem value="Quarterly">Quarterly</SelectItem>
                        <SelectItem value="Half-Yearly">Half-Yearly</SelectItem>
                        <SelectItem value="Yearly">Yearly</SelectItem>
                        <SelectItem value="Custom Date">Custom Date</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Rent Source - Segmented Control */}
                  <div className="col-span-2">
                    <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                      Rent Source
                    </Label>
                    <div className="flex items-center gap-1 h-9 bg-gray-100 rounded-lg p-0.5">
                      <button
                        onClick={() =>
                          setFormData((prev: any) => ({
                            ...prev,
                            renterDetails: {
                              ...prev.renterDetails,
                              rentSource: "agreement",
                            },
                          }))
                        }
                        className={`flex-1 px-2 py-1.5 rounded-md text-[11px] font-semibold transition-all duration-200 ${
                          (formData.renterDetails?.rentSource || "agreement") === "agreement"
                            ? "bg-white text-blue-600 shadow-sm"
                            : "text-gray-600 hover:text-gray-800"
                        }`}
                      >
                        Agreement
                      </button>
                      <button
                        onClick={() =>
                          setFormData((prev: any) => ({
                            ...prev,
                            renterDetails: {
                              ...prev.renterDetails,
                              rentSource: "survey",
                            },
                          }))
                        }
                        className={`flex-1 px-2 py-1.5 rounded-md text-[11px] font-semibold transition-all duration-200 ${
                          formData.renterDetails?.rentSource === "survey"
                            ? "bg-white text-blue-600 shadow-sm"
                            : "text-gray-600 hover:text-gray-800"
                        }`}
                      >
                        Survey
                      </button>
                    </div>
                  </div>

                  {/* Rent Amount */}
                  <div className="col-span-3">
                    <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                      Rent Amount <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative group/input">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-semibold">₹</span>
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
                    <div className="mt-1 text-[10px] text-gray-500 font-medium">
                      💰 Annual: ₹{(parseFloat(formData.renterDetails?.rentAmount || "0") * 12).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                    </div>
                  </div>
                </div>

                {/* Row 3: Rent Increment Logic */}
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="text-xs font-bold text-gray-700 mb-3 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                    Rent Increment Logic
                  </h3>
                  <div className="grid grid-cols-12 gap-3">
                    {/* Increment Frequency */}
                    <div className="col-span-4">
                      <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                        Increment Frequency
                      </Label>
                      <Select
                        value={formData.renterDetails?.incrementFrequency || "Yearly"}
                        onValueChange={(value) =>
                          setFormData((prev: any) => ({
                            ...prev,
                            renterDetails: {
                              ...prev.renterDetails,
                              incrementFrequency: value,
                            },
                          }))
                        }
                      >
                        <SelectTrigger className="h-9 text-xs bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 hover:border-blue-300 transition-all">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="No Increment">No Increment</SelectItem>
                          <SelectItem value="Monthly">Monthly</SelectItem>
                          <SelectItem value="Yearly">Yearly</SelectItem>
                          <SelectItem value="Quarterly">Quarterly</SelectItem>
                          <SelectItem value="Custom Date">Custom Date</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Custom Date Picker (shown when Custom Date is selected) */}
                    {formData.renterDetails?.incrementFrequency === "Custom Date" && (
                      <div className="col-span-3">
                        <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                          Custom Date
                        </Label>
                        <div className="relative group/input">
                          <Input
                            type="date"
                            value={formData.renterDetails?.customIncrementDate || ""}
                            onChange={(e) =>
                              setFormData((prev: any) => ({
                                ...prev,
                                renterDetails: {
                                  ...prev.renterDetails,
                                  customIncrementDate: e.target.value,
                                },
                              }))
                            }
                            className="h-9 text-xs bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300 transition-all pr-9"
                            style={{ colorScheme: "light" }}
                          />
                          <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                          </svg>
                        </div>
                      </div>
                    )}

                    {/* Increment Type */}
                    <div className={formData.renterDetails?.incrementFrequency === "Custom Date" ? "col-span-5" : "col-span-4"}>
                      <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                        Increment Type
                      </Label>
                      <Select
                        value={formData.renterDetails?.incrementType || "Percentage"}
                        onValueChange={(value) =>
                          setFormData((prev: any) => ({
                            ...prev,
                            renterDetails: {
                              ...prev.renterDetails,
                              incrementType: value,
                            },
                          }))
                        }
                      >
                        <SelectTrigger className="h-9 text-xs bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 hover:border-blue-300 transition-all">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Percentage">Percentage</SelectItem>
                          <SelectItem value="Flat Amount">Flat Amount</SelectItem>
                          <SelectItem value="Custom Amount Rule">Custom Amount Rule</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Conditional fields based on Increment Type */}
                    {formData.renterDetails?.incrementType === "Flat Amount" && (
                      <div className="col-span-4">
                        <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                          Flat Amount (₹)
                        </Label>
                        <div className="relative group/input">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-semibold">₹</span>
                          <Input
                            type="number"
                            min="0"
                            value={formData.renterDetails?.flatAmount || ""}
                            onChange={(e) =>
                              setFormData((prev: any) => ({
                                ...prev,
                                renterDetails: {
                                  ...prev.renterDetails,
                                  flatAmount: e.target.value,
                                },
                              }))
                            }
                            className="h-9 text-sm bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300 transition-all pl-8"
                            placeholder="0.00"
                          />
                        </div>
                      </div>
                    )}

                    {formData.renterDetails?.incrementType === "Custom Amount Rule" && (
                      <div className="col-span-4">
                        <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                          Custom Amount (₹)
                        </Label>
                        <div className="relative group/input">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-semibold">₹</span>
                          <Input
                            type="number"
                            min="0"
                            value={formData.renterDetails?.customAmount || ""}
                            onChange={(e) =>
                              setFormData((prev: any) => ({
                                ...prev,
                                renterDetails: {
                                  ...prev.renterDetails,
                                  customAmount: e.target.value,
                                },
                              }))
                            }
                            className="h-9 text-sm bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300 transition-all pl-8"
                            placeholder="0.00"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Next Year Rent Calculation Preview */}
                  {formData.renterDetails?.incrementFrequency !== "No Increment" && (() => {
                    const rentAmount = parseFloat(formData.renterDetails?.rentAmount || "0");
                    const incrementPercent = parseFloat(formData.renterDetails?.incrementRent || "0");
                    const incrementType = formData.renterDetails?.incrementType || "Percentage";
                    const flatAmount = parseFloat(formData.renterDetails?.flatAmount || "0");
                    const customAmount = parseFloat(formData.renterDetails?.customAmount || "0");
                    
                    let nextYearMonthlyRent = rentAmount;
                    
                    if (incrementType === "Percentage") {
                      nextYearMonthlyRent = rentAmount + (rentAmount * incrementPercent / 100);
                    } else if (incrementType === "Flat Amount") {
                      nextYearMonthlyRent = rentAmount + flatAmount;
                    } else if (incrementType === "Custom Amount Rule") {
                      nextYearMonthlyRent = customAmount || rentAmount;
                    }
                    
                    const nextYearAnnualRent = nextYearMonthlyRent * 12;
                    
                    return (
                      <div className="mt-3 bg-white border border-blue-200 rounded-lg px-3 py-2.5">
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <span className="text-gray-600 font-medium">Next Year Monthly Rent:</span>
                            <span className="font-bold text-blue-600">
                              ₹{nextYearMonthlyRent.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                            </span>
                          </div>
                          <div className="h-3 w-px bg-gray-300"></div>
                          <div className="flex items-center gap-2">
                            <span className="text-gray-600 font-medium">Next Year Annual Rent:</span>
                            <span className="font-bold text-purple-600">
                              ₹{nextYearAnnualRent.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Bottom Summary Bar */}
                <div className="bg-gradient-to-r from-slate-50 via-blue-50 to-purple-50 border-2 border-blue-200 rounded-lg px-4 py-3 shadow-sm">
                  <div className="flex items-center justify-between flex-wrap gap-x-5 gap-y-2 text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="text-gray-600 font-medium">Current Rent:</span>
                      <span className="font-bold text-gray-800">
                        ₹{parseFloat(formData.renterDetails?.rentAmount || "0").toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                    
                    <div className="h-4 w-px bg-gray-300"></div>
                    
                    <div className="flex items-center gap-1.5">
                      <span className="text-gray-600 font-medium">Increment %:</span>
                      <span className={`font-bold ${parseFloat(formData.renterDetails?.incrementRent || "0") > 0 ? "text-green-600" : "text-gray-500"}`}>
                        {formData.renterDetails?.incrementRent || "0.0"}%
                      </span>
                    </div>
                    
                    <div className="h-4 w-px bg-gray-300"></div>
                    
                    <div className="flex items-center gap-1.5">
                      <span className="text-gray-600 font-medium">Type:</span>
                      <span className="font-bold text-gray-800">{formData.renterDetails?.agreementType || "Yearly"}</span>
                    </div>
                    
                    <div className="h-4 w-px bg-gray-300"></div>
                    
                    <div className="flex items-center gap-1.5">
                      <span className="text-gray-600 font-medium">Duration:</span>
                      <span className="font-bold text-gray-800">
                        {formData.renterDetails?.agreementDateFrom && formData.renterDetails?.agreementDateTo ? (() => {
                          const fromDate = new Date(formData.renterDetails.agreementDateFrom);
                          const toDate = new Date(formData.renterDetails.agreementDateTo);
                          if (toDate > fromDate) {
                            let years = toDate.getFullYear() - fromDate.getFullYear();
                            let months = toDate.getMonth() - fromDate.getMonth();
                            let days = toDate.getDate() - fromDate.getDate();
                            if (days < 0) {
                              months--;
                              const prevMonth = new Date(toDate.getFullYear(), toDate.getMonth(), 0);
                              days += prevMonth.getDate();
                            }
                            if (months < 0) {
                              years--;
                              months += 12;
                            }
                            return `${years}Y ${months}M ${days}D`;
                          }
                          return "Invalid";
                        })() : "Not Set"}
                      </span>
                    </div>
                    
                    <div className="h-4 w-px bg-gray-300"></div>
                    
                    <div className="flex items-center gap-1.5">
                      <span className="text-gray-600 font-medium">Annual Rent Total:</span>
                      <span className="font-bold text-blue-600">
                        ₹{(parseFloat(formData.renterDetails?.rentAmount || "0") * 12).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-end gap-3 pt-2">
                  <Button
                    onClick={onClose}
                    variant="outline"
                    className="border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 px-8 h-10 rounded-lg font-semibold text-sm transition-all duration-200 hover:scale-105 hover:shadow-md"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={() => {
                      // Validation
                      const errors = [];

                      if (!formData.renterDetails?.renterName?.trim()) {
                        errors.push("Renter Name is required");
                      }

                      if (!formData.renterDetails?.rentAmount || parseFloat(formData.renterDetails.rentAmount) <= 0) {
                        errors.push("Rent Amount must be greater than 0");
                      }

                      if (!formData.renterDetails?.agreementDateFrom) {
                        errors.push("Agreement Start Date is required");
                      }

                      if (!formData.renterDetails?.agreementDateTo) {
                        errors.push("Agreement End Date is required");
                      }

                      if (formData.renterDetails?.agreementDateFrom && formData.renterDetails?.agreementDateTo) {
                        const fromDate = new Date(formData.renterDetails.agreementDateFrom);
                        const toDate = new Date(formData.renterDetails.agreementDateTo);
                        if (toDate <= fromDate) {
                          errors.push("End date must be after start date");
                        }
                      }

                      if (errors.length > 0) {
                        // Show validation errors with SweetAlert2
                        Swal.fire({
                          title: "Validation Error",
                          html: "<ul style='text-align: left; padding-left: 20px;'>" + 
                                errors.map(err => `<li>${err}</li>`).join("") + 
                                "</ul>",
                          icon: "error",
                          confirmButtonText: "OK",
                          confirmButtonColor: "#EF4444",
                        });
                        return;
                      }

                      // Calculate duration
                      const fromDate = new Date(formData.renterDetails.agreementDateFrom);
                      const toDate = new Date(formData.renterDetails.agreementDateTo);
                      let years = toDate.getFullYear() - fromDate.getFullYear();
                      let months = toDate.getMonth() - fromDate.getMonth();
                      let days = toDate.getDate() - fromDate.getDate();

                      if (days < 0) {
                        months--;
                        const prevMonth = new Date(toDate.getFullYear(), toDate.getMonth(), 0);
                        days += prevMonth.getDate();
                      }

                      if (months < 0) {
                        years--;
                        months += 12;
                      }

                      // Calculate annual rent
                      const rentAmount = parseFloat(formData.renterDetails.rentAmount);
                      const annualRent = rentAmount * 12;

                      // Prepare renter data
                      const renterData = {
                        agreementId: formData.renterDetails.agreementId || `AGR-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 99999) + 1).padStart(5, "0")}`,
                        renterName: formData.renterDetails.renterName,
                        agreementDateFrom: formData.renterDetails.agreementDateFrom,
                        agreementDateTo: formData.renterDetails.agreementDateTo,
                        duration: `${years}Y ${months}M ${days}D`,
                        agreementType: formData.renterDetails.agreementType || "Yearly",
                        incrementRent: formData.renterDetails.incrementRent || "0.0",
                        rentFrequency: formData.renterDetails.rentFrequency || "Monthly",
                        rentSource: formData.renterDetails.rentSource || "agreement",
                        rentAmount: rentAmount,
                        annualRentTotal: annualRent,
                        incrementFrequency: formData.renterDetails.incrementFrequency || "Yearly",
                        incrementType: formData.renterDetails.incrementType || "Percentage",
                        addedAt: new Date().toISOString(),
                      };

                      // Log success
                      console.log("✅ Renter Agreement Added:", renterData);

                      // Success feedback
                      Swal.fire({
                        html: '<div style="text-align: center; padding: 20px;">🎉 Renter details added successfully!</div>',
                        background: '#D1FAE5',
                        showConfirmButton: false,
                        timer: 2000,
                        timerProgressBar: true,
                        position: 'center',
                        toast: false,
                        backdrop: true,
                        customClass: {
                          popup: 'rounded-xl shadow-2xl',
                          htmlContainer: 'text-green-800 font-semibold text-lg'
                        },
                        showClass: {
                          popup: 'animate__animated animate__fadeIn animate__faster'
                        },
                        hideClass: {
                          popup: 'animate__animated animate__fadeOut animate__faster'
                        }
                      });

                      // Reset form
                      setFormData((prev: any) => ({
                        ...prev,
                        renterDetails: {
                          agreementId: "",
                          renterName: "",
                          agreementDateFrom: "",
                          agreementDateTo: "",
                          agreementType: "Yearly",
                          incrementRent: "",
                          rentFrequency: "Monthly",
                          rentSource: "agreement",
                          rentAmount: "",
                          incrementFrequency: "Yearly",
                          incrementType: "Percentage",
                        },
                      }));

                      // Close dialog
                      onClose();

                      // Call onRenterAdd callback if provided
                      if (onRenterAdd) {
                        onRenterAdd(renterData.renterName, annualRent);
                      }
                    }}
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 h-10 rounded-lg shadow-md font-semibold text-sm transition-all duration-200 hover:scale-105 hover:shadow-lg"
                  >
                    Add
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Animation Styles */}
          <style dangerouslySetInnerHTML={{
            __html: `
              @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
              }
            `
          }} />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RenterManagementDialog;