import React, { useState } from "react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Building2,
  Plus,
  Trash2,
  Edit,
  Home,
  Store,
  Landmark,
  Search,
  Eye,
  EyeOff,
} from "lucide-react";
import AmenitiesTable from "./AmenitiesTable";
import CommercialDetailsTable from "./CommercialDetailsTable";
import ResidentialDetailsTable from "./ResidentialDetailsTable";
import TaxDetails from "./TaxDetails";
import PropertyOwnerDialog from "./PropertyOwnerDialog";

interface ApartmentFloorData {
  id: number;
  wardNo?: string;
  propertyNo: string;
  mainPropertyNo?: string;
  floor: string;
  assessmentYear: string;
  constructionYear: string;
  constructionType: string;
  natureTypeBuilding: string;
  subtype: string;
  carpetAreaSqFt: string;
  carpetAreaSqM: string;
  builtUpAreaSqFt: string;
  builtUpAreaSqM: string;
  sdrrRate: string;
}

interface TaxData {
  id: number;
  taxType: string;
  rate: string;
  amount: string;
}

interface ApartmentDetailsProps {
  onRowClick?: (
    propertyData: any,
    allProperties: any[],
    index: number,
  ) => void;
  filterWardNo?: string;
  filterPropertyNo?: string;
}

const initialFloorData: ApartmentFloorData[] = [
  {
    id: 1,
    wardNo: "15",
    propertyNo: "A/101",
    mainPropertyNo: "2024/1234",
    floor: "Ground Floor",
    assessmentYear: "2024-25",
    constructionYear: "2020",
    constructionType: "RCC",
    natureTypeBuilding: "Residential",
    subtype: "2BHK",
    carpetAreaSqFt: "850",
    carpetAreaSqM: "78.97",
    builtUpAreaSqFt: "1020",
    builtUpAreaSqM: "94.76",
    sdrrRate: "12000",
  },
  {
    id: 2,
    wardNo: "15",
    propertyNo: "A/102",
    mainPropertyNo: "2024/1234",
    floor: "First Floor",
    assessmentYear: "2024-25",
    constructionYear: "2020",
    constructionType: "RCC",
    natureTypeBuilding: "Residential",
    subtype: "3BHK",
    carpetAreaSqFt: "1200",
    carpetAreaSqM: "111.48",
    builtUpAreaSqFt: "1440",
    builtUpAreaSqM: "133.78",
    sdrrRate: "12000",
  },
  {
    id: 3,
    wardNo: "16",
    propertyNo: "B/201",
    mainPropertyNo: "2024/5678",
    floor: "Ground Floor",
    assessmentYear: "2024-25",
    constructionYear: "2019",
    constructionType: "RCC",
    natureTypeBuilding: "Commercial",
    subtype: "Shop",
    carpetAreaSqFt: "650",
    carpetAreaSqM: "60.39",
    builtUpAreaSqFt: "780",
    builtUpAreaSqM: "72.46",
    sdrrRate: "15000",
  },
  {
    id: 4,
    wardNo: "16",
    propertyNo: "B/202",
    mainPropertyNo: "2024/1235",
    floor: "First Floor",
    assessmentYear: "2024-25",
    constructionYear: "2019",
    constructionType: "RCC",
    natureTypeBuilding: "Residential",
    subtype: "1BHK",
    carpetAreaSqFt: "550",
    carpetAreaSqM: "51.10",
    builtUpAreaSqFt: "660",
    builtUpAreaSqM: "61.32",
    sdrrRate: "10000",
  },
  {
    id: 5,
    wardNo: "17",
    propertyNo: "C/301",
    mainPropertyNo: "2024/3456",
    floor: "Ground Floor",
    assessmentYear: "2024-25",
    constructionYear: "2021",
    constructionType: "RCC",
    natureTypeBuilding: "Commercial",
    subtype: "Office",
    carpetAreaSqFt: "1100",
    carpetAreaSqM: "102.19",
    builtUpAreaSqFt: "1320",
    builtUpAreaSqM: "122.63",
    sdrrRate: "18000",
  },
  {
    id: 6,
    wardNo: "18",
    propertyNo: "D/401",
    mainPropertyNo: "2024/7890",
    floor: "Second Floor",
    assessmentYear: "2024-25",
    constructionYear: "2020",
    constructionType: "RCC",
    natureTypeBuilding: "Residential",
    subtype: "2BHK",
    carpetAreaSqFt: "900",
    carpetAreaSqM: "83.61",
    builtUpAreaSqFt: "1080",
    builtUpAreaSqM: "100.34",
    sdrrRate: "11000",
  },
];

const initialTaxData: TaxData[] = [
  { id: 1, taxType: "General Tax", rate: "20%", amount: "0" },
  { id: 2, taxType: "Water Tax", rate: "5%", amount: "0" },
  { id: 3, taxType: "Drainage Tax", rate: "3%", amount: "0" },
  {
    id: 4,
    taxType: "Street Light Tax",
    rate: "2%",
    amount: "0",
  },
  {
    id: 5,
    taxType: "Education Cess",
    rate: "10%",
    amount: "0",
  },
  {
    id: 6,
    taxType: "Fire Service Tax",
    rate: "1%",
    amount: "0",
  },
  {
    id: 7,
    taxType: "Solid Waste Management",
    rate: "2%",
    amount: "0",
  },
];

export default function ApartmentDetails({
  onRowClick,
  filterWardNo = "",
  filterPropertyNo = "",
}: ApartmentDetailsProps = {}) {
  const [activeTab, setActiveTab] = useState("amenities");
  const [prevTab, setPrevTab] = useState("amenities");
  const [animationClass, setAnimationClass] = useState("");
  const [floorData, setFloorData] =
    useState<ApartmentFloorData[]>(initialFloorData);
  const [taxData, setTaxData] =
    useState<TaxData[]>(initialTaxData);

  // Sub-tab states for Rateable/Capital/Dual Method
  const [amenitiesSubTab, setAmenitiesSubTab] =
    useState("rateable");
  const [commercialSubTab, setCommercialSubTab] =
    useState("rateable");
  const [residentialSubTab, setResidentialSubTab] =
    useState("rateable");

  // Centralized search and expand state
  const [searchTerm, setSearchTerm] = useState("");
  const [isExpanded, setIsExpanded] = useState(true);

  // Apply filtering based on wardNo and mainPropertyNo
  const filteredFloorData = React.useMemo(() => {
    let filtered = floorData;

    // Apply ward/property filtering
    if (filterWardNo || filterPropertyNo) {
      filtered = filtered.filter((row) => {
        const matchesWard =
          !filterWardNo || row.wardNo === filterWardNo;
        const matchesProperty =
          !filterPropertyNo ||
          row.mainPropertyNo === filterPropertyNo;
        return matchesWard && matchesProperty;
      });
    }

    // Apply search term filtering
    if (searchTerm) {
      filtered = filtered.filter(
        (row) =>
          row.propertyNo
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          row.floor
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          row.subtype
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          row.natureTypeBuilding
            .toLowerCase()
            .includes(searchTerm.toLowerCase()),
      );
    }

    return filtered;
  }, [floorData, filterWardNo, filterPropertyNo, searchTerm]);

  // Tax totals for Apartment section
  const [apartmentRateableTotal, setApartmentRateableTotal] =
    useState<number>(150000); // Sample base value
  const [apartmentTaxTotal, setApartmentTaxTotal] =
    useState<number>(0);

  // Property Owner Dialog state
  const [ownerDialogOpen, setOwnerDialogOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] =
    useState<any>(null);

  // Tab order for determining animation direction
  const tabOrder = ["amenities", "commercial", "residential"];

  // Handle tab change with animation
  const handleTabChange = (newTab: string) => {
    const prevIndex = tabOrder.indexOf(prevTab);
    const newIndex = tabOrder.indexOf(newTab);

    // Determine animation direction
    if (newIndex > prevIndex) {
      setAnimationClass("page-turn-forward");
    } else {
      setAnimationClass("page-turn-backward");
    }

    setPrevTab(activeTab);
    setActiveTab(newTab);

    // Remove animation class after animation completes
    setTimeout(() => {
      setAnimationClass("");
    }, 1400);
  };

  // Handle row click - open dialog only (no tab switching)
  const handleRowClick = (propertyData: any, index: number) => {
    setSelectedProperty(propertyData);
    setOwnerDialogOpen(true);

    // Pass to parent with all properties
    if (onRowClick) {
      onRowClick(propertyData, floorData, index);
    }
  };

  // Handle view in rateable - called from dialog button
  const handleViewInRateable = () => {
    if (selectedProperty && onRowClick) {
      const index = floorData.findIndex(
        (item) => item.id === selectedProperty.id,
      );
      onRowClick(selectedProperty, floorData, index);
    }
  };

  const addFloorRow = () => {
    const newRow: ApartmentFloorData = {
      id: Date.now(),
      propertyNo: "",
      floor: "",
      assessmentYear: "",
      constructionYear: "",
      constructionType: "",
      natureTypeBuilding: "",
      subtype: "",
      carpetAreaSqFt: "",
      carpetAreaSqM: "",
      builtUpAreaSqFt: "",
      builtUpAreaSqM: "",
      sdrrRate: "",
    };
    setFloorData([...floorData, newRow]);
  };

  const deleteFloorRow = (id: number) => {
    setFloorData(floorData.filter((row) => row.id !== id));
  };

  const updateFloorField = (
    id: number,
    field: keyof ApartmentFloorData,
    value: string,
  ) => {
    setFloorData(
      floorData.map((row) =>
        row.id === id ? { ...row, [field]: value } : row,
      ),
    );
  };

  const updateTaxField = (
    id: number,
    field: keyof TaxData,
    value: string,
  ) => {
    setTaxData(
      taxData.map((row) =>
        row.id === id ? { ...row, [field]: value } : row,
      ),
    );
  };

  return (
    <div className="space-y-2">
      {/* Nested Tabs for Amenities, Commercial, Residential */}
      <Tabs
        value={activeTab}
        onValueChange={handleTabChange}
        className="w-full"
      >
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-200 px-2 py-1.5 rounded-t-lg">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <TabsList className="bg-white/80 backdrop-blur-sm border border-amber-200 shadow-md h-8">
                <TabsTrigger
                  value="amenities"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600 data-[state=active]:to-orange-600 data-[state=active]:text-white transition-all duration-200 px-3 py-1 text-xs"
                >
                  <Landmark className="w-3 h-3 mr-1" />
                  Amenities
                </TabsTrigger>
                <TabsTrigger
                  value="commercial"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-600 data-[state=active]:to-red-600 data-[state=active]:text-white transition-all duration-200 px-3 py-1 text-xs"
                >
                  <Store className="w-3 h-3 mr-1" />
                  Commercial Details
                </TabsTrigger>
                <TabsTrigger
                  value="residential"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-indigo-600 data-[state=active]:text-white transition-all duration-200 px-3 py-1 text-xs"
                >
                  <Home className="w-3 h-3 mr-1" />
                  Residential Details
                </TabsTrigger>
              </TabsList>

              {/* Dynamic Sub-tabs based on active main tab */}
              <div className="bg-gradient-to-r from-slate-50 to-gray-50 border border-slate-300 h-7 shadow-sm rounded-md flex items-center p-0.5 gap-0.5">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    if (activeTab === "amenities")
                      setAmenitiesSubTab("rateable");
                    else if (activeTab === "commercial")
                      setCommercialSubTab("rateable");
                    else if (activeTab === "residential")
                      setResidentialSubTab("rateable");
                  }}
                  className={`${
                    (activeTab === "amenities" &&
                      amenitiesSubTab === "rateable") ||
                    (activeTab === "commercial" &&
                      commercialSubTab === "rateable") ||
                    (activeTab === "residential" &&
                      residentialSubTab === "rateable")
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700"
                      : "hover:bg-slate-100"
                  } transition-all duration-200 px-3 py-0 h-6 text-xs rounded`}
                >
                  Rateable
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    if (activeTab === "amenities")
                      setAmenitiesSubTab("capital");
                    else if (activeTab === "commercial")
                      setCommercialSubTab("capital");
                    else if (activeTab === "residential")
                      setResidentialSubTab("capital");
                  }}
                  className={`${
                    (activeTab === "amenities" &&
                      amenitiesSubTab === "capital") ||
                    (activeTab === "commercial" &&
                      commercialSubTab === "capital") ||
                    (activeTab === "residential" &&
                      residentialSubTab === "capital")
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700"
                      : "hover:bg-slate-100"
                  } transition-all duration-200 px-3 py-0 h-6 text-xs rounded`}
                >
                  Capital
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    if (activeTab === "amenities")
                      setAmenitiesSubTab("dualmethod");
                    else if (activeTab === "commercial")
                      setCommercialSubTab("dualmethod");
                    else if (activeTab === "residential")
                      setResidentialSubTab("dualmethod");
                  }}
                  className={`${
                    (activeTab === "amenities" &&
                      amenitiesSubTab === "dualmethod") ||
                    (activeTab === "commercial" &&
                      commercialSubTab === "dualmethod") ||
                    (activeTab === "residential" &&
                      residentialSubTab === "dualmethod")
                      ? "bg-gradient-to-r from-orange-600 to-red-600 text-white hover:from-orange-700 hover:to-red-700"
                      : "hover:bg-slate-100"
                  } transition-all duration-200 px-3 py-0 h-6 text-xs rounded`}
                >
                  Dual Method
                </Button>
              </div>
            </div>

            {/* Centralized Search and Eye Icon */}
            <div className="flex items-center gap-2">
              {/* Search Box */}
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-gray-400 absolute left-2.5" />
                <Input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(e.target.value)
                  }
                  className="pl-8 pr-3 py-1 h-7 text-xs border-2 border-amber-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 w-64 shadow-sm"
                />
              </div>
              {/* Toggle Eye Icon */}
              <Button
                onClick={() => setIsExpanded(!isExpanded)}
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0 hover:bg-amber-100"
                title={
                  isExpanded ? "Collapse table" : "Expand table"
                }
              >
                {isExpanded ? (
                  <Eye className="w-4 h-4 text-amber-700" />
                ) : (
                  <EyeOff className="w-4 h-4 text-amber-700" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Amenities Tab Content */}
        <TabsContent
          value="amenities"
          className="mt-0 space-y-2"
        >
          {amenitiesSubTab === "rateable" && (
            <AmenitiesTable
              searchTerm={searchTerm}
              isExpanded={isExpanded}
              onRowClick={handleRowClick}
            />
          )}

          {amenitiesSubTab === "capital" && (
            <AmenitiesTable
              searchTerm={searchTerm}
              isExpanded={isExpanded}
              onRowClick={handleRowClick}
            />
          )}

          {amenitiesSubTab === "dualmethod" && (
            <div className="space-y-1">
              {/* Rateable Method */}
              <div className="bg-white rounded-lg shadow-md border border-indigo-200 overflow-hidden">
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-indigo-100 px-2 py-0.5">
                  <h4 className="text-indigo-700 text-xs">
                    Rateable Method
                  </h4>
                </div>
                <div className="p-0">
                  <AmenitiesTable
                    searchTerm={searchTerm}
                    isExpanded={isExpanded}
                    onRowClick={handleRowClick}
                  />
                </div>
              </div>
            </div>
          )}
        </TabsContent>

        {/* Commercial Details Tab Content */}
        <TabsContent
          value="commercial"
          className="mt-0 space-y-2"
        >
          {commercialSubTab === "rateable" && (
            <CommercialDetailsTable
              searchTerm={searchTerm}
              isExpanded={isExpanded}
              onRowClick={handleRowClick}
              viewType="rateable"
            />
          )}

          {commercialSubTab === "capital" && (
            <CommercialDetailsTable
              searchTerm={searchTerm}
              isExpanded={isExpanded}
              onRowClick={handleRowClick}
              viewType="capital"
            />
          )}

          {commercialSubTab === "dualmethod" && (
            <div className="space-y-1">
              {/* Rateable Method */}
              <div className="bg-white rounded-lg shadow-md border border-indigo-200 overflow-hidden">
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-indigo-100 px-2 py-0.5">
                  <h4 className="text-indigo-700 text-xs">
                    Rateable Method
                  </h4>
                </div>
                <div className="p-0">
                  <CommercialDetailsTable
                    searchTerm={searchTerm}
                    isExpanded={isExpanded}
                    onRowClick={handleRowClick}
                    viewType="dualmethod"
                  />
                </div>
              </div>
            </div>
          )}
        </TabsContent>

        {/* Residential Details Tab Content */}
        <TabsContent
          value="residential"
          className="mt-0 space-y-2"
        >
          {residentialSubTab === "rateable" && (
            <ResidentialDetailsTable
              searchTerm={searchTerm}
              isExpanded={isExpanded}
              onRowClick={handleRowClick}
              viewType="rateable"
            />
          )}

          {residentialSubTab === "capital" && (
            <ResidentialDetailsTable
              searchTerm={searchTerm}
              isExpanded={isExpanded}
              onRowClick={handleRowClick}
              viewType="capital"
            />
          )}

          {residentialSubTab === "dualmethod" && (
            <div className="space-y-1">
              {/* Rateable Method */}
              <div className="bg-white rounded-lg shadow-md border border-indigo-200 overflow-hidden">
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-indigo-100 px-2 py-0.5">
                  <h4 className="text-indigo-700 text-xs">
                    Rateable Method
                  </h4>
                </div>
                <div className="p-0">
                  <ResidentialDetailsTable
                    searchTerm={searchTerm}
                    isExpanded={isExpanded}
                    onRowClick={handleRowClick}
                    viewType="dualmethod"
                  />
                </div>
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Tax Details Section - Appears in all tabs */}
      <div className="bg-white rounded shadow-lg border border-amber-100 overflow-hidden">
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-100 px-0.5 py-0.5">
          <div className="flex items-center justify-between gap-0.5">
            <h3 className="text-amber-700 text-xs">
              Tax Details
            </h3>

            <div className="flex items-center gap-0.5">
              <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-1.5 py-0.5 rounded shadow-sm text-xs">
                <span className="opacity-70">Total RV :- </span>
                <span>
                  {apartmentRateableTotal.toLocaleString(
                    "en-IN",
                  )}
                </span>
              </div>
              <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-1.5 py-0.5 rounded shadow-sm text-xs">
                <span className="opacity-70">
                  Total Tax :-{" "}
                </span>
                <span>
                  {apartmentTaxTotal.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-0.5">
          <TaxDetails
            valueType="rateable"
            onTotalChange={setApartmentTaxTotal}
            baseValue={apartmentRateableTotal}
            customRowNames={{
              row1: "Amenities Tax",
              row2: "Commercial Tax",
              row3: "Residential Tax",
              row4: "Total Tax",
            }}
          />
        </div>
      </div>

      {/* Property Owner Dialog */}
      <PropertyOwnerDialog
        open={ownerDialogOpen}
        onOpenChange={setOwnerDialogOpen}
        propertyData={selectedProperty}
        onViewInRateable={handleViewInRateable}
      />
    </div>
  );
}

// Reusable Apartment Floor Table Component
interface ApartmentFloorTableProps {
  data: ApartmentFloorData[];
  onAdd: () => void;
  onDelete: (id: number) => void;
  onUpdate: (
    id: number,
    field: keyof ApartmentFloorData,
    value: string,
  ) => void;
  title: string;
  headerColor: string;
}

function ApartmentFloorTable({
  data,
  onAdd,
  onDelete,
  onUpdate,
  title,
  headerColor,
}: ApartmentFloorTableProps) {
  return (
    <div className="bg-white rounded-lg shadow-md border border-slate-200 overflow-hidden">
      <div
        className={`bg-gradient-to-r ${headerColor} px-2 py-1.5 flex items-center justify-between`}
      >
        <h4 className="text-white text-xs">{title}</h4>
        <Button
          onClick={onAdd}
          size="sm"
          className="h-6 px-2 text-xs bg-white/20 hover:bg-white/30 text-white border-white/30"
        >
          <Plus className="w-3 h-3 mr-1" />
          Add Row
        </Button>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50">
              <TableHead className="text-xs h-8 min-w-[80px]">
                Property No
              </TableHead>
              <TableHead className="text-xs h-8 min-w-[100px]">
                Floor
              </TableHead>
              <TableHead className="text-xs h-8 min-w-[100px]">
                Assessment Year
              </TableHead>
              <TableHead className="text-xs h-8 min-w-[110px]">
                Construction Year
              </TableHead>
              <TableHead className="text-xs h-8 min-w-[120px]">
                Construction Type
              </TableHead>
              <TableHead className="text-xs h-8 min-w-[140px]">
                Nature/Type Building
              </TableHead>
              <TableHead className="text-xs h-8 min-w-[90px]">
                Subtype
              </TableHead>
              <TableHead className="text-xs h-8 min-w-[110px]">
                Carpet Area (Sq.Ft)
              </TableHead>
              <TableHead className="text-xs h-8 min-w-[110px]">
                Carpet Area (Sq.M)
              </TableHead>
              <TableHead className="text-xs h-8 min-w-[120px]">
                Built-up Area (Sq.Ft)
              </TableHead>
              <TableHead className="text-xs h-8 min-w-[120px]">
                Built-up Area (Sq.M)
              </TableHead>
              <TableHead className="text-xs h-8 min-w-[90px]">
                SDRR Rate
              </TableHead>
              <TableHead className="text-xs h-8 w-20">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row) => (
              <TableRow
                key={row.id}
                className="hover:bg-slate-50"
              >
                <TableCell className="py-1 px-2">
                  <Input
                    value={row.propertyNo}
                    onChange={(e) =>
                      onUpdate(
                        row.id,
                        "propertyNo",
                        e.target.value,
                      )
                    }
                    className="h-6 text-xs"
                  />
                </TableCell>
                <TableCell className="py-1 px-2">
                  <Select
                    value={row.floor}
                    onValueChange={(value) =>
                      onUpdate(row.id, "floor", value)
                    }
                  >
                    <SelectTrigger className="h-6 text-xs">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Ground Floor">
                        Ground Floor
                      </SelectItem>
                      <SelectItem value="First Floor">
                        First Floor
                      </SelectItem>
                      <SelectItem value="Second Floor">
                        Second Floor
                      </SelectItem>
                      <SelectItem value="Third Floor">
                        Third Floor
                      </SelectItem>
                      <SelectItem value="Fourth Floor">
                        Fourth Floor
                      </SelectItem>
                      <SelectItem value="Basement">
                        Basement
                      </SelectItem>
                      <SelectItem value="Terrace">
                        Terrace
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="py-1 px-2">
                  <Input
                    value={row.assessmentYear}
                    onChange={(e) =>
                      onUpdate(
                        row.id,
                        "assessmentYear",
                        e.target.value,
                      )
                    }
                    className="h-6 text-xs"
                  />
                </TableCell>
                <TableCell className="py-1 px-2">
                  <Input
                    value={row.constructionYear}
                    onChange={(e) =>
                      onUpdate(
                        row.id,
                        "constructionYear",
                        e.target.value,
                      )
                    }
                    className="h-6 text-xs"
                  />
                </TableCell>
                <TableCell className="py-1 px-2">
                  <Select
                    value={row.constructionType}
                    onValueChange={(value) =>
                      onUpdate(
                        row.id,
                        "constructionType",
                        value,
                      )
                    }
                  >
                    <SelectTrigger className="h-6 text-xs">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="RCC">RCC</SelectItem>
                      <SelectItem value="Steel Frame">
                        Steel Frame
                      </SelectItem>
                      <SelectItem value="Load Bearing">
                        Load Bearing
                      </SelectItem>
                      <SelectItem value="Wooden">
                        Wooden
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="py-1 px-2">
                  <Select
                    value={row.natureTypeBuilding}
                    onValueChange={(value) =>
                      onUpdate(
                        row.id,
                        "natureTypeBuilding",
                        value,
                      )
                    }
                  >
                    <SelectTrigger className="h-6 text-xs">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Residential">
                        Residential
                      </SelectItem>
                      <SelectItem value="Commercial">
                        Commercial
                      </SelectItem>
                      <SelectItem value="Industrial">
                        Industrial
                      </SelectItem>
                      <SelectItem value="Mixed">
                        Mixed
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="py-1 px-2">
                  <Input
                    value={row.subtype}
                    onChange={(e) =>
                      onUpdate(
                        row.id,
                        "subtype",
                        e.target.value,
                      )
                    }
                    className="h-6 text-xs"
                    placeholder="e.g., 2BHK"
                  />
                </TableCell>
                <TableCell className="py-1 px-2">
                  <Input
                    value={row.carpetAreaSqFt}
                    onChange={(e) =>
                      onUpdate(
                        row.id,
                        "carpetAreaSqFt",
                        e.target.value,
                      )
                    }
                    className="h-6 text-xs"
                    type="number"
                  />
                </TableCell>
                <TableCell className="py-1 px-2">
                  <Input
                    value={row.carpetAreaSqM}
                    onChange={(e) =>
                      onUpdate(
                        row.id,
                        "carpetAreaSqM",
                        e.target.value,
                      )
                    }
                    className="h-6 text-xs"
                    type="number"
                  />
                </TableCell>
                <TableCell className="py-1 px-2">
                  <Input
                    value={row.builtUpAreaSqFt}
                    onChange={(e) =>
                      onUpdate(
                        row.id,
                        "builtUpAreaSqFt",
                        e.target.value,
                      )
                    }
                    className="h-6 text-xs"
                    type="number"
                  />
                </TableCell>
                <TableCell className="py-1 px-2">
                  <Input
                    value={row.builtUpAreaSqM}
                    onChange={(e) =>
                      onUpdate(
                        row.id,
                        "builtUpAreaSqM",
                        e.target.value,
                      )
                    }
                    className="h-6 text-xs"
                    type="number"
                  />
                </TableCell>
                <TableCell className="py-1 px-2">
                  <Input
                    value={row.sdrrRate}
                    onChange={(e) =>
                      onUpdate(
                        row.id,
                        "sdrrRate",
                        e.target.value,
                      )
                    }
                    className="h-6 text-xs"
                    type="number"
                  />
                </TableCell>
                <TableCell className="py-1 px-2">
                  <Button
                    onClick={() => onDelete(row.id)}
                    size="sm"
                    variant="destructive"
                    className="h-6 w-6 p-0"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}