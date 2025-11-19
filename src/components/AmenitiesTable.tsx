import React, { useState } from "react";
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ExternalLink,
} from "lucide-react";

interface AmenitiesTableProps {
  filterLimit?: number | null;
  searchTerm?: string;
  isExpanded?: boolean;
  onRowClick?: (propertyData: any, index: number) => void;
}

const AmenitiesTable = ({
  filterLimit,
  searchTerm = "",
  isExpanded = true,
  onRowClick,
}: AmenitiesTableProps) => {
  const [sortConfig, setSortConfig] = useState<{
    key: string | null;
    direction: "asc" | "desc" | null;
  }>({
    key: null,
    direction: null,
  });

  const tableData = [
    {
      newPartitionNo: "AP001",
      floor: "G",
      assessmentYear: "2000",
      constructionYear: "2000",
      use: "मराठी साहेब्रत",
      carpetArea: "2580.24 / 900",
      builtupArea: "2580.24 / 900",
      rv: "3216.288 / 1150",
      totalTax: "14529",
      type: "Amenity",
      ownerName: "Society Welfare Committee",
      occupierName: "Member Services",
      mobileNo: "+91 98765 43210",
      emailId: "amenities@society.com",
      wingName: "Main Block",
      description: "मराठी साहेब्रत - Reading Room",
      oldPropertyNo: "OLD-AP001",
      constructionType: "RCC",
      ocDate: "15/03/2000",
    },
    {
      newPartitionNo: "AP002",
      floor: "G",
      assessmentYear: "2000",
      constructionYear: "2000",
      use: "शेरडिन क्रीमच",
      carpetArea: "43.06 / 15",
      builtupArea: "43.06 / 15",
      rv: "51.672 / 18",
      totalTax: "169",
      type: "Amenity",
      ownerName: "Society Welfare Committee",
      occupierName: "Garden Maintenance",
      mobileNo: "+91 98765 43211",
      emailId: "garden@society.com",
      wingName: "Main Block",
      description: "शेरडिन क्रीमच - Garden Area",
      oldPropertyNo: "OLD-AP002",
      constructionType: "Open Area",
      ocDate: "15/03/2000",
    },
    {
      newPartitionNo: "AP003",
      floor: "1",
      assessmentYear: "2001",
      constructionYear: "2001",
      use: "Club House",
      carpetArea: "1200.50 / 420",
      builtupArea: "1200.50 / 420",
      rv: "1500.75 / 525",
      totalTax: "9588",
      type: "Amenity",
      ownerName: "Society Management",
      occupierName: "Club Manager - Rajesh Kumar",
      mobileNo: "+91 98765 43212",
      emailId: "clubhouse@society.com",
      wingName: "Community Block",
      description: "Club House - Recreation Facility",
      oldPropertyNo: "OLD-AP003",
      constructionType: "RCC",
      ocDate: "20/05/2001",
    },
    {
      newPartitionNo: "AP004",
      floor: "1",
      assessmentYear: "2002",
      constructionYear: "2002",
      use: "Swimming Pool",
      carpetArea: "800.30 / 280",
      builtupArea: "800.30 / 280",
      rv: "1000.40 / 350",
      totalTax: "5415",
      type: "Amenity",
      ownerName: "Society Management",
      occupierName: "Pool Supervisor - Amit Patel",
      mobileNo: "+91 98765 43213",
      emailId: "pool@society.com",
      wingName: "Recreation Block",
      description: "Swimming Pool - Olympic Size",
      oldPropertyNo: "OLD-AP004",
      constructionType: "RCC with Tiling",
      ocDate: "10/08/2002",
    },
    {
      newPartitionNo: "AP005",
      floor: "G",
      assessmentYear: "2003",
      constructionYear: "2003",
      use: "Gymnasium",
      carpetArea: "600.25 / 210",
      builtupArea: "600.25 / 210",
      rv: "750.30 / 263",
      totalTax: "3880",
      type: "Amenity",
      ownerName: "Society Management",
      occupierName: "Gym Trainer - Priya Sharma",
      mobileNo: "+91 98765 43214",
      emailId: "gym@society.com",
      wingName: "Health Block",
      description: "Gymnasium - Modern Equipment",
      oldPropertyNo: "OLD-AP005",
      constructionType: "RCC",
      ocDate: "25/11/2003",
    },
    {
      newPartitionNo: "AP006",
      floor: "2",
      assessmentYear: "2004",
      constructionYear: "2004",
      use: "Library",
      carpetArea: "450.80 / 158",
      builtupArea: "450.80 / 158",
      rv: "563.50 / 197",
      totalTax: "2277",
      type: "Amenity",
      ownerName: "Society Management",
      occupierName: "Librarian - Anjali Deshmukh",
      mobileNo: "+91 98765 43215",
      emailId: "library@society.com",
      wingName: "Academic Block",
      description: "Library - Reading & Study",
      oldPropertyNo: "OLD-AP006",
      constructionType: "RCC",
      ocDate: "05/01/2004",
    },
    {
      newPartitionNo: "AP007",
      floor: "G",
      assessmentYear: "2005",
      constructionYear: "2005",
      use: "Children Play Area",
      carpetArea: "300.60 / 105",
      builtupArea: "300.60 / 105",
      rv: "375.75 / 131",
      totalTax: "1310",
      type: "Amenity",
      ownerName: "Society Management",
      occupierName: "Play Area Supervisor",
      mobileNo: "+91 98765 43216",
      emailId: "playarea@society.com",
      wingName: "Kids Zone",
      description: "Children Play Area - Safe & Fun",
      oldPropertyNo: "OLD-AP007",
      constructionType: "Open Space",
      ocDate: "15/04/2005",
    },
    {
      newPartitionNo: "AP008",
      floor: "1",
      assessmentYear: "2006",
      constructionYear: "2006",
      use: "Community Hall",
      carpetArea: "900.45 / 315",
      builtupArea: "900.45 / 315",
      rv: "1125.56 / 394",
      totalTax: "7026",
      type: "Amenity",
      ownerName: "Society Management",
      occupierName: "Hall Manager - Sunil Rao",
      mobileNo: "+91 98765 43217",
      emailId: "communityhall@society.com",
      wingName: "Event Block",
      description: "Community Hall - Events & Functions",
      oldPropertyNo: "OLD-AP008",
      constructionType: "RCC",
      ocDate: "20/09/2006",
    },
  ];

  const filteredData = tableData.filter((row) =>
    Object.values(row).some((value) =>
      value
        .toString()
        .toLowerCase()
        .includes(searchTerm.toLowerCase()),
    ),
  );

  const getSortedData = () => {
    if (!sortConfig.key) return filteredData;

    const sorted = [...filteredData].sort((a, b) => {
      const aVal = a[sortConfig.key as keyof typeof a];
      const bVal = b[sortConfig.key as keyof typeof b];

      const aNum = parseFloat(aVal?.toString() || "0");
      const bNum = parseFloat(bVal?.toString() || "0");

      if (!isNaN(aNum) && !isNaN(bNum)) {
        return sortConfig.direction === "asc"
          ? aNum - bNum
          : bNum - aNum;
      }

      const aStr = String(aVal || "").toLowerCase();
      const bStr = String(bVal || "").toLowerCase();

      if (aStr < bStr)
        return sortConfig.direction === "asc" ? -1 : 1;
      if (aStr > bStr)
        return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });

    return sorted;
  };

  const sortedData = getSortedData();

  let limitedData = sortedData;
  if (filterLimit !== null && filterLimit !== undefined) {
    limitedData = sortedData.slice(0, filterLimit);
  }

  const displayedData = isExpanded
    ? limitedData
    : limitedData.slice(0, 4);

  const handleSort = (key: string) => {
    let direction: "asc" | "desc" = "asc";
    if (
      sortConfig.key === key &&
      sortConfig.direction === "asc"
    ) {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const columns = [
    { label: "New Partition No.", key: "newPartitionNo" },
    { label: "Floor", key: "floor" },
    { label: "Assessment Year", key: "assessmentYear" },
    { label: "Con Year", key: "constructionYear" },
    { label: "Use", key: "use" },
    { label: "Carpet A (sqft/sqmtr)", key: "carpetArea" },
    { label: "Builtup A (sqFt/sqMtr)", key: "builtupArea" },
    { label: "RV", key: "rv" },
    { label: "Total Tax", key: "totalTax" },
  ];

  return (
    <div className="bg-white shadow-sm rounded border border-gray-300">
      <div
        className="overflow-x-auto scrollbar-visible"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "#888 #f1f1f1",
        }}
      >
        <div
          className={
            isExpanded
              ? "max-h-[280px] overflow-y-auto scrollbar-visible"
              : ""
          }
        >
          <table className="text-xs w-full">
            <thead
              style={{
                backgroundColor: "#d9e3ec",
                color: "black",
              }}
            >
              <tr>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className="px-2 py-1.5 text-left whitespace-nowrap border border-gray-300 bg-slate-200 cursor-pointer hover:bg-slate-300 transition-colors"
                    onClick={() => handleSort(col.key)}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span>{col.label}</span>
                      {sortConfig.key === col.key ? (
                        sortConfig.direction === "asc" ? (
                          <ArrowUp className="w-3 h-3" />
                        ) : (
                          <ArrowDown className="w-3 h-3" />
                        )
                      ) : (
                        <ArrowUpDown className="w-3 h-3 opacity-40" />
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {displayedData.length > 0 ? (
                displayedData.map((row, rowIdx) => {
                  const isEven = rowIdx % 2 === 0;
                  const cellBgColor = isEven
                    ? "bg-amber-50"
                    : "bg-amber-25";

                  return (
                    <tr
                      key={rowIdx}
                      onClick={() => onRowClick?.(row, rowIdx)}
                      className="cursor-pointer"
                      title="Click to view in Rateable/Capital/Dual Method"
                    >
                      {columns.map((col) => (
                        <td
                          key={col.key}
                          className="border-none px-2 py-0.5 whitespace-nowrap"
                        >
                          <div
                            className={`${cellBgColor} rounded-lg px-3 py-1 border border-amber-200 shadow-sm hover:border-amber-400 transition-colors text-amber-800 ${col.key === "newPartitionNo" ? "flex items-center gap-1" : ""}`}
                          >
                            {col.key === "newPartitionNo" && (
                              <ExternalLink className="w-3 h-3 text-amber-600 flex-shrink-0" />
                            )}
                            {row[col.key as keyof typeof row]}
                          </div>
                        </td>
                      ))}
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="px-4 py-8 text-center text-gray-600 bg-gray-50"
                  >
                    No results found for "{searchTerm}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AmenitiesTable;