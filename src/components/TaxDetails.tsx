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
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Plus, Edit2, Trash2, Save, X } from "lucide-react";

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

interface TaxDetailsProps {
  valueType: "rateable" | "capital";
  onTotalChange?: (total: number) => void;
  baseValue?: number; // Floor total (RV or CV) for tax calculation
  customRowNames?: {
    row1?: string;
    row2?: string;
    row3?: string;
    row4?: string;
  };
}

const TaxDetails = ({
  valueType,
  onTotalChange,
  baseValue = 0,
  customRowNames,
}: TaxDetailsProps) => {
  // Tax percentages - different for RV vs CV - memoized to prevent recalculation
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
            // Capital Value uses lower percentages (decimal percentages)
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

  // Function to calculate all tax fields based on base value - memoized
  const calculateTaxes = useCallback(
    (base: number) => {
      const taxes = {
        generalTax: (
          (base * TAX_PERCENTAGES.generalTax) /
          100
        ).toFixed(2),
        waterTax: (
          (base * TAX_PERCENTAGES.waterTax) /
          100
        ).toFixed(2),
        waterBenefitTax: (
          (base * TAX_PERCENTAGES.waterBenefitTax) /
          100
        ).toFixed(2),
        sewerageTax: (
          (base * TAX_PERCENTAGES.sewerageTax) /
          100
        ).toFixed(2),
        spEduTax: (
          (base * TAX_PERCENTAGES.spEduTax) /
          100
        ).toFixed(2),
        employee: (
          (base * TAX_PERCENTAGES.employee) /
          100
        ).toFixed(2),
        tree: ((base * TAX_PERCENTAGES.tree) / 100).toFixed(2),
        fire: ((base * TAX_PERCENTAGES.fire) / 100).toFixed(2),
        light: ((base * TAX_PERCENTAGES.light) / 100).toFixed(
          2,
        ),
        drain: ((base * TAX_PERCENTAGES.drain) / 100).toFixed(
          2,
        ),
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
    [TAX_PERCENTAGES],
  );

  // Initialize tax data with lazy initializer for proper initial calculation
  const [taxData, setTaxData] = useState<TaxData[]>(() => {
    const initialTaxes = calculateTaxes(baseValue);

    return [
      {
        id: 1,
        taxes: customRowNames?.row1 || "Net Taxes",
        ...initialTaxes,
      },
      {
        id: 2,
        taxes: customRowNames?.row2 || "Retain",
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
      {
        id: 3,
        taxes: customRowNames?.row3 || "Hearing",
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
      {
        id: 4,
        taxes: customRowNames?.row4 || "All Taxes",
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

  // Update Net Taxes row when baseValue or valueType changes - AUTOMATIC CALCULATION
  useEffect(() => {
    const calculatedTaxes = calculateTaxes(baseValue);
    setTaxData((prevData) =>
      prevData.map((row) =>
        row.id === 1 ? { ...row, ...calculatedTaxes } : row,
      ),
    );
  }, [baseValue, calculateTaxes]);

  const [editingId, setEditingId] = useState<number | null>(
    null,
  );
  const [editData, setEditData] = useState<TaxData | null>(
    null,
  );

  const handleEdit = (row: TaxData) => {
    setEditingId(row.id);
    setEditData({ ...row });
  };

  const handleSave = () => {
    if (editData) {
      setTaxData(
        taxData.map((item) =>
          item.id === editData.id ? editData : item,
        ),
      );
      setEditingId(null);
      setEditData(null);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditData(null);
  };

  const handleDelete = (id: number) => {
    setTaxData(taxData.filter((item) => item.id !== id));
  };

  const handleAdd = () => {
    const newId =
      Math.max(...taxData.map((item) => item.id), 0) + 1;
    const newRow: TaxData = {
      id: newId,
      taxes: "",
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
    setTaxData([...taxData, newRow]);
    setEditingId(newId);
    setEditData(newRow);
  };

  const handleChange = (
    field: keyof TaxData,
    value: string,
  ) => {
    if (editData) {
      const updated = { ...editData, [field]: value };

      // Auto-calculate total tax
      if (
        field !== "taxes" &&
        field !== "totalTax" &&
        field !== "id"
      ) {
        const total = [
          updated.generalTax,
          updated.waterTax,
          updated.waterBenefitTax,
          updated.sewerageTax,
          updated.spEduTax,
          updated.employee,
          updated.tree,
          updated.fire,
          updated.light,
          updated.drain,
        ].reduce((sum, val) => sum + (parseFloat(val) || 0), 0);

        updated.totalTax = total.toString();
      }

      setEditData(updated);
    }
  };

  // Calculate and send total to parent
  useEffect(() => {
    if (onTotalChange) {
      const total = taxData.reduce((sum, row) => {
        const value = parseFloat(row.totalTax || "0");
        return sum + value;
      }, 0);
      onTotalChange(total);
    }
  }, [taxData, onTotalChange]);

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
      case "Net Taxes":
        return "bg-gradient-to-r from-slate-100 to-slate-200 text-slate-700 border border-slate-300";
      case "Retain":
        return "bg-gradient-to-r from-sky-100 to-blue-100 text-blue-700 border border-blue-300";
      case "Hearing":
        return "bg-gradient-to-r from-violet-100 to-purple-100 text-violet-700 border border-violet-300";
      case "All Taxes":
        return "bg-gradient-to-r from-rose-100 to-pink-100 text-rose-700 border border-rose-300";
      default:
        return "bg-gray-100 border-gray-300 text-gray-700";
    }
  };

  return (
    <div className="mb-0">
      <div className="border border-indigo-200 rounded-lg overflow-hidden bg-gradient-to-br from-white to-indigo-50/30 mb-0">
        <div className="overflow-x-auto overflow-y-auto max-h-[220px] scrollbar-visible">
          <Table>
            <TableHeader>
              <TableRow className="bg-gradient-to-r from-indigo-400 to-purple-400 hover:from-indigo-400 hover:to-purple-400 border-b-2 border-indigo-300">
                <TableHead className="border-r border-indigo-400 px-2 py-1.5 h-auto">
                  <div className="text-white text-xs">
                    Taxes
                  </div>
                </TableHead>
                <TableHead className="border-r border-indigo-400 px-2 py-1.5 h-auto">
                  <div className="text-white text-xs">
                    General Tax (
                    {valueType === "rateable" ? "30%" : "0.30%"}
                    )
                  </div>
                </TableHead>
                <TableHead className="border-r border-indigo-400 px-2 py-1.5 h-auto">
                  <div className="text-white text-xs">
                    Water Tax (
                    {valueType === "rateable" ? "15%" : "0.15%"}
                    )
                  </div>
                </TableHead>
                <TableHead className="border-r border-indigo-400 px-2 py-1.5 h-auto">
                  <div className="text-white text-xs">
                    Water Benefit Tax (
                    {valueType === "rateable" ? "10%" : "0.10%"}
                    )
                  </div>
                </TableHead>
                <TableHead className="border-r border-indigo-400 px-2 py-1.5 h-auto">
                  <div className="text-white text-xs">
                    Sewerage Tax (
                    {valueType === "rateable" ? "8%" : "0.08%"})
                  </div>
                </TableHead>
                <TableHead className="border-r border-indigo-400 px-2 py-1.5 h-auto">
                  <div className="text-white text-xs">
                    Sp. Edu. Tax (
                    {valueType === "rateable" ? "5%" : "0.05%"})
                  </div>
                </TableHead>
                <TableHead className="border-r border-indigo-400 px-2 py-1.5 h-auto">
                  <div className="text-white text-xs">
                    Employee (
                    {valueType === "rateable" ? "3%" : "0.03%"})
                  </div>
                </TableHead>
                <TableHead className="border-r border-indigo-400 px-2 py-1.5 h-auto">
                  <div className="text-white text-xs">
                    Tree (
                    {valueType === "rateable" ? "2%" : "0.02%"})
                  </div>
                </TableHead>
                <TableHead className="border-r border-indigo-400 px-2 py-1.5 h-auto">
                  <div className="text-white text-xs">
                    Fire (
                    {valueType === "rateable" ? "5%" : "0.05%"})
                  </div>
                </TableHead>
                <TableHead className="border-r border-indigo-400 px-2 py-1.5 h-auto">
                  <div className="text-white text-xs">
                    Light (
                    {valueType === "rateable" ? "4%" : "0.04%"})
                  </div>
                </TableHead>
                <TableHead className="border-r border-indigo-400 px-2 py-1.5 h-auto">
                  <div className="text-white text-xs">
                    Drain (
                    {valueType === "rateable" ? "3%" : "0.03%"})
                  </div>
                </TableHead>
                <TableHead className="px-2 py-1.5 h-auto">
                  <div className="text-white text-xs">
                    Total Tax
                  </div>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {taxData.map((row) => (
                <TableRow
                  key={row.id}
                  className="hover:bg-indigo-100/40 transition-colors border-b border-indigo-100"
                >
                  {editingId === row.id && editData ? (
                    <>
                      <TableCell className="border-r border-indigo-100 px-1 py-0.5">
                        <Input
                          value={editData.taxes}
                          onChange={(e) =>
                            handleChange(
                              "taxes",
                              e.target.value,
                            )
                          }
                          className="border-indigo-300 focus:border-indigo-500 focus:ring-indigo-500 h-7 text-xs"
                        />
                      </TableCell>
                      <TableCell className="border-r border-indigo-100 px-1 py-0.5">
                        <Input
                          type="number"
                          value={editData.generalTax}
                          onChange={(e) =>
                            handleChange(
                              "generalTax",
                              e.target.value,
                            )
                          }
                          className="border-indigo-300 focus:border-indigo-500 focus:ring-indigo-500 h-7 text-center text-xs"
                        />
                      </TableCell>
                      <TableCell className="border-r border-indigo-100 px-1 py-0.5">
                        <Input
                          type="number"
                          value={editData.waterTax}
                          onChange={(e) =>
                            handleChange(
                              "waterTax",
                              e.target.value,
                            )
                          }
                          className="border-indigo-300 focus:border-indigo-500 focus:ring-indigo-500 h-7 text-center text-xs"
                        />
                      </TableCell>
                      <TableCell className="border-r border-indigo-100 px-1 py-0.5">
                        <Input
                          type="number"
                          value={editData.waterBenefitTax}
                          onChange={(e) =>
                            handleChange(
                              "waterBenefitTax",
                              e.target.value,
                            )
                          }
                          className="border-indigo-300 focus:border-indigo-500 focus:ring-indigo-500 h-7 text-center text-xs"
                        />
                      </TableCell>
                      <TableCell className="border-r border-indigo-100 px-1 py-0.5">
                        <Input
                          type="number"
                          value={editData.sewerageTax}
                          onChange={(e) =>
                            handleChange(
                              "sewerageTax",
                              e.target.value,
                            )
                          }
                          className="border-indigo-300 focus:border-indigo-500 focus:ring-indigo-500 h-7 text-center text-xs"
                        />
                      </TableCell>
                      <TableCell className="border-r border-indigo-100 px-1 py-0.5">
                        <Input
                          type="number"
                          value={editData.spEduTax}
                          onChange={(e) =>
                            handleChange(
                              "spEduTax",
                              e.target.value,
                            )
                          }
                          className="border-indigo-300 focus:border-indigo-500 focus:ring-indigo-500 h-7 text-center text-xs"
                        />
                      </TableCell>
                      <TableCell className="border-r border-indigo-100 px-1 py-0.5">
                        <Input
                          type="number"
                          value={editData.employee}
                          onChange={(e) =>
                            handleChange(
                              "employee",
                              e.target.value,
                            )
                          }
                          className="border-indigo-300 focus:border-indigo-500 focus:ring-indigo-500 h-7 text-center text-xs"
                        />
                      </TableCell>
                      <TableCell className="border-r border-indigo-100 px-1 py-0.5">
                        <Input
                          type="number"
                          value={editData.tree}
                          onChange={(e) =>
                            handleChange("tree", e.target.value)
                          }
                          className="border-indigo-300 focus:border-indigo-500 focus:ring-indigo-500 h-7 text-center text-xs"
                        />
                      </TableCell>
                      <TableCell className="border-r border-indigo-100 px-1 py-0.5">
                        <Input
                          type="number"
                          value={editData.fire}
                          onChange={(e) =>
                            handleChange("fire", e.target.value)
                          }
                          className="border-indigo-300 focus:border-indigo-500 focus:ring-indigo-500 h-7 text-center text-xs"
                        />
                      </TableCell>
                      <TableCell className="border-r border-indigo-100 px-1 py-0.5">
                        <Input
                          type="number"
                          value={editData.light}
                          onChange={(e) =>
                            handleChange(
                              "light",
                              e.target.value,
                            )
                          }
                          className="border-indigo-300 focus:border-indigo-500 focus:ring-indigo-500 h-7 text-center text-xs"
                        />
                      </TableCell>
                      <TableCell className="border-r border-indigo-100 px-1 py-0.5">
                        <Input
                          type="number"
                          value={editData.drain}
                          onChange={(e) =>
                            handleChange(
                              "drain",
                              e.target.value,
                            )
                          }
                          className="border-indigo-300 focus:border-indigo-500 focus:ring-indigo-500 h-7 text-center text-xs"
                        />
                      </TableCell>
                      <TableCell className="px-1 py-0.5">
                        <Input
                          value={formatNumber(
                            editData.totalTax,
                          )}
                          readOnly
                          className="bg-indigo-100 border-indigo-300 h-7 text-center text-xs"
                        />
                      </TableCell>
                    </>
                  ) : (
                    <>
                      <TableCell className="border-r border-indigo-100 px-1.5 py-0.5 text-xs">
                        <div
                          className={`px-2 py-0.5 rounded-md shadow-sm border-2 text-center ${getTaxLabelStyle(row.taxes)}`}
                        >
                          {row.taxes}
                        </div>
                      </TableCell>
                      <TableCell className="border-r border-indigo-100 px-1 py-0.5">
                        <div className="border border-indigo-300 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                          {formatNumber(row.generalTax)}
                        </div>
                      </TableCell>
                      <TableCell className="border-r border-indigo-100 px-1 py-0.5">
                        <div className="border border-indigo-300 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                          {formatNumber(row.waterTax)}
                        </div>
                      </TableCell>
                      <TableCell className="border-r border-indigo-100 px-1 py-0.5">
                        <div className="border border-indigo-300 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                          {formatNumber(row.waterBenefitTax)}
                        </div>
                      </TableCell>
                      <TableCell className="border-r border-indigo-100 px-1 py-0.5">
                        <div className="border border-indigo-300 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                          {formatNumber(row.sewerageTax)}
                        </div>
                      </TableCell>
                      <TableCell className="border-r border-indigo-100 px-1 py-0.5">
                        <div className="border border-indigo-300 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                          {formatNumber(row.spEduTax)}
                        </div>
                      </TableCell>
                      <TableCell className="border-r border-indigo-100 px-1 py-0.5">
                        <div className="border border-indigo-300 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                          {formatNumber(row.employee)}
                        </div>
                      </TableCell>
                      <TableCell className="border-r border-indigo-100 px-1 py-0.5">
                        <div className="border border-indigo-300 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                          {formatNumber(row.tree)}
                        </div>
                      </TableCell>
                      <TableCell className="border-r border-indigo-100 px-1 py-0.5">
                        <div className="border border-indigo-300 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                          {formatNumber(row.fire)}
                        </div>
                      </TableCell>
                      <TableCell className="border-r border-indigo-100 px-1 py-0.5">
                        <div className="border border-indigo-300 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                          {formatNumber(row.light)}
                        </div>
                      </TableCell>
                      <TableCell className="border-r border-indigo-100 px-1 py-0.5">
                        <div className="border border-indigo-300 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                          {formatNumber(row.drain)}
                        </div>
                      </TableCell>
                      <TableCell className="px-1 py-0.5">
                        <div className="border border-indigo-300 rounded px-1.5 py-0.5 text-center bg-white text-xs min-w-[60px]">
                          {formatNumber(row.totalTax)}
                        </div>
                      </TableCell>
                    </>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default React.memo(TaxDetails);