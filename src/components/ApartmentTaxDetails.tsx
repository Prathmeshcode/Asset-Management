import React, { useState, useEffect, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

interface ApartmentTaxDetailsProps {
  amenitiesBaseValue: number;
  commercialBaseValue: number;
  residentialBaseValue: number;
  valueType: "rateable" | "capital";
  onTotalChange?: (total: number) => void;
}

export default function ApartmentTaxDetails({
  amenitiesBaseValue,
  commercialBaseValue,
  residentialBaseValue,
  valueType,
  onTotalChange,
}: ApartmentTaxDetailsProps) {
  // Tax percentages based on value type
  const TAX_PERCENTAGES = useMemo(
    () =>
      valueType === "rateable"
        ? {
            generalTax: 30,
            waterTax: 15,
            waterBenefitTax: 10,
            sewerageTax: 8,
            spEduTax: 5,
            employee: 3,
            tree: 2,
            fire: 5,
            light: 4,
            drain: 3,
          }
        : {
            // Capital Value uses lower percentages
            generalTax: 0.3,
            waterTax: 0.15,
            waterBenefitTax: 0.1,
            sewerageTax: 0.08,
            spEduTax: 0.05,
            employee: 0.03,
            tree: 0.02,
            fire: 0.05,
            light: 0.04,
            drain: 0.03,
          },
    [valueType],
  );

  // Calculate taxes for a given base value
  const calculateTaxes = (baseValue: number) => {
    return {
      generalTax:
        (baseValue * TAX_PERCENTAGES.generalTax) / 100,
      waterTax: (baseValue * TAX_PERCENTAGES.waterTax) / 100,
      waterBenefitTax:
        (baseValue * TAX_PERCENTAGES.waterBenefitTax) / 100,
      sewerageTax:
        (baseValue * TAX_PERCENTAGES.sewerageTax) / 100,
      spEduTax: (baseValue * TAX_PERCENTAGES.spEduTax) / 100,
      employee: (baseValue * TAX_PERCENTAGES.employee) / 100,
      tree: (baseValue * TAX_PERCENTAGES.tree) / 100,
      fire: (baseValue * TAX_PERCENTAGES.fire) / 100,
      light: (baseValue * TAX_PERCENTAGES.light) / 100,
      drain: (baseValue * TAX_PERCENTAGES.drain) / 100,
    };
  };

  // Calculate all taxes
  const amenitiesTaxes = useMemo(
    () => calculateTaxes(amenitiesBaseValue),
    [amenitiesBaseValue, TAX_PERCENTAGES],
  );
  const commercialTaxes = useMemo(
    () => calculateTaxes(commercialBaseValue),
    [commercialBaseValue, TAX_PERCENTAGES],
  );
  const residentialTaxes = useMemo(
    () => calculateTaxes(residentialBaseValue),
    [residentialBaseValue, TAX_PERCENTAGES],
  );

  // Calculate totals for each category
  const amenitiesTotal = useMemo(
    () =>
      Object.values(amenitiesTaxes).reduce(
        (sum, val) => sum + val,
        0,
      ),
    [amenitiesTaxes],
  );
  const commercialTotal = useMemo(
    () =>
      Object.values(commercialTaxes).reduce(
        (sum, val) => sum + val,
        0,
      ),
    [commercialTaxes],
  );
  const residentialTotal = useMemo(
    () =>
      Object.values(residentialTaxes).reduce(
        (sum, val) => sum + val,
        0,
      ),
    [residentialTaxes],
  );

  // Calculate grand totals for each tax type
  const totals = useMemo(() => {
    const result = {
      generalTax:
        amenitiesTaxes.generalTax +
        commercialTaxes.generalTax +
        residentialTaxes.generalTax,
      waterTax:
        amenitiesTaxes.waterTax +
        commercialTaxes.waterTax +
        residentialTaxes.waterTax,
      waterBenefitTax:
        amenitiesTaxes.waterBenefitTax +
        commercialTaxes.waterBenefitTax +
        residentialTaxes.waterBenefitTax,
      sewerageTax:
        amenitiesTaxes.sewerageTax +
        commercialTaxes.sewerageTax +
        residentialTaxes.sewerageTax,
      spEduTax:
        amenitiesTaxes.spEduTax +
        commercialTaxes.spEduTax +
        residentialTaxes.spEduTax,
      employee:
        amenitiesTaxes.employee +
        commercialTaxes.employee +
        residentialTaxes.employee,
      tree:
        amenitiesTaxes.tree +
        commercialTaxes.tree +
        residentialTaxes.tree,
      fire:
        amenitiesTaxes.fire +
        commercialTaxes.fire +
        residentialTaxes.fire,
      light:
        amenitiesTaxes.light +
        commercialTaxes.light +
        residentialTaxes.light,
      drain:
        amenitiesTaxes.drain +
        commercialTaxes.drain +
        residentialTaxes.drain,
    };
    return result;
  }, [amenitiesTaxes, commercialTaxes, residentialTaxes]);

  const grandTotal = useMemo(
    () => amenitiesTotal + commercialTotal + residentialTotal,
    [amenitiesTotal, commercialTotal, residentialTotal],
  );

  // Notify parent of total change
  useEffect(() => {
    if (onTotalChange) {
      onTotalChange(grandTotal);
    }
  }, [grandTotal, onTotalChange]);

  const formatCurrency = (value: number) => {
    return value.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="bg-gradient-to-r from-amber-100 to-orange-100 border-b-2 border-amber-300">
            <TableHead className="text-xs h-7 text-amber-900 border-r border-amber-200 sticky left-0 bg-gradient-to-r from-amber-100 to-orange-100 z-10">
              Tax Type
            </TableHead>
            <TableHead className="text-xs h-7 text-center text-amber-900 border-r border-amber-200">
              Amenities Tax
            </TableHead>
            <TableHead className="text-xs h-7 text-center text-orange-900 border-r border-amber-200">
              Commercial Tax
            </TableHead>
            <TableHead className="text-xs h-7 text-center text-blue-900 border-r border-amber-200">
              Residential Tax
            </TableHead>
            <TableHead className="text-xs h-7 text-center text-slate-900 font-semibold">
              Total Tax
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {/* General Tax */}
          <TableRow className="hover:bg-amber-50">
            <TableCell className="text-xs h-6 py-1 px-2 border-r border-slate-200 sticky left-0 bg-white z-10">
              General Tax
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-amber-50/30">
              ₹ {formatCurrency(amenitiesTaxes.generalTax)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-orange-50/30">
              ₹ {formatCurrency(commercialTaxes.generalTax)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-blue-50/30">
              ₹ {formatCurrency(residentialTaxes.generalTax)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right bg-slate-100 font-medium">
              ₹ {formatCurrency(totals.generalTax)}
            </TableCell>
          </TableRow>

          {/* Water Tax */}
          <TableRow className="hover:bg-amber-50">
            <TableCell className="text-xs h-6 py-1 px-2 border-r border-slate-200 sticky left-0 bg-white z-10">
              Water Tax
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-amber-50/30">
              ₹ {formatCurrency(amenitiesTaxes.waterTax)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-orange-50/30">
              ₹ {formatCurrency(commercialTaxes.waterTax)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-blue-50/30">
              ₹ {formatCurrency(residentialTaxes.waterTax)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right bg-slate-100 font-medium">
              ₹ {formatCurrency(totals.waterTax)}
            </TableCell>
          </TableRow>

          {/* Water Benefit Tax */}
          <TableRow className="hover:bg-amber-50">
            <TableCell className="text-xs h-6 py-1 px-2 border-r border-slate-200 sticky left-0 bg-white z-10">
              Water Benefit Tax
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-amber-50/30">
              ₹ {formatCurrency(amenitiesTaxes.waterBenefitTax)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-orange-50/30">
              ₹{" "}
              {formatCurrency(commercialTaxes.waterBenefitTax)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-blue-50/30">
              ₹{" "}
              {formatCurrency(residentialTaxes.waterBenefitTax)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right bg-slate-100 font-medium">
              ₹ {formatCurrency(totals.waterBenefitTax)}
            </TableCell>
          </TableRow>

          {/* Sewerage Tax */}
          <TableRow className="hover:bg-amber-50">
            <TableCell className="text-xs h-6 py-1 px-2 border-r border-slate-200 sticky left-0 bg-white z-10">
              Sewerage Tax
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-amber-50/30">
              ₹ {formatCurrency(amenitiesTaxes.sewerageTax)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-orange-50/30">
              ₹ {formatCurrency(commercialTaxes.sewerageTax)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-blue-50/30">
              ₹ {formatCurrency(residentialTaxes.sewerageTax)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right bg-slate-100 font-medium">
              ₹ {formatCurrency(totals.sewerageTax)}
            </TableCell>
          </TableRow>

          {/* Special Education Tax */}
          <TableRow className="hover:bg-amber-50">
            <TableCell className="text-xs h-6 py-1 px-2 border-r border-slate-200 sticky left-0 bg-white z-10">
              Special Education Tax
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-amber-50/30">
              ₹ {formatCurrency(amenitiesTaxes.spEduTax)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-orange-50/30">
              ₹ {formatCurrency(commercialTaxes.spEduTax)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-blue-50/30">
              ₹ {formatCurrency(residentialTaxes.spEduTax)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right bg-slate-100 font-medium">
              ₹ {formatCurrency(totals.spEduTax)}
            </TableCell>
          </TableRow>

          {/* Employee Tax */}
          <TableRow className="hover:bg-amber-50">
            <TableCell className="text-xs h-6 py-1 px-2 border-r border-slate-200 sticky left-0 bg-white z-10">
              Employee Tax
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-amber-50/30">
              ₹ {formatCurrency(amenitiesTaxes.employee)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-orange-50/30">
              ₹ {formatCurrency(commercialTaxes.employee)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-blue-50/30">
              ₹ {formatCurrency(residentialTaxes.employee)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right bg-slate-100 font-medium">
              ₹ {formatCurrency(totals.employee)}
            </TableCell>
          </TableRow>

          {/* Tree Tax */}
          <TableRow className="hover:bg-amber-50">
            <TableCell className="text-xs h-6 py-1 px-2 border-r border-slate-200 sticky left-0 bg-white z-10">
              Tree Tax
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-amber-50/30">
              ₹ {formatCurrency(amenitiesTaxes.tree)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-orange-50/30">
              ₹ {formatCurrency(commercialTaxes.tree)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-blue-50/30">
              ₹ {formatCurrency(residentialTaxes.tree)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right bg-slate-100 font-medium">
              ₹ {formatCurrency(totals.tree)}
            </TableCell>
          </TableRow>

          {/* Fire Tax */}
          <TableRow className="hover:bg-amber-50">
            <TableCell className="text-xs h-6 py-1 px-2 border-r border-slate-200 sticky left-0 bg-white z-10">
              Fire Tax
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-amber-50/30">
              ₹ {formatCurrency(amenitiesTaxes.fire)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-orange-50/30">
              ₹ {formatCurrency(commercialTaxes.fire)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-blue-50/30">
              ₹ {formatCurrency(residentialTaxes.fire)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right bg-slate-100 font-medium">
              ₹ {formatCurrency(totals.fire)}
            </TableCell>
          </TableRow>

          {/* Light Tax */}
          <TableRow className="hover:bg-amber-50">
            <TableCell className="text-xs h-6 py-1 px-2 border-r border-slate-200 sticky left-0 bg-white z-10">
              Light Tax
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-amber-50/30">
              ₹ {formatCurrency(amenitiesTaxes.light)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-orange-50/30">
              ₹ {formatCurrency(commercialTaxes.light)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-blue-50/30">
              ₹ {formatCurrency(residentialTaxes.light)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right bg-slate-100 font-medium">
              ₹ {formatCurrency(totals.light)}
            </TableCell>
          </TableRow>

          {/* Drain Tax */}
          <TableRow className="hover:bg-amber-50">
            <TableCell className="text-xs h-6 py-1 px-2 border-r border-slate-200 sticky left-0 bg-white z-10">
              Drain Tax
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-amber-50/30">
              ₹ {formatCurrency(amenitiesTaxes.drain)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-orange-50/30">
              ₹ {formatCurrency(commercialTaxes.drain)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right border-r border-slate-200 bg-blue-50/30">
              ₹ {formatCurrency(residentialTaxes.drain)}
            </TableCell>
            <TableCell className="text-xs h-6 py-1 px-2 text-right bg-slate-100 font-medium">
              ₹ {formatCurrency(totals.drain)}
            </TableCell>
          </TableRow>

          {/* Total Row */}
          <TableRow className="bg-gradient-to-r from-amber-200 to-orange-200 border-t-2 border-amber-400">
            <TableCell className="text-xs h-7 py-1 px-2 border-r border-amber-300 sticky left-0 bg-gradient-to-r from-amber-200 to-orange-200 z-10 font-semibold text-amber-900">
              Total Tax
            </TableCell>
            <TableCell className="text-xs h-7 py-1 px-2 text-right border-r border-amber-300 font-semibold text-amber-900">
              ₹ {formatCurrency(amenitiesTotal)}
            </TableCell>
            <TableCell className="text-xs h-7 py-1 px-2 text-right border-r border-amber-300 font-semibold text-orange-900">
              ₹ {formatCurrency(commercialTotal)}
            </TableCell>
            <TableCell className="text-xs h-7 py-1 px-2 text-right border-r border-amber-300 font-semibold text-blue-900">
              ₹ {formatCurrency(residentialTotal)}
            </TableCell>
            <TableCell className="text-xs h-7 py-1 px-2 text-right font-bold text-slate-900">
              ₹ {formatCurrency(grandTotal)}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}