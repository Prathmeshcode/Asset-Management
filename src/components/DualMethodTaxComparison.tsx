import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

interface TaxData {
  id: number;
  taxes: string;
  generalTax: string;
  waterTax: string;
  waterBenefitTax: string;
  sewerageTax: string;
  spEduTax: string;
  employee: string;
  tree: string;
  fire: string;
  light: string;
  drain: string;
  totalTax: string;
}

interface DualMethodTaxComparisonProps {
  rvBaseValue?: number;
  cvBaseValue?: number;
  rvResidentialValue?: number;
  rvCommercialValue?: number;
  cvResidentialValue?: number;
  cvCommercialValue?: number;
  onRvTaxChange?: (total: number) => void;
  onCvTaxChange?: (total: number) => void;
  isReassessment?: boolean;
}

const DualMethodTaxComparison = ({
  rvBaseValue = 0,
  cvBaseValue = 0,
  rvResidentialValue = 0,
  rvCommercialValue = 0,
  cvResidentialValue = 0,
  cvCommercialValue = 0,
  onRvTaxChange,
  onCvTaxChange,
  isReassessment = false,
}: DualMethodTaxComparisonProps) => {
  // Tax percentages for RV (rateable value)
  const RV_TAX_PERCENTAGES = useMemo(
    () => ({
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
    }),
    [],
  );

  // Tax percentages for CV (capital value)
  const CV_TAX_PERCENTAGES = useMemo(
    () => ({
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
    }),
    [],
  );

  // Function to calculate taxes based on base value and percentages
  const calculateTaxes = useCallback(
    (base: number, percentages: typeof RV_TAX_PERCENTAGES) => {
      const taxes = {
        generalTax: (
          (base * percentages.generalTax) /
          100
        ).toFixed(2),
        waterTax: ((base * percentages.waterTax) / 100).toFixed(
          2,
        ),
        waterBenefitTax: (
          (base * percentages.waterBenefitTax) /
          100
        ).toFixed(2),
        sewerageTax: (
          (base * percentages.sewerageTax) /
          100
        ).toFixed(2),
        spEduTax: ((base * percentages.spEduTax) / 100).toFixed(
          2,
        ),
        employee: ((base * percentages.employee) / 100).toFixed(
          2,
        ),
        tree: ((base * percentages.tree) / 100).toFixed(2),
        fire: ((base * percentages.fire) / 100).toFixed(2),
        light: ((base * percentages.light) / 100).toFixed(2),
        drain: ((base * percentages.drain) / 100).toFixed(2),
      };

      const total = Object.values(taxes).reduce(
        (sum, val) => sum + parseFloat(val),
        0,
      );

      return {
        ...taxes,
        totalTax: total.toFixed(2),
      };
    },
    [],
  );

  // Sample old taxes (hardcoded values for demonstration)
  const oldTaxesSample = {
    generalTax: "15000.00",
    waterTax: "7500.00",
    waterBenefitTax: "5000.00",
    sewerageTax: "4000.00",
    spEduTax: "2500.00",
    employee: "1500.00",
    tree: "1000.00",
    fire: "2500.00",
    light: "2000.00",
    drain: "1500.00",
    totalTax: "42500.00",
  };

  // Initialize tax data with lazy initializer
  const [taxData, setTaxData] = useState<TaxData[]>(() => {
    const rvTaxes = calculateTaxes(
      rvBaseValue,
      RV_TAX_PERCENTAGES,
    );
    // In reassessment mode, use RV percentages for both old and new area
    const cvPercentages = isReassessment
      ? RV_TAX_PERCENTAGES
      : CV_TAX_PERCENTAGES;
    const cvTaxes = calculateTaxes(cvBaseValue, cvPercentages);

    return [
      {
        id: 1,
        taxes: "Old Taxes",
        ...oldTaxesSample,
      },
      {
        id: 2,
        taxes: isReassessment
          ? "As per Old Total Tax"
          : "RV Taxes",
        ...rvTaxes,
      },
      {
        id: 3,
        taxes: isReassessment
          ? "New Area Total Tax"
          : "CV Taxes",
        ...cvTaxes,
      },
      {
        id: 4,
        taxes: isReassessment ? "Total Tax" : "Retain U.S. 129",
        generalTax: "",
        waterTax: "",
        waterBenefitTax: "",
        sewerageTax: "",
        spEduTax: "",
        employee: "",
        tree: "",
        fire: "",
        light: "",
        drain: "",
        totalTax: "",
      },
    ];
  });

  // Store RV and CV calculated taxes in state for Section 129 calculation
  const [rvCalculatedTaxes, setRvCalculatedTaxes] = useState(
    () => calculateTaxes(rvBaseValue, RV_TAX_PERCENTAGES),
  );
  const [cvCalculatedTaxes, setCvCalculatedTaxes] = useState(
    () => {
      // In reassessment mode, use RV percentages for both old and new area
      const percentages = isReassessment
        ? RV_TAX_PERCENTAGES
        : CV_TAX_PERCENTAGES;
      return calculateTaxes(cvBaseValue, percentages);
    },
  );

  // Update RV Taxes row when rvBaseValue changes
  useEffect(() => {
    const calculatedTaxes = calculateTaxes(
      rvBaseValue,
      RV_TAX_PERCENTAGES,
    );
    setRvCalculatedTaxes(calculatedTaxes);
    setTaxData((prevData) =>
      prevData.map((row) =>
        row.id === 2 ? { ...row, ...calculatedTaxes } : row,
      ),
    );
  }, [rvBaseValue, calculateTaxes, RV_TAX_PERCENTAGES]);

  // Update CV row when cvBaseValue changes
  useEffect(() => {
    // In reassessment mode, use RV percentages for both old and new area
    const percentages = isReassessment
      ? RV_TAX_PERCENTAGES
      : CV_TAX_PERCENTAGES;
    const calculatedTaxes = calculateTaxes(
      cvBaseValue,
      percentages,
    );
    setCvCalculatedTaxes(calculatedTaxes);
    setTaxData((prevData) =>
      prevData.map((row) =>
        row.id === 3 ? { ...row, ...calculatedTaxes } : row,
      ),
    );
  }, [
    cvBaseValue,
    calculateTaxes,
    CV_TAX_PERCENTAGES,
    RV_TAX_PERCENTAGES,
    isReassessment,
  ]);

  // Calculate and send RV tax total to parent
  useEffect(() => {
    if (onRvTaxChange) {
      const rvRow = taxData.find((row) => row.id === 2);
      if (rvRow) {
        const total = parseFloat(rvRow.totalTax || "0");
        onRvTaxChange(total);
      }
    }
  }, [taxData, onRvTaxChange]);

  // Calculate and send CV tax total to parent
  useEffect(() => {
    if (onCvTaxChange) {
      const cvRow = taxData.find((row) => row.id === 3);
      if (cvRow) {
        const total = parseFloat(cvRow.totalTax || "0");
        onCvTaxChange(total);
      }
    }
  }, [taxData, onCvTaxChange]);

  // Calculate Section 129 (sum of Residential and Commercial) or Total Tax for Reassessment
  useEffect(() => {
    // Section 129 logic:
    // Residential: min(CV_residential_tax, 2 × RV_residential_tax) for each component
    // Commercial: min(CV_commercial_tax, 3 × RV_commercial_tax) for each component
    // Final Section 129 = Residential + Commercial

    // Reassessment Total Tax logic:
    // Simply sum As per Old Total Tax + New Area Total Tax

    const taxFields = [
      "generalTax",
      "waterTax",
      "waterBenefitTax",
      "sewerageTax",
      "spEduTax",
      "employee",
      "tree",
      "fire",
      "light",
      "drain",
    ] as const;

    if (isReassessment) {
      // For reassessment, just sum the two tax rows
      const section129Sum = {
        generalTax: "",
        waterTax: "",
        waterBenefitTax: "",
        sewerageTax: "",
        spEduTax: "",
        employee: "",
        tree: "",
        fire: "",
        light: "",
        drain: "",
        totalTax: "",
      };

      let total = 0;
      taxFields.forEach((field) => {
        const oldTax = parseFloat(
          rvCalculatedTaxes[field] || "0",
        );
        const newTax = parseFloat(
          cvCalculatedTaxes[field] || "0",
        );
        const sum = oldTax + newTax;
        section129Sum[field] = sum.toFixed(2);
        total += sum;
      });

      section129Sum.totalTax = total.toFixed(2);

      setTaxData((prevData) =>
        prevData.map((row) => {
          if (row.id === 4) {
            return { ...row, ...section129Sum };
          }
          return row;
        }),
      );
      return;
    }

    // Calculate taxes for residential and commercial separately
    const rvResidentialTaxes = calculateTaxes(
      rvResidentialValue,
      RV_TAX_PERCENTAGES,
    );
    const rvCommercialTaxes = calculateTaxes(
      rvCommercialValue,
      RV_TAX_PERCENTAGES,
    );
    const cvResidentialTaxes = calculateTaxes(
      cvResidentialValue,
      CV_TAX_PERCENTAGES,
    );
    const cvCommercialTaxes = calculateTaxes(
      cvCommercialValue,
      CV_TAX_PERCENTAGES,
    );

    // Calculate Section 129 for residential (2× ceiling)
    const section129Residential: Record<string, number> = {};
    taxFields.forEach((field) => {
      const rvTax = parseFloat(
        rvResidentialTaxes[field] || "0",
      );
      const cvTax = parseFloat(
        cvResidentialTaxes[field] || "0",
      );
      const ceiling = rvTax * 2;
      section129Residential[field] = Math.min(cvTax, ceiling);
    });

    // Calculate Section 129 for commercial (3× ceiling)
    const section129Commercial: Record<string, number> = {};
    taxFields.forEach((field) => {
      const rvTax = parseFloat(rvCommercialTaxes[field] || "0");
      const cvTax = parseFloat(cvCommercialTaxes[field] || "0");
      const ceiling = rvTax * 3;
      section129Commercial[field] = Math.min(cvTax, ceiling);
    });

    // Sum both residential and commercial
    const section129Sum = {
      generalTax: "",
      waterTax: "",
      waterBenefitTax: "",
      sewerageTax: "",
      spEduTax: "",
      employee: "",
      tree: "",
      fire: "",
      light: "",
      drain: "",
      totalTax: "",
    };

    let total = 0;
    taxFields.forEach((field) => {
      const sum =
        section129Residential[field] +
        section129Commercial[field];
      section129Sum[field] = sum.toFixed(2);
      total += sum;
    });

    section129Sum.totalTax = total.toFixed(2);

    setTaxData((prevData) =>
      prevData.map((row) => {
        if (row.id === 4) {
          return { ...row, ...section129Sum };
        }
        return row;
      }),
    );
  }, [
    rvResidentialValue,
    rvCommercialValue,
    cvResidentialValue,
    cvCommercialValue,
    calculateTaxes,
    RV_TAX_PERCENTAGES,
    CV_TAX_PERCENTAGES,
    isReassessment,
    rvCalculatedTaxes,
    cvCalculatedTaxes,
  ]);

  // Format number with comma separator
  const formatNumber = (value: string) => {
    if (!value) return "";
    const num = parseFloat(value);
    if (isNaN(num)) return "";
    return num.toLocaleString("en-IN");
  };

  // Get row styling based on tax type
  const getTaxLabelStyle = (taxType: string) => {
    switch (taxType) {
      case "Old Taxes":
        return "bg-gradient-to-r from-slate-100 to-slate-200 text-slate-700  border-slate-300";
      case "RV Taxes":
      case "As per Old Total Tax":
        return "bg-gradient-to-r from-sky-100 to-blue-100 text-blue-700 border-blue-300";
      case "CV Taxes":
      case "New Area Total Tax":
        return "bg-gradient-to-r from-violet-100 to-purple-100 text-violet-700 border-violet-300";
      case "Retain U.S. 129":
      case "Total Tax":
        return "bg-gradient-to-r from-rose-100 to-pink-100 text-rose-700 border-rose-300";
      default:
        return "bg-gray-100 border-gray-300 text-gray-700";
    }
  };

  return (
    <div>
      <div className="border border-slate-200 rounded-lg overflow-hidden bg-gradient-to-br from-white to-slate-50/30">
        <div className="overflow-x-auto overflow-y-auto max-h-[220px] scrollbar-visible">
          <Table>
            <TableHeader>
              <TableRow className="bg-gradient-to-r from-slate-100 to-blue-100 hover:from-slate-200 hover:to-blue-200 border-b-2 border-slate-200">
                <TableHead className="border-r border-slate-300 px-2 py-1.5 h-auto">
                  <div className="text-slate-700 text-xs">
                    Taxes
                  </div>
                </TableHead>
                <TableHead className="border-r border-slate-300 px-2 py-1.5 h-auto">
                  <div className="text-slate-700 text-xs">
                    General Tax (₹)
                  </div>
                </TableHead>
                <TableHead className="border-r border-slate-300 px-2 py-1.5 h-auto">
                  <div className="text-slate-700 text-xs">
                    Water Tax (₹)
                  </div>
                </TableHead>
                <TableHead className="border-r border-slate-300 px-2 py-1.5 h-auto">
                  <div className="text-slate-700 text-xs">
                    Water Benefit Tax (₹)
                  </div>
                </TableHead>
                <TableHead className="border-r border-slate-300 px-2 py-1.5 h-auto">
                  <div className="text-slate-700 text-xs">
                    Sewerage Tax (₹)
                  </div>
                </TableHead>
                <TableHead className="border-r border-slate-300 px-2 py-1.5 h-auto">
                  <div className="text-slate-700 text-xs">
                    Sp. Edu. Tax (₹)
                  </div>
                </TableHead>
                <TableHead className="border-r border-slate-300 px-2 py-1.5 h-auto">
                  <div className="text-slate-700 text-xs">
                    Employee (₹)
                  </div>
                </TableHead>
                <TableHead className="border-r border-slate-300 px-2 py-1.5 h-auto">
                  <div className="text-slate-700 text-xs">
                    Tree (₹)
                  </div>
                </TableHead>
                <TableHead className="border-r border-slate-300 px-2 py-1.5 h-auto">
                  <div className="text-slate-700 text-xs">
                    Fire (₹)
                  </div>
                </TableHead>
                <TableHead className="border-r border-slate-300 px-2 py-1.5 h-auto">
                  <div className="text-slate-700 text-xs">
                    Light (₹)
                  </div>
                </TableHead>
                <TableHead className="border-r border-slate-300 px-2 py-1.5 h-auto">
                  <div className="text-slate-700 text-xs">
                    Drain (₹)
                  </div>
                </TableHead>
                <TableHead className="px-2 py-1.5 h-auto">
                  <div className="text-slate-700 text-xs">
                    Total Tax (₹)
                  </div>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {taxData.map((row) => {
                return (
                  <TableRow
                    key={row.id}
                    className="hover:bg-slate-50/50 transition-colors border-b border-slate-100"
                  >
                    <TableCell className="border-r border-slate-100 px-1.5 py-0.5 text-xs">
                      <div
                        className={`px-2 py-0.5 rounded-md shadow-sm border-2 text-center ${getTaxLabelStyle(row.taxes)}`}
                      >
                        {row.taxes}
                      </div>
                    </TableCell>
                    <TableCell className="border-r border-slate-100 px-1 py-0.5">
                      <div className="border border-slate-200 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                        {formatNumber(row.generalTax)}
                      </div>
                    </TableCell>
                    <TableCell className="border-r border-slate-100 px-1 py-0.5">
                      <div className="border border-slate-200 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                        {formatNumber(row.waterTax)}
                      </div>
                    </TableCell>
                    <TableCell className="border-r border-slate-100 px-1 py-0.5">
                      <div className="border border-slate-200 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                        {formatNumber(row.waterBenefitTax)}
                      </div>
                    </TableCell>
                    <TableCell className="border-r border-slate-100 px-1 py-0.5">
                      <div className="border border-slate-200 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                        {formatNumber(row.sewerageTax)}
                      </div>
                    </TableCell>
                    <TableCell className="border-r border-slate-100 px-1 py-0.5">
                      <div className="border border-slate-200 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                        {formatNumber(row.spEduTax)}
                      </div>
                    </TableCell>
                    <TableCell className="border-r border-slate-100 px-1 py-0.5">
                      <div className="border border-slate-200 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                        {formatNumber(row.employee)}
                      </div>
                    </TableCell>
                    <TableCell className="border-r border-slate-100 px-1 py-0.5">
                      <div className="border border-slate-200 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                        {formatNumber(row.tree)}
                      </div>
                    </TableCell>
                    <TableCell className="border-r border-slate-100 px-1 py-0.5">
                      <div className="border border-slate-200 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                        {formatNumber(row.fire)}
                      </div>
                    </TableCell>
                    <TableCell className="border-r border-slate-100 px-1 py-0.5">
                      <div className="border border-slate-200 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                        {formatNumber(row.light)}
                      </div>
                    </TableCell>
                    <TableCell className="border-r border-slate-100 px-1 py-0.5">
                      <div className="border border-slate-200 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                        {formatNumber(row.drain)}
                      </div>
                    </TableCell>
                    <TableCell className="px-1 py-0.5">
                      <div className="border border-slate-200 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                        {formatNumber(row.totalTax || "")}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default React.memo(DualMethodTaxComparison);