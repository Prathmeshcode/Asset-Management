import React from "react";
import { Info } from "lucide-react";
import { Label } from "./ui/label";

interface RentIncrementCalculatorProps {
  formData: any;
  setFormData: (updater: (prev: any) => any) => void;
}

export const RentIncrementCalculator: React.FC<RentIncrementCalculatorProps> = ({
  formData,
  setFormData,
}) => {
  // Helper function to calculate increments with compound logic
  const calculateYearlyIncrements = () => {
    const rentAmount = parseFloat(formData.renterDetails?.rentAmount || "0");
    const incrementValue = parseFloat(formData.renterDetails?.incrementValue || "0");
    const incrementType = formData.renterDetails?.incrementType || "Percentage";
    const incrementFrequency = formData.renterDetails?.incrementFrequency || "Yearly";
    const isCompounding = formData.renterDetails?.isCompounding || false;
    const startDate = new Date(formData.renterDetails?.agreementDateFrom);
    const endDate = new Date(formData.renterDetails?.agreementDateTo);

    if (rentAmount <= 0 || incrementValue <= 0) return [];

    const yearlyData: any[] = [];
    let currentRent = rentAmount;
    let currentDate = new Date(startDate);
    const yearMap = new Map();

    // Helper to get increment amount
    const getIncrementAmount = (baseAmount: number) => {
      return incrementType === "Percentage"
        ? (baseAmount * incrementValue) / 100
        : incrementValue;
    };

    // Process periods based on frequency
    if (incrementFrequency === "Monthly") {
      while (currentDate <= endDate) {
        const year = currentDate.getFullYear();
        if (!yearMap.has(year)) {
          yearMap.set(year, {
            year,
            baseRent: currentRent,
            periods: [],
            startingRent: currentRent,
          });
        }

        const yearData = yearMap.get(year);
        const increment = getIncrementAmount(isCompounding ? currentRent : rentAmount);
        const newRent = currentRent + increment;

        yearData.periods.push({
          date: new Date(currentDate),
          rent: newRent,
          increment,
        });

        if (isCompounding) currentRent = newRent;

        currentDate.setMonth(currentDate.getMonth() + 1);
      }
    } else if (incrementFrequency === "Quarterly") {
      while (currentDate <= endDate) {
        const year = currentDate.getFullYear();
        if (!yearMap.has(year)) {
          yearMap.set(year, {
            year,
            baseRent: currentRent,
            periods: [],
            startingRent: currentRent,
          });
        }

        const yearData = yearMap.get(year);
        const increment = getIncrementAmount(isCompounding ? currentRent : rentAmount);
        const newRent = isCompounding ? currentRent + increment : currentRent + increment;

        yearData.periods.push({
          date: new Date(currentDate),
          rent: newRent,
          increment,
        });

        if (isCompounding) currentRent = newRent;

        currentDate.setMonth(currentDate.getMonth() + 3);
      }
    } else if (incrementFrequency === "Half-Yearly") {
      while (currentDate <= endDate) {
        const year = currentDate.getFullYear();
        if (!yearMap.has(year)) {
          yearMap.set(year, {
            year,
            baseRent: currentRent,
            periods: [],
            startingRent: currentRent,
          });
        }

        const yearData = yearMap.get(year);
        const increment = getIncrementAmount(isCompounding ? currentRent : rentAmount);
        const newRent = currentRent + increment;

        yearData.periods.push({
          date: new Date(currentDate),
          rent: newRent,
          increment,
        });

        if (isCompounding) currentRent = newRent;

        currentDate.setMonth(currentDate.getMonth() + 6);
      }
    } else if (incrementFrequency === "Yearly") {
      while (currentDate <= endDate) {
        const year = currentDate.getFullYear();
        if (!yearMap.has(year)) {
          yearMap.set(year, {
            year,
            baseRent: currentRent,
            periods: [],
            startingRent: currentRent,
          });
        }

        const yearData = yearMap.get(year);
        const increment = getIncrementAmount(isCompounding ? currentRent : rentAmount);
        const newRent = currentRent + increment;

        yearData.periods.push({
          date: new Date(currentDate),
          rent: newRent,
          increment,
        });

        if (isCompounding) currentRent = newRent;

        currentDate.setFullYear(currentDate.getFullYear() + 1);
      }
    } else if (incrementFrequency === "Custom Date") {
      const customDates = formData.renterDetails?.customIncrementDates || [];
      customDates.forEach((dateStr: string) => {
        const customDate = new Date(dateStr);
        if (customDate >= startDate && customDate <= endDate) {
          const year = customDate.getFullYear();
          if (!yearMap.has(year)) {
            yearMap.set(year, {
              year,
              baseRent: currentRent,
              periods: [],
              startingRent: currentRent,
            });
          }

          const yearData = yearMap.get(year);
          const increment = getIncrementAmount(isCompounding ? currentRent : rentAmount);
          const newRent = currentRent + increment;

          yearData.periods.push({
            date: customDate,
            rent: newRent,
            increment,
          });

          if (isCompounding) currentRent = newRent;
        }
      });
    }

    // Calculate yearly totals
    yearMap.forEach((yearData, year) => {
      const totalRentCollected = yearData.periods.reduce(
        (sum: number, p: any) => sum + p.rent * (incrementFrequency === "Monthly" ? 1 : incrementFrequency === "Quarterly" ? 3 : incrementFrequency === "Half-Yearly" ? 6 : 12),
        0
      );
      const totalIncrement = yearData.periods.reduce((sum: number, p: any) => sum + p.increment, 0);
      const finalRent =
        yearData.periods.length > 0
          ? yearData.periods[yearData.periods.length - 1].rent
          : yearData.baseRent;

      yearlyData.push({
        year,
        baseRent: yearData.startingRent,
        totalIncrement,
        finalRent,
        totalRentCollected,
        periodCount: yearData.periods.length,
      });
    });

    return yearlyData.sort((a, b) => a.year - b.year);
  };

  // Calculate preview values
  const calculatePreview = () => {
    const baseRent = parseFloat(formData?.renterDetails?.rentAmount || "0");
    const incrementValue = parseFloat(formData?.renterDetails?.incrementValue || "0");
    const incrementType = formData?.renterDetails?.incrementType || "Percentage";
    const incrementFrequency = formData?.renterDetails?.incrementFrequency || "Yearly";
    const isCompounding = formData?.renterDetails?.isCompounding || false;
    const customDates = formData?.renterDetails?.customIncrementDates || [];

    const incrementAmount =
      incrementType === "Percentage" ? (baseRent * incrementValue) / 100 : incrementValue;

    let nextPeriodRent = baseRent;
    let annualRent = baseRent * 12;

    if (incrementFrequency === "Monthly") {
      if (isCompounding) {
        let totalAnnual = 0;
        let currentRent = baseRent;
        for (let i = 0; i < 12; i++) {
          currentRent =
            currentRent +
            (incrementType === "Percentage" ? (currentRent * incrementValue) / 100 : incrementAmount);
          totalAnnual += currentRent;
        }
        nextPeriodRent = baseRent + incrementAmount;
        annualRent = totalAnnual;
      } else {
        nextPeriodRent = baseRent + incrementAmount;
        annualRent = nextPeriodRent * 12;
      }
    } else if (incrementFrequency === "Quarterly") {
      if (isCompounding) {
        let totalAnnual = 0;
        let currentRent = baseRent;
        for (let i = 0; i < 4; i++) {
          currentRent =
            currentRent +
            (incrementType === "Percentage" ? (currentRent * incrementValue) / 100 : incrementAmount);
          totalAnnual += currentRent * 3;
        }
        nextPeriodRent = baseRent + incrementAmount;
        annualRent = totalAnnual;
      } else {
        const baseQuarterlyRent = baseRent * 3;
        nextPeriodRent = baseQuarterlyRent + incrementAmount;
        annualRent = nextPeriodRent * 4;
      }
    } else if (incrementFrequency === "Half-Yearly") {
      if (isCompounding) {
        const h1Rent = baseRent + incrementAmount;
        const h2Rent =
          h1Rent +
          (incrementType === "Percentage" ? (h1Rent * incrementValue) / 100 : incrementAmount);
        nextPeriodRent = h1Rent;
        annualRent = h1Rent * 6 + h2Rent * 6;
      } else {
        const baseHalfYearlyRent = baseRent * 6;
        nextPeriodRent = baseHalfYearlyRent + incrementAmount;
        annualRent = nextPeriodRent * 2;
      }
    } else if (incrementFrequency === "Yearly") {
      if (isCompounding) {
        nextPeriodRent = baseRent + incrementAmount;
        annualRent = nextPeriodRent * 12;
      } else {
        nextPeriodRent = baseRent + incrementAmount;
        annualRent = baseRent * 12 + incrementAmount;
      }
    } else if (incrementFrequency === "Custom Date") {
      const dateCount = customDates.length;
      if (isCompounding) {
        let currentRent = baseRent;
        for (let i = 0; i < dateCount; i++) {
          currentRent =
            currentRent +
            (incrementType === "Percentage" ? (currentRent * incrementValue) / 100 : incrementAmount);
        }
        nextPeriodRent = currentRent;
        annualRent = baseRent * 12 + (currentRent - baseRent);
      } else {
        nextPeriodRent = baseRent + incrementAmount * dateCount;
        annualRent = baseRent * 12 + incrementAmount * dateCount;
      }
    }

    return { nextPeriodRent, annualRent, baseRent, incrementAmount };
  };

  const yearlyIncrements = calculateYearlyIncrements();
  const preview = calculatePreview();
  const isCompounding = formData?.renterDetails?.isCompounding || false;

  return (
    <>
      {/* Compounding Toggle */}
      {formData?.renterDetails?.incrementFrequency !== "No Increment" && (
        <div className="animate-[slideIn_0.3s_ease-out]">
          <Label className="text-[11px] font-semibold text-gray-700 mb-2 block flex items-center gap-1">
            Increment Calculation Method
            <div className="group/tooltip relative">
              <Info className="w-3 h-3 text-blue-500 cursor-help" />
              <div className="absolute left-0 bottom-full mb-2 hidden group-hover/tooltip:block w-64 bg-gray-900 text-white text-[9px] rounded px-2 py-1 z-50 whitespace-normal">
                <strong>Base:</strong> Increment always on original rent
                <br />
                Example: 100→110→110→110
                <br />
                <br />
                <strong>Compounding:</strong> Increment on updated rent
                <br />
                Example: 100→110→121→133.1
              </div>
            </div>
          </Label>
          <div className="flex items-center gap-2 bg-white border-2 border-gray-300 rounded-lg p-1">
            <button
              type="button"
              className={`flex-1 px-3 py-2 text-xs font-semibold rounded transition-all ${
                !isCompounding
                  ? "bg-blue-500 text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
              onClick={() =>
                setFormData((prev: any) => ({
                  ...prev,
                  renterDetails: {
                    ...(prev?.renterDetails || {}),
                    isCompounding: false,
                  },
                }))
              }
            >
              <div className="flex flex-col items-center gap-0.5">
                <span>📊 Base Value</span>
                <span className="text-[9px] opacity-80">Non-Compounding</span>
              </div>
            </button>
            <button
              type="button"
              className={`flex-1 px-3 py-2 text-xs font-semibold rounded transition-all ${
                isCompounding
                  ? "bg-purple-500 text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
              onClick={() =>
                setFormData((prev: any) => ({
                  ...prev,
                  renterDetails: {
                    ...(prev?.renterDetails || {}),
                    isCompounding: true,
                  },
                }))
              }
            >
              <div className="flex flex-col items-center gap-0.5">
                <span>📈 Incremented Value</span>
                <span className="text-[9px] opacity-80">Compounding</span>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Enhanced Preview Cards */}
      {formData?.renterDetails?.incrementFrequency &&
        formData?.renterDetails?.incrementFrequency !== "No Increment" &&
        formData?.renterDetails?.incrementType &&
        formData?.renterDetails?.rentAmount &&
        formData?.renterDetails?.incrementValue && (
          <div className="space-y-2 animate-[fadeIn_0.3s_ease-out]">
            <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 border-2 border-blue-300 rounded-lg p-4 shadow-md">
              <div className="grid grid-cols-3 gap-4 mb-3">
                {/* Base Rent */}
                <div className="bg-white rounded-lg p-3 border border-gray-200">
                  <div className="text-[10px] text-gray-500 font-medium mb-1">
                    Base Rent (Current)
                  </div>
                  <div className="text-lg font-bold text-gray-800">
                    ₹{preview.baseRent.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                  </div>
                  <div className="text-[9px] text-gray-400 mt-1">Per Month</div>
                </div>

                {/* Next Period Rent */}
                <div className="bg-white rounded-lg p-3 border-2 border-blue-400 relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-blue-500 text-white text-[8px] px-2 py-0.5 rounded-bl">
                    {isCompounding ? "COMPOUND" : "BASE"}
                  </div>
                  <div className="text-[10px] text-gray-500 font-medium mb-1">
                    Next Period Rent
                  </div>
                  <div className="text-lg font-bold text-blue-600">
                    ₹
                    {preview.nextPeriodRent.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                  </div>
                  <div className="text-[9px] text-green-600 font-semibold mt-1 flex items-center gap-1">
                    <span>↑</span>
                    <span>
                      ₹
                      {(preview.nextPeriodRent - preview.baseRent).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                </div>

                {/* Annual Rent Total */}
                <div className="bg-white rounded-lg p-3 border-2 border-purple-400 relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-purple-500 text-white text-[8px] px-2 py-0.5 rounded-bl">
                    ANNUAL
                  </div>
                  <div className="text-[10px] text-gray-500 font-medium mb-1">
                    Total Annual Rent
                  </div>
                  <div className="text-lg font-bold text-purple-600">
                    ₹{preview.annualRent.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                  </div>
                  <div className="text-[9px] text-green-600 font-semibold mt-1 flex items-center gap-1">
                    <span>↑</span>
                    <span>
                      ₹
                      {(preview.annualRent - preview.baseRent * 12).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                </div>
              </div>

              {/* Summary Stats */}
              <div className="mt-3 pt-3 border-t border-gray-200 flex items-center justify-between text-[10px]">
                <div className="flex items-center gap-1">
                  <span className="font-medium text-gray-600">Mode:</span>
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded font-semibold">
                    {formData?.renterDetails?.incrementFrequency}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-medium text-gray-600">Method:</span>
                  <span
                    className={`px-2 py-0.5 rounded font-semibold ${
                      isCompounding
                        ? "bg-purple-100 text-purple-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {isCompounding ? "Compounding" : "Base"}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-medium text-gray-600">Increment:</span>
                  <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded font-semibold">
                    {formData?.renterDetails?.incrementType === "Percentage"
                      ? `${formData?.renterDetails?.incrementValue}%`
                      : `₹${preview.incrementAmount.toFixed(2)}`}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

      {/* 📊 Rent Increment Timeline Chart - YEARLY GROUPED */}
      {formData.renterDetails?.incrementFrequency &&
        formData.renterDetails?.incrementFrequency !== "No Increment" &&
        formData.renterDetails?.agreementDateFrom &&
        formData.renterDetails?.agreementDateTo &&
        yearlyIncrements.length > 0 && (
          <div className="bg-white border-2 border-gray-300 rounded-lg shadow-md overflow-hidden animate-[fadeIn_0.3s_ease-out]">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 px-4 py-3 flex items-center justify-between">
              <h4 className="text-xs font-bold text-white flex items-center gap-2">
                📊 Rent Increment Timeline Chart
              </h4>
              <span className="text-[10px] text-white/90 bg-white/20 px-2 py-0.5 rounded">
                {yearlyIncrements.length} year{yearlyIncrements.length !== 1 ? "s" : ""}
              </span>
            </div>

            {/* Scrollable Table Container */}
            <div className="overflow-y-auto increment-scrollable-area" style={{ maxHeight: "250px" }}>
              <table className="w-full">
                {/* Fixed Header */}
                <thead className="bg-gradient-to-r from-gray-100 to-gray-50 sticky top-0 z-10">
                  <tr>
                    <th className="px-3 py-2 text-left text-[10px] font-bold text-gray-700 border-b-2 border-gray-300">
                      Year
                    </th>
                    <th className="px-3 py-2 text-right text-[10px] font-bold text-gray-700 border-b-2 border-gray-300">
                      Base Rent
                    </th>
                    <th className="px-3 py-2 text-right text-[10px] font-bold text-gray-700 border-b-2 border-gray-300">
                      Increment Amount
                    </th>
                    <th className="px-3 py-2 text-right text-[10px] font-bold text-gray-700 border-b-2 border-gray-300">
                      New/Final Rent
                    </th>
                    <th className="px-3 py-2 text-right text-[10px] font-bold text-gray-700 border-b-2 border-gray-300">
                      Total Rent Collected
                    </th>
                    <th className="px-3 py-2 text-center text-[10px] font-bold text-gray-700 border-b-2 border-gray-300">
                      Periods
                    </th>
                  </tr>
                </thead>
                {/* Body */}
                <tbody>
                  {yearlyIncrements.map((data, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-blue-50 transition-colors duration-150 border-b border-gray-100 last:border-b-0 group"
                    >
                      <td className="px-3 py-2.5 text-[11px] text-gray-800 font-bold">
                        {data.year}
                      </td>
                      <td className="px-3 py-2.5 text-[11px] text-right font-semibold">
                        <span className="px-2 py-0.5 bg-gray-50 text-gray-700 rounded">
                          ₹{data.baseRent.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-[11px] text-right font-semibold">
                        <span className="px-2 py-0.5 bg-green-50 text-green-600 rounded">
                          ₹
                          {data.totalIncrement.toLocaleString("en-IN", {
                            minimumFractionDigits: 2,
                          })}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-[11px] text-right font-bold">
                        <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded">
                          ₹{data.finalRent.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-[11px] text-right font-bold">
                        <span className="px-2 py-0.5 bg-purple-50 text-purple-600 rounded">
                          ₹
                          {data.totalRentCollected.toLocaleString("en-IN", {
                            minimumFractionDigits: 2,
                          })}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-[11px] text-center">
                        <span className="px-2 py-0.5 bg-orange-50 text-orange-600 rounded font-semibold">
                          {data.periodCount}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
    </>
  );
};
