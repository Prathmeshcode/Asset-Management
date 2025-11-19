import React, {
  useEffect,
  useRef,
  useState,
  useMemo,
} from "react";
import {
  Plus,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Info,
  CheckCircle,
  Trash2,
  X,
  ChevronRight,
  ChevronDown,
  Home,
} from "lucide-react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "./ui/context-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "./ui/tooltip";
import RoomSubmissionForm from "./RoomSubmissionForm";
import EditFloorInformation from "./EditFloorInformation";
import RoomWiseSubmission from "./RoomWiseSubmission";
import RenterManagementDialog from "./RenterManagementDialog";
import Swal from "sweetalert2";
import { getRecordStatus } from "../utils/reassessmentComparison";

// Dropdown options
const FLOOR_OPTIONS = [
  "Ground Floor",
  "1st Floor",
  "2nd Floor",
  "3rd Floor",
  "4th Floor",
  "5th Floor",
  "6th Floor",
  "7th Floor",
  "8th Floor",
  "9th Floor",
  "10th Floor",
];
const CONSTRUCTION_TYPE_OPTIONS = [
  "RCC",
  "Load Bearing",
  "Steel Frame",
  "Wooden",
  "Mixed",
];
const USE_OPTIONS = [
  "Residential",
  "Commercial",
  "Industrial",
  "Mixed Use",
];
const SUBTYPE_OPTIONS = [
  "Apartment",
  "Office",
  "Shop",
  "Warehouse",
  "Restaurant",
  "Hotel",
  "Factory",
  "Showroom",
];
const RENTER_OPTIONS = ["No", "Yes"];

interface FloorDetailsProps {
  valueType: "rateable" | "capital";
  onTotalChange?: (total: number) => void;
  onResidentialTotalChange?: (total: number) => void;
  onCommercialTotalChange?: (total: number) => void;
  sharedData?: any[] | null;
  onDataChange?: (data: any[]) => void;
  apartmentProperty?: any | null;
  filterWardNo?: string;
  filterPropertyNo?: string;
  hideFormSection?: boolean;
  filteredData?: any[] | null; // NEW: Pre-filtered data for reassessment
  showStatusBadges?: boolean; // NEW: Show status badges (NEW, UPDATED, OLD)
  sharedLanguage?: "english" | "marathi"; // Language support
}

const FloorDetails: React.FC<FloorDetailsProps> = ({
  valueType,
  onTotalChange,
  onResidentialTotalChange,
  onCommercialTotalChange,
  sharedData,
  onDataChange,
  apartmentProperty,
  filterWardNo = "",
  filterPropertyNo = "",
  hideFormSection = false,
  filteredData = null,
  showStatusBadges = false,
  sharedLanguage = "english",
}) => {
  const [menuRow, setMenuRow] = useState<number | null>(null);
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);
  const [isRenterDialogOpen, setIsRenterDialogOpen] =
    useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editData, setEditData] = useState<any>(null);
  const [editModal, setEditModal] = useState({});
  const inputRefs = useRef({});

  // Top form input state
  const [formData, setFormData] = useState({
    id: "",
    floor: "",
    constructionYear: "",
    assessmentYear: "",
    constructionType: "",
    natureTypeBuilding: "",
    subtype: "",
    renter: "No",
    renterDetails: {
      renterName: "",
      agreementDateFrom: "",
      agreementDateTo: "",
      monthlyRentAgreement: "",
      monthlyRentSurvey: "",
      incrementRent: "",
      shopName: "",
      agreementId: "",
      agreementType: "Yearly",
      reviewFrequency: "Yearly",
    },
    noOfRooms: "",
    carpetAreaSqFt: "",
    carpetAreaSqM: "",
    baseValue: "",
    floorFactor: "",
    floorFactorValue: "",
    ageFactor: "",
    ageValue: "",
    conTypeFactor: "",
    conTypeValue: "",
    useFactor: "",
    useValue: "",
    finalCapitalValue: "",
  });
  const [selectedRowId, setSelectedRowId] = useState<
    number | null
  >(null);
  const [expandedRows, setExpandedRows] = useState<Set<number>>(
    new Set(),
  );

  // Refs for form fields
  const floorRef = useRef<HTMLButtonElement>(null);
  const conYearRef = useRef<HTMLInputElement>(null);
  const asstYearRef = useRef<HTMLInputElement>(null);
  const conTypeRef = useRef<HTMLButtonElement>(null);
  const useTypeRef = useRef<HTMLButtonElement>(null);
  const subTypeRef = useRef<HTMLButtonElement>(null);
  const renterRef = useRef<HTMLButtonElement>(null);
  const noOfRoomsRef = useRef<HTMLInputElement>(null);
  const areaRef = useRef<HTMLInputElement>(null);
  const addButtonRef = useRef<HTMLButtonElement>(null);

  // Inline editing
  const [editingCell, setEditingCell] = useState<{
    row: number | null;
    col: string | null;
  }>({ row: null, col: null });
  const cellInputRef = useRef<HTMLInputElement>(null);

  // Year validation state - tracks validation errors for each row
  const [yearValidationErrors, setYearValidationErrors] =
    useState<{ [key: string]: string }>({});

  // Scroll disabled state for preventing scroll when row is selected
  const [scrollDisabled, setScrollDisabled] = useState(false);

  // Sorting state
  const [sortConfig, setSortConfig] = useState<{
    key: string | null;
    direction: "asc" | "desc" | null;
  }>({
    key: null,
    direction: null,
  });

  // Define editable fields in order for navigation (excluding ID)
  const editableFields =
    valueType === "rateable"
      ? [
          "floor",
          "constructionYear",
          "assessmentYear",
          "constructionType",
          "natureTypeBuilding",
          "subtype",
          "carpetAreaSqFt",
          "carpetAreaSqM",
          "builtUpAreaSqFt",
          "builtUpAreaSqM",
          "ocNumber",
          "ocDate",
          "rate",
          "depreciation",
          "maintenance",
        ]
      : [
          "floor",
          "constructionYear",
          "assessmentYear",
          "constructionType",
          "natureTypeBuilding",
          "subtype",
          "carpetAreaSqFt",
          "carpetAreaSqM",
          "builtUpAreaSqFt",
          "builtUpAreaSqM",
          "sdrrRate",
          "floorFactor",
          "ageFactor",
          "conTypeFactor",
          "useFactor",
        ];

  // Room submission modal
  const [openModal, setOpenModal] = useState(false);
  const handleOpen = () => setOpenModal(true);
  const handleClose = () => setOpenModal(false);

  // auto scroll - optimized to only run when visible
  const scrollRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(true); // Start paused by default
  const containerRef = useRef<HTMLDivElement>(null);

  // Tax popup state
  const [taxPopup, setTaxPopup] = useState<{
    show: boolean;
    rowId: string;
    position: { x: number; y: number };
  } | null>(null);
  const taxPopupRef = useRef<HTMLDivElement>(null);
  const scrollPositionRef = useRef({ top: 0, left: 0 });

  // Carpet area update highlight state
  const [highlightedCarpetRow, setHighlightedCarpetRow] =
    useState<number | null>(null);

  useEffect(() => {
    // Only run animation when element is visible in viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setPaused(!entry.isIntersecting);
        });
      },
      { threshold: 0.1 },
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  // useEffect(() => {
  //   if (paused) return; // Don't run if paused

  //   let rafId: number;
  //   let dir = 1;
  //   const speed = 0.6;
  //   const step = () => {
  //     const el = scrollRef.current;
  //     if (el && !paused) {
  //       const max = el.scrollWidth - el.clientWidth;
  //       el.scrollLeft += dir * speed;
  //       if (el.scrollLeft <= 0) dir = 1;
  //       if (el.scrollLeft >= max) dir = -1;
  //     }
  //     rafId = requestAnimationFrame(step);
  //   };
  //   rafId = requestAnimationFrame(step);
  //   return () => cancelAnimationFrame(rafId);
  // }, [paused]);

  // Click-outside detection for tax popup
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        taxPopupRef.current &&
        !taxPopupRef.current.contains(event.target as Node)
      ) {
        setTaxPopup(null);
      }
    };

    if (taxPopup?.show) {
      document.addEventListener(
        "mousedown",
        handleClickOutside,
      );
    }

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside,
      );
    };
  }, [taxPopup]);

  // ✅ Dataset with 3 records (includes wardNo and propertyNo for filtering)
  const initialData = [
    {
      id: 1,
      wardNo: "15",
      propertyNo: "2024/1234",
      floor: "Ground",
      constructionYear: 2012,
      assessmentYear: 2023,
      constructionType: "RCC",
      natureTypeBuilding: "Residential",
      subtype: "Bungalow",
      noOfRooms: "4",
      carpetAreaSqFt: "1200.00",
      carpetAreaSqM: "111.48",
      builtUpAreaSqFt: "1450.00",
      builtUpAreaSqM: "134.71",
      ocNumber: "OC/2012/001",
      ocDate: "15/03/2012",
      rate: "150/1800",
      sdrrRate: "20/240|100000",
      yearlyRentalValue: "16722/200664",
      depreciation: "150/1800",
      alv: "16572/198864",
      maintenance: "68/816",
      rv: "16504/198048",
      baseValue: "11,148,000.00",
      floorFactor: "1.10",
      floorFactorValue: "12,262,800.00",
      ageFactor: "0.90",
      ageValue: "11,036,520.00",
      conTypeFactor: "0.80",
      conTypeValue: "8,829,216.00",
      useFactor: "0.50",
      useValue: "4,414,608.00",
      finalCapitalValue: "4,414,608.00",
    },
    {
      id: 2,
      wardNo: "15",
      propertyNo: "2024/1234",
      floor: "1st",
      constructionYear: 2012,
      assessmentYear: 2023,
      constructionType: "RCC",
      natureTypeBuilding: "Residential",
      subtype: "Duplex",
      noOfRooms: "3",
      carpetAreaSqFt: "950.00",
      carpetAreaSqM: "88.26",
      builtUpAreaSqFt: "1140.00",
      builtUpAreaSqM: "105.91",
      ocNumber: "OC/2012/002",
      ocDate: "20/03/2012",
      rate: "200/2400",
      sdrrRate: "25/300|140000",
      yearlyRentalValue: "17652/211824",
      depreciation: "200/2400",
      alv: "17452/209424",
      maintenance: "90/1080",
      rv: "17362/208344",
      baseValue: "12,356,400.00",
      floorFactor: "1.50",
      floorFactorValue: "18,534,600.00",
      ageFactor: "0.90",
      ageValue: "16,681,140.00",
      conTypeFactor: "1.05",
      conTypeValue: "17,515,197.00",
      useFactor: "1.00",
      useValue: "17,515,197.00",
      finalCapitalValue: "17,515,197.00",
    },
    {
      id: 3,
      wardNo: "16",
      propertyNo: "2024/5678",
      floor: "2nd",
      constructionYear: 2013,
      assessmentYear: 2023,
      constructionType: "RCC",
      natureTypeBuilding: "Commercial",
      subtype: "Shop",
      noOfRooms: "2",
      carpetAreaSqFt: "650.00",
      carpetAreaSqM: "60.39",
      builtUpAreaSqFt: "780.00",
      builtUpAreaSqM: "72.46",
      ocNumber: "OC/2013/125",
      ocDate: "10/05/2013",
      rate: "250/3000",
      sdrrRate: "30/360|120000",
      yearlyRentalValue: "15098/181170",
      depreciation: "300/3600",
      alv: "14798/177570",
      maintenance: "135/1620",
      rv: "14663/175950",
      baseValue: "7,246,800.00",
      floorFactor: "1.20",
      floorFactorValue: "8,696,160.00",
      ageFactor: "0.85",
      ageValue: "7,391,736.00",
      conTypeFactor: "0.95",
      conTypeValue: "7,022,149.20",
      useFactor: "1.10",
      useValue: "7,724,364.12",
      finalCapitalValue: "7,724,364.12",
    },
  ];

  const [floorDetailsData, setFloorDetailsData] = useState(
    () => sharedData || initialData,
  );

  // Apply filtering based on wardNo and propertyNo OR use pre-filtered data
  const filteredFloorData = useMemo(() => {
    // If filteredData is provided (for reassessment), use it directly
    if (filteredData !== null) {
      return filteredData;
    }

    // Otherwise, apply ward/property filtering
    if (!filterWardNo && !filterPropertyNo) {
      return floorDetailsData;
    }

    return floorDetailsData.filter((row: any) => {
      const matchesWard =
        !filterWardNo || row.wardNo === filterWardNo;
      const matchesProperty =
        !filterPropertyNo ||
        row.propertyNo === filterPropertyNo;
      return matchesWard && matchesProperty;
    });
  }, [
    floorDetailsData,
    filterWardNo,
    filterPropertyNo,
    filteredData,
  ]);

  // Add apartment property to floor details when clicked
  useEffect(() => {
    if (apartmentProperty) {
      // Parse carpet area and builtup area from "sqFt / sqM" format
      const parseCarpetArea =
        apartmentProperty.carpetArea || "";
      const parseBuiltupArea =
        apartmentProperty.builtupArea || "";

      const [carpetSqFt, carpetSqM] = parseCarpetArea
        .split("/")
        .map((s: string) => s.trim());
      const [builtupSqFt, builtupSqM] = parseBuiltupArea
        .split("/")
        .map((s: string) => s.trim());

      // Convert apartment property to floor details format
      const newRow = {
        id: Date.now(),
        floor:
          apartmentProperty.floor ||
          apartmentProperty.flatNo ||
          "",
        constructionYear: parseInt(
          apartmentProperty.constructionYear ||
            apartmentProperty.surveyConstructionYear ||
            "2020",
        ),
        assessmentYear: parseInt(
          apartmentProperty.assessmentYear || "2024",
        ),
        constructionType:
          apartmentProperty.constructionType || "RCC",
        natureTypeBuilding:
          apartmentProperty.use ||
          apartmentProperty.natureTypeBuilding ||
          "Residential",
        subtype:
          apartmentProperty.subtype ||
          apartmentProperty.bhk ||
          "Apartment",
        carpetAreaSqFt: carpetSqFt || "0",
        carpetAreaSqM: carpetSqM || "0",
        builtUpAreaSqFt: builtupSqFt || "0",
        builtUpAreaSqM: builtupSqM || "0",
        rate: "200",
        sdrrRate: "25/300|120000",
        yearlyRentalValue: apartmentProperty.rv || "0",
        depreciation: "0",
        alv: apartmentProperty.rv || "0",
        maintenance: "0",
        rv: apartmentProperty.rv || "0",
        baseValue: "0",
        floorFactor: "1.00",
        floorFactorValue: "0",
        ageFactor: "1.00",
        ageValue: "0",
        conTypeFactor: "1.00",
        conTypeValue: "0",
        useFactor: "1.00",
        useValue: "0",
        finalCapitalValue: "0",
      };

      // Add new row to the beginning of the table
      setFloorDetailsData((prev) => [newRow, ...prev]);
    }
  }, [apartmentProperty]);

  // Validate year fields (Con Year and Asst Year)
  const validateYear = (
    value: string,
  ): { isValid: boolean; errorMessage: string } => {
    // Remove any whitespace
    const trimmedValue = value.trim();

    // Check if empty
    if (!trimmedValue) {
      return { isValid: true, errorMessage: "" }; // Allow empty values
    }

    // Check if contains only digits
    if (!/^\d+$/.test(trimmedValue)) {
      return {
        isValid: false,
        errorMessage: "Enter a valid 4-digit year.",
      };
    }

    // Check length
    if (trimmedValue.length !== 4) {
      return {
        isValid: false,
        errorMessage: "Enter a valid 4-digit year.",
      };
    }

    // Check for "0000"
    if (trimmedValue === "0000") {
      return {
        isValid: false,
        errorMessage: "Enter a valid 4-digit year.",
      };
    }

    return { isValid: true, errorMessage: "" };
  };

  // ===========================================================================================
  // CAPITAL VALUE CALCULATION - As per MCGM Rules (Municipal Corporation of Greater Mumbai)
  // Final Rules for Fixing Capital Value of Lands and Buildings
  // (No.AC/NTC/1310/2011-12 dated 20.03.2012)
  //
  // Formula: CV = BV × UC × NTB × AF × FF × BA
  // Where:
  //   BV  = Base Value (from Ready Reckoner / SDRR)
  //   UC  = User Category Factor (Schedule A, Rules 4-5)
  //   NTB = Nature & Type of Building Factor (Schedule B, Rule 6)
  //   AF  = Age Factor (Schedule C, Rule 7)
  //   FF  = Floor Factor (Schedule D, Rule 8)
  //   BA  = Built-up Area (in sq. mtr.)
  // ===========================================================================================

  // Calculate Use Factor (UC) based on Schedule A (MCGM Rules)
  const calculateUseFactor = (
    subtype: string,
    natureTypeBuilding: string,
  ): number => {
    const subtypeLower = (subtype || "").toLowerCase();
    const natureLower = (
      natureTypeBuilding || ""
    ).toLowerCase();

    // Residential Buildings (Schedule A, Rule 4)
    if (
      subtypeLower.includes("flat") ||
      subtypeLower.includes("apartment")
    )
      return 1.0;
    if (subtypeLower.includes("bungalow")) return 1.25;
    if (subtypeLower.includes("penthouse")) return 1.25;
    if (subtypeLower.includes("duplex")) return 1.25;
    if (subtypeLower.includes("row house")) return 1.25;
    if (subtypeLower.includes("society office")) return 0.1;
    if (
      subtypeLower.includes("car parking") ||
      subtypeLower.includes("parking")
    )
      return 0.25;

    // Commercial Buildings (Schedule A, Rule 5)
    if (
      subtypeLower.includes("office") ||
      subtypeLower.includes("shop") ||
      subtypeLower.includes("showroom")
    )
      return 1.0;
    if (
      subtypeLower.includes("bank") ||
      subtypeLower.includes("insurance") ||
      subtypeLower.includes("amc")
    )
      return 1.2;
    if (
      subtypeLower.includes("hotel") ||
      subtypeLower.includes("5-star") ||
      subtypeLower.includes("five star")
    )
      return 1.25;
    if (
      subtypeLower.includes("educational") ||
      subtypeLower.includes("school") ||
      subtypeLower.includes("college")
    )
      return 0.7;
    if (
      subtypeLower.includes("industrial estate") ||
      subtypeLower.includes("factory")
    )
      return 1.25;
    if (subtypeLower.includes("service industrial"))
      return 1.05;

    // Default based on nature type
    if (natureLower.includes("residential")) return 1.0;
    if (natureLower.includes("commercial")) return 1.0;

    return 1.0;
  };

  // Calculate NTB Factor (Nature and Type of Building) based on Schedule B (MCGM Rule 6)
  const calculateNTBFactor = (
    constructionType: string,
  ): number => {
    const typeLower = (constructionType || "").toLowerCase();

    // Schedule B weightages
    if (
      typeLower.includes("luxurious") ||
      typeLower.includes("luxury")
    )
      return 1.2; // Luxurious RCC Building
    if (typeLower.includes("rcc")) return 1.0; // RCC Building (Non-luxury)
    if (
      typeLower.includes("pucca") &&
      !typeLower.includes("rcc")
    )
      return 0.7; // Pucca Building (non-RCC)
    if (
      typeLower.includes("semi") ||
      typeLower.includes("kachha") ||
      typeLower.includes("semi-permanent")
    )
      return 0.5; // Semi-permanent / Kachha Building

    // Default for RCC
    return 1.0;
  };

  // Calculate Age Factor (AF) based on Schedule C (MCGM Rule 7)
  const calculateAgeFactor = (
    constructionYear: number,
    assessmentYear: number,
  ): number => {
    const age = assessmentYear - constructionYear;

    // Schedule C weightages
    if (age <= 5) return 1.0; // 0-5 years
    if (age <= 10) return 0.97; // >5 to 10 years
    if (age <= 15) return 0.94; // >10 to 15 years
    if (age <= 20) return 0.91; // >15 to 20 years
    if (age <= 25) return 0.88; // >20 to 25 years
    if (age <= 30) return 0.85; // >25 to 30 years
    if (age <= 35) return 0.82; // >30 to 35 years
    if (age <= 40) return 0.79; // >35 to 40 years
    if (age <= 45) return 0.76; // >40 to 45 years
    if (age <= 50) return 0.73; // >45 to 50 years

    return 0.7; // >50 years
  };

  // Calculate Floor Factor (FF) based on Schedule D (MCGM Rule 8)
  const calculateFloorFactor = (floor: string): number => {
    const floorLower = (floor || "").toLowerCase();

    // Handle basement floors
    if (floorLower.includes("basement")) {
      return floorLower.includes("parking") ||
        floorLower.includes("car parking")
        ? 0.7
        : 1.0;
    }

    // Extract floor number
    let floorNum = 0;
    if (
      floorLower.includes("ground") ||
      floorLower.includes("lower") ||
      floorLower.includes("upper ground")
    ) {
      floorNum = 0;
    } else {
      const match = floorLower.match(/(\d+)/);
      if (match) {
        floorNum = parseInt(match[1]);
      }
    }

    // Apply Schedule D weightages
    if (floorNum >= 0 && floorNum <= 4) return 1.0; // Ground to 4th Floor
    if (floorNum >= 5 && floorNum <= 10) return 1.05; // 5th to 10th Floor
    if (floorNum >= 11 && floorNum <= 20) return 1.1; // 11th to 20th Floor
    if (floorNum >= 21 && floorNum <= 30) return 1.15; // 21st to 30th Floor
    if (floorNum >= 31 && floorNum <= 50) return 1.2; // 31st to 50th Floor
    if (floorNum >= 51 && floorNum <= 75) return 1.25; // 51st to 75th Floor
    if (floorNum >= 76 && floorNum <= 100) return 1.3; // 76th to 100th Floor
    if (floorNum > 100) return 1.35; // Above 100th Floor

    return 1.0; // Default
  };
  const handleClearSelection = () => {
    setSelectedRowId(null);
    setScrollDisabled(false);
    setFormData({
      id: "",
      floor: "",
      constructionYear: "",
      assessmentYear: "",
      constructionType: "",
      natureTypeBuilding: "",
      subtype: "",
      renter: "No",
      renterDetails: {
        renterName: "",
        agreementDateFrom: "",
        agreementDateTo: "",
        monthlyRentAgreement: "",
        monthlyRentSurvey: "",
        incrementRent: "",
        usageType: "As per Agreement",
        shopName: "",
      },
      noOfRooms: "",
      carpetAreaSqFt: "",
      carpetAreaSqM: "",
      baseValue: "",
      floorFactor: "",
      floorFactorValue: "",
      ageFactor: "",
      ageValue: "",
      conTypeFactor: "",
      conTypeValue: "",
      useFactor: "",
      useValue: "",
      finalCapitalValue: "",
    });
    setTimeout(() => {
      floorRef.current?.focus();
    }, 100);
  };

  const handleCellSave = (
    rowIdx: number,
    field: string,
    value: string,
  ) => {
    // Validate year fields before saving
    if (
      field === "constructionYear" ||
      field === "assessmentYear"
    ) {
      const validation = validateYear(value);
      const errorKey = `${rowIdx}-${field}`;

      if (!validation.isValid) {
        setYearValidationErrors((prev) => ({
          ...prev,
          [errorKey]: validation.errorMessage,
        }));
        return; // Don't save if validation fails
      } else {
        // Clear error if validation passes
        setYearValidationErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors[errorKey];
          return newErrors;
        });
      }
    }
    setFloorDetailsData((prev) =>
      prev.map((row, idx) => {
        if (idx !== rowIdx) return row;

        const updated = { ...row, [field]: value };

        // Auto-calculation chain for rateable value
        if (valueType === "rateable") {
          // Helper function to parse M/Y format values (e.g., "150/1800" or just "150")
          const parseMYValue = (
            val: string | number,
          ): { monthly: number; yearly: number } => {
            if (typeof val === "number")
              return { monthly: val, yearly: val * 12 };
            const str = String(val).replace(/,/g, "");
            if (str.includes("/")) {
              const [monthly, yearly] = str
                .split("/")
                .map((v) => parseFloat(v.trim()) || 0);
              return { monthly, yearly };
            }
            const single = parseFloat(str) || 0;
            return { monthly: single, yearly: single * 12 };
          };

          // Helper function to format M/Y values
          const formatMY = (
            monthly: number,
            yearly: number,
          ) => {
            return `${Math.round(monthly)}/${Math.round(yearly)}`;
          };

          // Step 1: Calculate Rental Value = Carpet Area sq.m * Rate (both M and Y)
          if (field === "carpetAreaSqM" || field === "rate") {
            const area =
              parseFloat(
                field === "carpetAreaSqM"
                  ? value
                  : updated.carpetAreaSqM,
              ) || 0;
            const rateValue =
              field === "rate" ? value : updated.rate;
            const rate = parseMYValue(rateValue);

            const rentalMonthly = area * rate.monthly;
            const rentalYearly = area * rate.yearly;
            updated.yearlyRentalValue = formatMY(
              rentalMonthly,
              rentalYearly,
            );

            // Cascade: Calculate ALV = Rental Value - Depreciation
            const depreciation = parseMYValue(
              updated.depreciation,
            );
            const alvMonthly =
              rentalMonthly - depreciation.monthly;
            const alvYearly =
              rentalYearly - depreciation.yearly;
            updated.alv = formatMY(alvMonthly, alvYearly);

            // Cascade: Calculate RV = ALV - Maintenance
            const maintenance = parseMYValue(
              updated.maintenance,
            );
            const rvMonthly = alvMonthly - maintenance.monthly;
            const rvYearly = alvYearly - maintenance.yearly;
            updated.rv = formatMY(rvMonthly, rvYearly);
          }

          // Step 2: Calculate ALV = Rental Value - Depreciation
          if (
            field === "yearlyRentalValue" ||
            field === "depreciation"
          ) {
            const rentalValue = parseMYValue(
              field === "yearlyRentalValue"
                ? value
                : updated.yearlyRentalValue,
            );
            const depreciation = parseMYValue(
              field === "depreciation"
                ? value
                : updated.depreciation,
            );

            const alvMonthly =
              rentalValue.monthly - depreciation.monthly;
            const alvYearly =
              rentalValue.yearly - depreciation.yearly;
            updated.alv = formatMY(alvMonthly, alvYearly);

            // Cascade: Calculate RV = ALV - Maintenance
            const maintenance = parseMYValue(
              updated.maintenance,
            );
            const rvMonthly = alvMonthly - maintenance.monthly;
            const rvYearly = alvYearly - maintenance.yearly;
            updated.rv = formatMY(rvMonthly, rvYearly);
          }

          // Step 3: Calculate RV = ALV - Maintenance
          if (field === "alv" || field === "maintenance") {
            const alv = parseMYValue(
              field === "alv" ? value : updated.alv,
            );
            const maintenance = parseMYValue(
              field === "maintenance"
                ? value
                : updated.maintenance,
            );

            const rvMonthly = alv.monthly - maintenance.monthly;
            const rvYearly = alv.yearly - maintenance.yearly;
            updated.rv = formatMY(rvMonthly, rvYearly);
          }
        }

        // Auto-calculation chain for capital value
        if (valueType === "capital") {
          // Helper function to parse formatted numbers
          const parseValue = (val: string | number) => {
            if (typeof val === "number") return val;
            return (
              parseFloat(String(val).replace(/,/g, "")) || 0
            );
          };

          // Helper function to format numbers
          const formatValue = (val: number) => {
            return val.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            });
          };

          // Auto-calculate factors when relevant fields change
          if (
            field === "floor" ||
            field === "constructionType" ||
            field === "natureTypeBuilding" ||
            field === "subtype" ||
            field === "constructionYear" ||
            field === "assessmentYear"
          ) {
            // Calculate Floor Factor
            if (field === "floor") {
              updated.floorFactor =
                calculateFloorFactor(value).toFixed(2);
            } else if (
              !updated.floorFactor ||
              updated.floorFactor === "0.00"
            ) {
              updated.floorFactor = calculateFloorFactor(
                updated.floor,
              ).toFixed(2);
            }

            // Calculate NTB Factor (conTypeFactor)
            if (field === "constructionType") {
              updated.conTypeFactor =
                calculateNTBFactor(value).toFixed(2);
            } else if (
              !updated.conTypeFactor ||
              updated.conTypeFactor === "0.00"
            ) {
              updated.conTypeFactor = calculateNTBFactor(
                updated.constructionType,
              ).toFixed(2);
            }

            // Calculate Age Factor
            if (
              field === "constructionYear" ||
              field === "assessmentYear"
            ) {
              const conYear =
                field === "constructionYear"
                  ? parseInt(value)
                  : parseInt(updated.constructionYear);
              const assYear =
                field === "assessmentYear"
                  ? parseInt(value)
                  : parseInt(updated.assessmentYear);
              if (!isNaN(conYear) && !isNaN(assYear)) {
                updated.ageFactor = calculateAgeFactor(
                  conYear,
                  assYear,
                ).toFixed(2);
              }
            } else if (
              !updated.ageFactor ||
              updated.ageFactor === "0.00"
            ) {
              const conYear = parseInt(
                updated.constructionYear,
              );
              const assYear = parseInt(updated.assessmentYear);
              if (!isNaN(conYear) && !isNaN(assYear)) {
                updated.ageFactor = calculateAgeFactor(
                  conYear,
                  assYear,
                ).toFixed(2);
              }
            }

            // Calculate Use Factor
            if (
              field === "subtype" ||
              field === "natureTypeBuilding"
            ) {
              const subtype =
                field === "subtype" ? value : updated.subtype;
              const nature =
                field === "natureTypeBuilding"
                  ? value
                  : updated.natureTypeBuilding;
              updated.useFactor = calculateUseFactor(
                subtype,
                nature,
              ).toFixed(2);
            } else if (
              !updated.useFactor ||
              updated.useFactor === "0.00"
            ) {
              updated.useFactor = calculateUseFactor(
                updated.subtype,
                updated.natureTypeBuilding,
              ).toFixed(2);
            }
          }

          // Step 1: Calculate Base Value = Carpet Area sq.m × SDRR
          if (
            field === "carpetAreaSqM" ||
            field === "sdrrRate"
          ) {
            const area =
              parseFloat(
                field === "carpetAreaSqM"
                  ? value
                  : updated.carpetAreaSqM,
              ) || 0;
            // Extract SDRR value from sdrrRate (format: "20/240|100000", we need the second part)
            const sdrrRateStr =
              field === "sdrrRate" ? value : updated.sdrrRate;
            const sdrrValue = sdrrRateStr?.includes("|")
              ? parseFloat(sdrrRateStr.split("|")[1]) || 0
              : 0;
            const baseValue = area * sdrrValue;
            updated.baseValue = formatValue(baseValue);

            // Cascade: Calculate Floor Factor Value = Base Value × Floor Factor
            const floorFactor = parseValue(updated.floorFactor);
            const floorFactorValue = baseValue * floorFactor;
            updated.floorFactorValue =
              formatValue(floorFactorValue);

            // Cascade: Calculate Age Value = Floor Factor Value × Age Factor
            const ageFactor = parseValue(updated.ageFactor);
            const ageValue = floorFactorValue * ageFactor;
            updated.ageValue = formatValue(ageValue);

            // Cascade: Calculate Con Type Value = Age Value × Con Type Factor
            const conTypeFactor = parseValue(
              updated.conTypeFactor,
            );
            const conTypeValue = ageValue * conTypeFactor;
            updated.conTypeValue = formatValue(conTypeValue);

            // Cascade: Calculate Use Value = Con Type Value × Use Factor
            const useFactor = parseValue(updated.useFactor);
            const useValue = conTypeValue * useFactor;
            updated.useValue = formatValue(useValue);

            // Final Capital Value = Use Value
            updated.finalCapitalValue = formatValue(useValue);
          }

          // Step 2: Calculate Floor Factor Value = Base Value × Floor Factor
          if (
            field === "baseValue" ||
            field === "floorFactor"
          ) {
            const baseValue = parseValue(
              field === "baseValue" ? value : updated.baseValue,
            );
            const floorFactor = parseValue(
              field === "floorFactor"
                ? value
                : updated.floorFactor,
            );
            const floorFactorValue = baseValue * floorFactor;
            updated.floorFactorValue =
              formatValue(floorFactorValue);

            // Cascade: Calculate Age Value = Floor Factor Value × Age Factor
            const ageFactor = parseValue(updated.ageFactor);
            const ageValue = floorFactorValue * ageFactor;
            updated.ageValue = formatValue(ageValue);

            // Cascade: Calculate Con Type Value = Age Value × Con Type Factor
            const conTypeFactor = parseValue(
              updated.conTypeFactor,
            );
            const conTypeValue = ageValue * conTypeFactor;
            updated.conTypeValue = formatValue(conTypeValue);

            // Cascade: Calculate Use Value = Con Type Value × Use Factor
            const useFactor = parseValue(updated.useFactor);
            const useValue = conTypeValue * useFactor;
            updated.useValue = formatValue(useValue);

            // Final Capital Value = Use Value
            updated.finalCapitalValue = formatValue(useValue);
          }

          // Step 3: Calculate Age Value = Floor Factor Value × Age Factor
          if (
            field === "floorFactorValue" ||
            field === "ageFactor"
          ) {
            const floorFactorValue = parseValue(
              field === "floorFactorValue"
                ? value
                : updated.floorFactorValue,
            );
            const ageFactor = parseValue(
              field === "ageFactor" ? value : updated.ageFactor,
            );
            const ageValue = floorFactorValue * ageFactor;
            updated.ageValue = formatValue(ageValue);

            // Cascade: Calculate Con Type Value = Age Value × Con Type Factor
            const conTypeFactor = parseValue(
              updated.conTypeFactor,
            );
            const conTypeValue = ageValue * conTypeFactor;
            updated.conTypeValue = formatValue(conTypeValue);

            // Cascade: Calculate Use Value = Con Type Value × Use Factor
            const useFactor = parseValue(updated.useFactor);
            const useValue = conTypeValue * useFactor;
            updated.useValue = formatValue(useValue);

            // Final Capital Value = Use Value
            updated.finalCapitalValue = formatValue(useValue);
          }

          // Step 4: Calculate Con Type Value = Age Value × Con Type Factor
          if (
            field === "ageValue" ||
            field === "conTypeFactor"
          ) {
            const ageValue = parseValue(
              field === "ageValue" ? value : updated.ageValue,
            );
            const conTypeFactor = parseValue(
              field === "conTypeFactor"
                ? value
                : updated.conTypeFactor,
            );
            const conTypeValue = ageValue * conTypeFactor;
            updated.conTypeValue = formatValue(conTypeValue);

            // Cascade: Calculate Use Value = Con Type Value × Use Factor
            const useFactor = parseValue(updated.useFactor);
            const useValue = conTypeValue * useFactor;
            updated.useValue = formatValue(useValue);

            // Final Capital Value = Use Value
            updated.finalCapitalValue = formatValue(useValue);
          }

          // Step 5: Calculate Use Value = Con Type Value × Use Factor
          if (
            field === "conTypeValue" ||
            field === "useFactor"
          ) {
            const conTypeValue = parseValue(
              field === "conTypeValue"
                ? value
                : updated.conTypeValue,
            );
            const useFactor = parseValue(
              field === "useFactor" ? value : updated.useFactor,
            );
            const useValue = conTypeValue * useFactor;
            updated.useValue = formatValue(useValue);

            // Final Capital Value = Use Value
            updated.finalCapitalValue = formatValue(useValue);
          }

          // Step 6: Final Capital Value = Use Value (read-only, already set above)
        }

        return updated;
      }),
    );
    setEditingCell({ row: null, col: null });
  };

  const moveToNextCell = (
    rowIdx: number,
    currentField: string,
  ) => {
    const currentIndex = editableFields.indexOf(currentField);
    if (currentIndex < editableFields.length - 1) {
      const nextField = editableFields[currentIndex + 1];
      setEditingCell({ row: rowIdx, col: nextField });
    } else {
      // Last column, exit edit mode
      setEditingCell({ row: null, col: null });
    }
  };

  const handleCellKeyDown = (
    e: React.KeyboardEvent,
    rowIdx: number,
    field: string,
    value: string,
  ) => {
    if (e.key === "Enter") {
      e.preventDefault();
      // Save current value with calculations
      handleCellSave(rowIdx, field, value);
      // Move to next cell
      moveToNextCell(rowIdx, field);
    } else if (e.key === "Escape") {
      e.preventDefault();
      // Cancel editing without saving
      setEditingCell({ row: null, col: null });
    }
  };
  const handleRowClick = (row: any) => {
    setFormData({
      id: row.id.toString(),
      floor: row.floor || "",
      constructionYear: row.constructionYear || "",
      assessmentYear: row.assessmentYear || "",
      constructionType: row.constructionType || "",
      natureTypeBuilding: row.natureTypeBuilding || "",
      subtype: row.subtype || "",
      renter: row.renter || "No",
      renterDetails: {
        renterName: row.renterDetails?.renterName || "",
        agreementDateFrom: row.renterDetails?.agreementDateFrom || "",
        agreementDateTo: row.renterDetails?.agreementDateTo || "",
        monthlyRentAgreement: row.renterDetails?.monthlyRentAgreement || "",
        monthlyRentSurvey: row.renterDetails?.monthlyRentSurvey || "",
        incrementRent: row.renterDetails?.incrementRent || "",
        shopName: row.renterDetails?.shopName || "",
        agreementId: row.renterDetails?.agreementId || "",
        agreementType: row.renterDetails?.agreementType || "Yearly",
        reviewFrequency: row.renterDetails?.reviewFrequency || "Yearly",
      },
      noOfRooms: row.noOfRooms || "",
      carpetAreaSqFt: row.carpetAreaSqFt || "",
      carpetAreaSqM: row.carpetAreaSqM || "",
      baseValue: row.baseValue || "",
      floorFactor: row.floorFactor || "",
      floorFactorValue: row.floorFactorValue || "",
      ageFactor: row.ageFactor || "",
      ageValue: row.ageValue || "",
      conTypeFactor: row.conTypeFactor || "",
      conTypeValue: row.conTypeValue || "",
      useFactor: row.useFactor || "",
      useValue: row.useValue || "",
      finalCapitalValue: row.finalCapitalValue || "",
    });
    setSelectedRowId(row.id);
    setScrollDisabled(true);
  };

  // Helper function to start editing a cell while preserving scroll position
  const startEditingCell = (row: number, col: string) => {
    if (scrollRef.current) {
      scrollPositionRef.current.top =
        scrollRef.current.scrollTop;
      scrollPositionRef.current.left =
        scrollRef.current.scrollLeft;
    }

    // Clear validation error when starting to edit
    if (
      col === "constructionYear" ||
      col === "assessmentYear"
    ) {
      const errorKey = `${row}-${col}`;
      setYearValidationErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[errorKey];
        return newErrors;
      });
    }

    setEditingCell({ row, col });
  };

  // Focus the input when editing cell changes
  useEffect(() => {
    if (cellInputRef.current) {
      cellInputRef.current.focus();
      cellInputRef.current.select();
      // Restore scroll position after focusing
      if (scrollRef.current) {
        scrollRef.current.scrollTop =
          scrollPositionRef.current.top;
        scrollRef.current.scrollLeft =
          scrollPositionRef.current.left;
      }
    }
  }, [editingCell]);

  // Sync with shared data when it changes externally
  useEffect(() => {
    if (sharedData && sharedData.length > 0) {
      setFloorDetailsData(sharedData);
    }
  }, [sharedData]);

  // Notify parent of data changes (only for the source FloorDetails, not the synced one)
  useEffect(() => {
    if (onDataChange && !sharedData) {
      // Only notify if we're not using shared data (to avoid circular updates)
      onDataChange(floorDetailsData);
    }
  }, [floorDetailsData, onDataChange, sharedData]);

  // Auto-focus first field on component mount
  useEffect(() => {
    if (
      !hideFormSection &&
      !(
        sharedData !== null &&
        sharedData !== undefined &&
        valueType === "capital"
      )
    ) {
      setTimeout(() => {
        floorRef.current?.focus();
      }, 300);
    }
  }, []);

  // Calculate and send total to parent (uses filtered data)
  useEffect(() => {
    const columnName =
      valueType === "rateable" ? "rv" : "finalCapitalValue";
    const total = filteredFloorData.reduce((sum, row) => {
      const value = String(row[columnName] || "0").replace(
        /,/g,
        "",
      );
      return sum + parseFloat(value || "0");
    }, 0);

    // Calculate residential and commercial totals separately
    const residentialTotal = filteredFloorData.reduce(
      (sum, row) => {
        if (row.natureTypeBuilding === "Residential") {
          const value = String(row[columnName] || "0").replace(
            /,/g,
            "",
          );
          return sum + parseFloat(value || "0");
        }
        return sum;
      },
      0,
    );

    const commercialTotal = filteredFloorData.reduce(
      (sum, row) => {
        if (row.natureTypeBuilding === "Commercial") {
          const value = String(row[columnName] || "0").replace(
            /,/g,
            "",
          );
          return sum + parseFloat(value || "0");
        }
        return sum;
      },
      0,
    );

    if (onTotalChange) {
      onTotalChange(total);
    }
    if (onResidentialTotalChange) {
      onResidentialTotalChange(residentialTotal);
    }
    if (onCommercialTotalChange) {
      onCommercialTotalChange(commercialTotal);
    }
  }, [
    filteredFloorData,
    valueType,
    onTotalChange,
    onResidentialTotalChange,
    onCommercialTotalChange,
  ]);

  const handleMenuClick = (option: string, rowIdx: number) => {
    if (option === "Edit" || option === "Copy") {
      setEditData(floorDetailsData[rowIdx]);
      setIsModalOpen(true);
    } else if (option === "New") {
      setEditData({
        id: null,
        floor: "",
        constructionYear: "",
        assessmentYear: "",
        constructionType: "",
        natureTypeBuilding: "",
        subtype: "",
        carpetAreaSqFt: "",
        carpetAreaSqM: "",
        builtUpAreaSqFt: "",
        builtUpAreaSqM: "",
        sdrrRate: "",
      });
      setIsModalOpen(true);
    } else if (option === "Delete") {
      setFloorDetailsData((prev) =>
        prev.filter((_, idx) => idx !== rowIdx),
      );
    }
  };

  const handleSave = () => {
    if (editData?.id) {
      setFloorDetailsData((prev) =>
        prev.map((row) =>
          row.id === editData.id ? editData : row,
        ),
      );
    } else {
      setFloorDetailsData((prev) => [
        ...prev,
        { ...editData, id: prev.length + 1 },
      ]);
    }
    setIsModalOpen(false);
  };

  // Handle form input changes
  const handleFormChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Open renter dialog when "Yes" is selected
    if (field === "renter" && value === "Yes") {
      setIsRenterDialogOpen(true);
    }

    // Auto-calculate area conversion
    if (field === "carpetAreaSqFt") {
      const sqM = (parseFloat(value) * 0.092903).toFixed(2);
      setFormData((prev) => ({
        ...prev,
        carpetAreaSqM: isNaN(parseFloat(sqM)) ? "" : sqM,
      }));
    } else if (field === "carpetAreaSqM") {
      const sqFt = (parseFloat(value) / 0.092903).toFixed(2);
      setFormData((prev) => ({
        ...prev,
        carpetAreaSqFt: isNaN(parseFloat(sqFt)) ? "" : sqFt,
      }));
    }
  };

  // Handle Add to list button
  const handleAddToList = () => {
    if (!formData.floor) {
      alert("Please enter at least a floor name");
      return;
    }

    if (selectedRowId !== null) {
      // Update existing row
      setFloorDetailsData((prev) =>
        prev.map((row) =>
          row.id === selectedRowId
            ? {
                ...row,
                floor: formData.floor,
                constructionYear: formData.constructionYear
                  ? parseInt(formData.constructionYear)
                  : row.constructionYear,
                assessmentYear: formData.assessmentYear
                  ? parseInt(formData.assessmentYear)
                  : row.assessmentYear,
                constructionType:
                  formData.constructionType ||
                  row.constructionType,
                natureTypeBuilding:
                  formData.natureTypeBuilding ||
                  row.natureTypeBuilding,
                subtype: formData.subtype || row.subtype,
                renter: formData.renter,
                renterDetails: formData.renterDetails,
                renterName:
                  formData.renterName || row.renterName || "",
                annualRent:
                  formData.annualRent || row.annualRent || "",
                noOfRooms: formData.noOfRooms || row.noOfRooms,
                carpetAreaSqFt:
                  formData.carpetAreaSqFt || row.carpetAreaSqFt,
                carpetAreaSqM:
                  formData.carpetAreaSqM || row.carpetAreaSqM,
                baseValue: formData.baseValue || row.baseValue,
                floorFactor:
                  formData.floorFactor || row.floorFactor,
                floorFactorValue:
                  formData.floorFactorValue ||
                  row.floorFactorValue,
                ageFactor: formData.ageFactor || row.ageFactor,
                ageValue: formData.ageValue || row.ageValue,
                conTypeFactor:
                  formData.conTypeFactor || row.conTypeFactor,
                conTypeValue:
                  formData.conTypeValue || row.conTypeValue,
                useFactor: formData.useFactor || row.useFactor,
                useValue: formData.useValue || row.useValue,
                finalCapitalValue:
                  formData.finalCapitalValue ||
                  row.finalCapitalValue,
              }
            : row,
        ),
      );

      // Show success popup for update
      Swal.fire({
        icon: "success",
        title: "Record Updated Successfully",
        text: "The floor record has been updated.",
        confirmButtonColor:
          valueType === "capital" ? "#9333ea" : "#2563eb",
        confirmButtonText: "OK",
        timer: 2000,
        timerProgressBar: true,
      });
    } else {
      // Add new row
      const newId =
        floorDetailsData.length > 0
          ? Math.max(...floorDetailsData.map((d) => d.id)) + 1
          : 1;
      setFloorDetailsData((prev) => [
        ...prev,
        {
          id: newId,
          floor: formData.floor,
          constructionYear: formData.constructionYear
            ? parseInt(formData.constructionYear)
            : 2023,
          assessmentYear: formData.assessmentYear
            ? parseInt(formData.assessmentYear)
            : 2023,
          constructionType: formData.constructionType || "RCC",
          natureTypeBuilding:
            formData.natureTypeBuilding || "Residential",
          subtype: formData.subtype || "",
          renter: formData.renter,
          renterDetails: formData.renterDetails,
          renterName: formData.renterName || "",
          annualRent: formData.annualRent || "",
          noOfRooms: formData.noOfRooms || "1",
          carpetAreaSqFt: formData.carpetAreaSqFt || "0.00",
          carpetAreaSqM: formData.carpetAreaSqM || "0.00",
          builtUpAreaSqFt: "0.00",
          builtUpAreaSqM: "0.00",
          rate: "0",
          sdrrRate: "0.0",
          yearlyRentalValue: "0.00",
          depreciation: "0.00",
          alv: "0.00",
          maintenance: "0.00",
          rv: "0.00",
          baseValue: formData.baseValue || "0",
          floorFactor: formData.floorFactor || "0.00",
          floorFactorValue: formData.floorFactorValue || "0",
          ageFactor: formData.ageFactor || "0.00",
          ageValue: formData.ageValue || "0",
          conTypeFactor: formData.conTypeFactor || "0.00",
          conTypeValue: formData.conTypeValue || "0",
          useFactor: formData.useFactor || "0.00",
          useValue: formData.useValue || "0",
          finalCapitalValue: formData.finalCapitalValue || "0",
        },
      ]);
    }

    // Reset form
    setFormData({
      id: "",
      floor: "",
      constructionYear: "",
      assessmentYear: "",
      constructionType: "",
      natureTypeBuilding: "",
      subtype: "",
      renter: "No",
      renterDetails: {
        renterName: "",
        agreementDateFrom: "",
        agreementDateTo: "",
        monthlyRentAgreement: "",
        monthlyRentSurvey: "",
        incrementRent: "",
        shopName: "",
      },
      noOfRooms: "",
      carpetAreaSqFt: "",
      carpetAreaSqM: "",
      baseValue: "",
      floorFactor: "",
      floorFactorValue: "",
      ageFactor: "",
      ageValue: "",
      conTypeFactor: "",
      conTypeValue: "",
      useFactor: "",
      useValue: "",
      finalCapitalValue: "",
    });
    setSelectedRowId(null);
  };

  // Handle tax popup click
  const handleTaxPopupClick = (
    event: React.MouseEvent,
    rowId: string,
  ) => {
    event.stopPropagation(); // Prevent row click
    const rect = (
      event.target as HTMLElement
    ).getBoundingClientRect();
    setTaxPopup({
      show: true,
      rowId,
      position: {
        x: rect.right + 8,
        y: rect.top,
      },
    });
  };

  // Toggle row expansion for tax details
  const toggleRowExpansion = (
    rowId: number,
    e: React.MouseEvent,
  ) => {
    e.stopPropagation();
    setExpandedRows((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(rowId)) {
        newSet.delete(rowId);
      } else {
        newSet.add(rowId);
      }
      return newSet;
    });
  };

  // Handle delete selected row
  const handleDeleteSelected = () => {
    if (selectedRowId !== null) {
      setFloorDetailsData((prev) =>
        prev.filter((row) => row.id !== selectedRowId),
      );
      setSelectedRowId(null);
      // Reset form
      setFormData({
        id: "",
        floor: "",
        constructionYear: "",
        assessmentYear: "",
        constructionType: "",
        natureTypeBuilding: "",
        subtype: "",
        renter: "No",
        renterDetails: {
          renterName: "",
          agreementDateFrom: "",
          agreementDateTo: "",
          monthlyRentAgreement: "",
          monthlyRentSurvey: "",
          incrementRent: "",
          shopName: "",
        },
        noOfRooms: "",
        carpetAreaSqFt: "",
        carpetAreaSqM: "",
        baseValue: "",
        floorFactor: "",
        floorFactorValue: "",
        ageFactor: "",
        ageValue: "",
        conTypeFactor: "",
        conTypeValue: "",
        useFactor: "",
        useValue: "",
        finalCapitalValue: "",
      });
    }
  };

  // Handle delete selected row
  const handleDeleteRow = async () => {
    if (selectedRowId === null) {
      alert("Please select a row to delete");
      return;
    }

    // Show confirmation popup
    const result = await Swal.fire({
      icon: "warning",
      title: "Are you sure?",
      text: "Do you want to delete this floor record?",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
      reverseButtons: true,
    });

    if (!result.isConfirmed) return;

    const updatedData = floorDetailsData.filter(
      (row) => row.id !== selectedRowId,
    );
    setFloorDetailsData(updatedData);

    // Clear selection and reset form
    handleClearSelection();

    // Notify parent component if callback exists
    if (onDataChange) {
      onDataChange(updatedData);
    }

    // Show success popup after deletion
    Swal.fire({
      icon: "success",
      title: "Deleted!",
      text: "The floor record has been deleted successfully.",
      confirmButtonColor:
        valueType === "capital" ? "#9333ea" : "#2563eb",
      confirmButtonText: "OK",
      timer: 2000,
      timerProgressBar: true,
    });
  };

  // Handle keyboard navigation in form
  const handleFormKeyDown = (
    e: React.KeyboardEvent,
    currentField: string,
  ) => {
    if (e.key === "Enter") {
      e.preventDefault();

      // Define field sequence
      const fieldSequence = [
        { name: "floor", ref: floorRef },
        { name: "constructionYear", ref: conYearRef },
        { name: "assessmentYear", ref: asstYearRef },
        { name: "constructionType", ref: conTypeRef },
        { name: "use", ref: useTypeRef },
        { name: "subtype", ref: subTypeRef },
        { name: "renter", ref: renterRef },
        { name: "noOfRooms", ref: noOfRoomsRef },
        { name: "area", ref: areaRef },
      ];

      const currentIndex = fieldSequence.findIndex(
        (f) => f.name === currentField,
      );

      if (
        currentIndex !== -1 &&
        currentIndex < fieldSequence.length - 1
      ) {
        // Move to next field
        const nextField = fieldSequence[currentIndex + 1];
        setTimeout(() => {
          nextField.ref.current?.focus();
          nextField.ref.current?.click?.(); // For select fields
        }, 50);
      } else if (currentIndex === fieldSequence.length - 1) {
        // Last field, focus Add/Update button
        setTimeout(() => {
          addButtonRef.current?.focus();
        }, 50);
      }
    }
  };

  // Sorting function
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

  // Get sorted data (now uses filtered data)
  const getSortedData = () => {
    if (!sortConfig.key) return filteredFloorData;

    const sorted = [...filteredFloorData].sort((a, b) => {
      const aVal = a[sortConfig.key as keyof typeof a];
      const bVal = b[sortConfig.key as keyof typeof b];

      // Handle numeric values
      if (
        typeof aVal === "number" &&
        typeof bVal === "number"
      ) {
        return sortConfig.direction === "asc"
          ? aVal - bVal
          : bVal - aVal;
      }

      // Handle string values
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

  return (
    <div ref={containerRef} className="space-y-1">
      {/* Top Input Row */}
      {/* Hide form in Dual Method Capital tab (when sharedData is provided) or when hideFormSection is true */}
      {!(
        sharedData !== null &&
        sharedData !== undefined &&
        valueType === "capital"
      ) &&
        !hideFormSection && (
          <div
            className={`relative bg-gradient-to-br backdrop-blur-sm shadow-lg rounded-xl border-2 p-1 transition-all duration-300 hover:shadow-xl ${
              valueType === "capital"
                ? "from-purple-50/80 via-pink-50/80 to-purple-50/80 border-purple-300/50 hover:border-purple-400"
                : "from-blue-50/80 via-indigo-50/80 to-cyan-50/80 border-blue-300/50 hover:border-blue-400"
            }`}
          >
            {/* Decorative gradient overlay */}
            <div
              className={`absolute inset-0 rounded-xl opacity-5 pointer-events-none ${
                valueType === "capital"
                  ? "bg-gradient-to-br from-purple-500 to-pink-500"
                  : "bg-gradient-to-br from-blue-500 to-cyan-500"
              }`}
            ></div>

            <div className="relative flex flex-wrap items-center gap-1">
              {/* Floor Field */}
              <div className="flex items-center gap-1 group">
                <div
                  className={`text-[10px] font-semibold text-white px-1.5 py-0.5 rounded-md shadow-sm text-center whitespace-nowrap h-7 flex items-center justify-center min-w-[2.5rem] transition-all duration-200 ${
                    valueType === "capital"
                      ? "bg-gradient-to-br from-purple-500 to-purple-600"
                      : "bg-gradient-to-br from-blue-500 to-blue-500"
                  }`}
                >
                  Floor
                </div>
                <Select
                  value={formData.floor}
                  onValueChange={(value) =>
                    handleFormChange("floor", value)
                  }
                >
                  <SelectTrigger
                    ref={floorRef}
                    onKeyDown={(e) =>
                      handleFormKeyDown(e, "floor")
                    }
                    className={`h-7 w-20 px-1.5 border rounded-md text-[11px] bg-white/90 backdrop-blur-sm transition-all duration-200 hover:bg-white hover:shadow-sm ${
                      valueType === "capital"
                        ? "border-purple-300 hover:border-purple-500 focus:border-purple-600 focus:ring-1 focus:ring-purple-200"
                        : "border-blue-300 hover:border-blue-500 focus:border-blue-600 focus:ring-1 focus:ring-blue-200"
                    }`}
                  >
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {FLOOR_OPTIONS.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {/* Construction Year Field */}
              <div className="flex items-center gap-1 group">
                <div
                  className={`text-[10px] font-semibold text-white px-1.5 py-0.5 rounded-md shadow-sm text-center whitespace-nowrap h-7 flex items-center justify-center min-w-[3rem] transition-all duration-200 ${
                    valueType === "capital"
                      ? "bg-gradient-to-br from-purple-500 to-purple-600"
                      : "bg-gradient-to-br from-blue-500 to-blue-600"
                  }`}
                >
                  Con Yr
                </div>
                <div className="relative">
                  <input
                    ref={conYearRef}
                    type="text"
                    value={formData.constructionYear}
                    onChange={(e) =>
                      handleFormChange(
                        "constructionYear",
                        e.target.value,
                      )
                    }
                    onKeyDown={(e) =>
                      handleFormKeyDown(e, "constructionYear")
                    }
                    className={`h-7 w-16 px-1.5 border rounded-md text-[11px] bg-white/90 backdrop-blur-sm transition-all duration-200 hover:bg-white hover:shadow-sm outline-none ${
                      valueType === "capital"
                        ? "border-purple-300 hover:border-purple-500 focus:border-purple-600 focus:ring-1 focus:ring-purple-200"
                        : "border-blue-300 hover:border-blue-500 focus:border-blue-600 focus:ring-1 focus:ring-blue-200"
                    }`}
                    placeholder="YYYY"
                  />
                </div>
              </div>

              {/* Assessment Year Field */}
              <div className="flex items-center gap-1 group">
                <div
                  className={`text-[10px] font-semibold text-white px-1.5 py-0.5 rounded-md shadow-sm text-center whitespace-nowrap h-7 flex items-center justify-center min-w-[3rem] transition-all duration-200 ${
                    valueType === "capital"
                      ? "bg-gradient-to-br from-purple-500 to-purple-600"
                      : "bg-gradient-to-br from-blue-500 to-blue-600"
                  }`}
                >
                  Asst Yr
                </div>
                <div className="relative">
                  <input
                    ref={asstYearRef}
                    type="text"
                    value={formData.assessmentYear}
                    onChange={(e) =>
                      handleFormChange(
                        "assessmentYear",
                        e.target.value,
                      )
                    }
                    onKeyDown={(e) =>
                      handleFormKeyDown(e, "assessmentYear")
                    }
                    className={`h-7 w-16 px-1.5 border rounded-md text-[11px] bg-white/90 backdrop-blur-sm transition-all duration-200 hover:bg-white hover:shadow-sm outline-none ${
                      valueType === "capital"
                        ? "border-purple-300 hover:border-purple-500 focus:border-purple-600 focus:ring-1 focus:ring-purple-200"
                        : "border-blue-300 hover:border-blue-500 focus:border-blue-600 focus:ring-1 focus:ring-blue-200"
                    }`}
                    placeholder="YYYY"
                  />
                </div>
              </div>
              {/* Construction Type Field */}
              <div className="flex items-center gap-1 group">
                <div
                  className={`text-[10px] font-semibold text-white px-1.5 py-0.5 rounded-md shadow-sm text-center whitespace-nowrap h-7 flex items-center justify-center min-w-[3rem] transition-all duration-200 ${
                    valueType === "capital"
                      ? "bg-gradient-to-br from-purple-500 to-purple-600"
                      : "bg-gradient-to-br from-blue-500 to-blue-600"
                  }`}
                >
                  Con Typ
                </div>
                <Select
                  value={formData.constructionType}
                  onValueChange={(value) =>
                    handleFormChange("constructionType", value)
                  }
                >
                  <SelectTrigger
                    ref={conTypeRef}
                    onKeyDown={(e) =>
                      handleFormKeyDown(e, "constructionType")
                    }
                    className={`h-7 w-20 px-1.5 border rounded-md text-[11px] bg-white/90 backdrop-blur-sm transition-all duration-200 hover:bg-white hover:shadow-sm ${
                      valueType === "capital"
                        ? "border-purple-300 hover:border-purple-500 focus:border-purple-600 focus:ring-1 focus:ring-purple-200"
                        : "border-blue-300 hover:border-blue-500 focus:border-blue-600 focus:ring-1 focus:ring-blue-200"
                    }`}
                  >
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {CONSTRUCTION_TYPE_OPTIONS.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Use Field */}
              <div className="flex items-center gap-1 group">
                <div
                  className={`text-[10px] font-semibold text-white px-1.5 py-0.5 rounded-md shadow-sm text-center whitespace-nowrap h-7 flex items-center justify-center min-w-[2.5rem] transition-all duration-200 ${
                    valueType === "capital"
                      ? "bg-gradient-to-br from-purple-500 to-purple-600"
                      : "bg-gradient-to-br from-blue-500 to-blue-600"
                  }`}
                >
                  Use
                </div>
                <Select
                  value={formData.natureTypeBuilding}
                  onValueChange={(value) =>
                    handleFormChange(
                      "natureTypeBuilding",
                      value,
                    )
                  }
                >
                  <SelectTrigger
                    ref={useTypeRef}
                    onKeyDown={(e) =>
                      handleFormKeyDown(e, "use")
                    }
                    className={`h-7 w-20 px-1.5 border rounded-md text-[11px] bg-white/90 backdrop-blur-sm transition-all duration-200 hover:bg-white hover:shadow-sm ${
                      valueType === "capital"
                        ? "border-purple-300 hover:border-purple-500 focus:border-purple-600 focus:ring-1 focus:ring-purple-200"
                        : "border-blue-300 hover:border-blue-500 focus:border-blue-600 focus:ring-1 focus:ring-blue-200"
                    }`}
                  >
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {USE_OPTIONS.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Sub Type Field */}
              <div className="flex items-center gap-1 group">
                <div
                  className={`text-[10px] font-semibold text-white px-1.5 py-0.5 rounded-md shadow-sm text-center whitespace-nowrap h-7 flex items-center justify-center min-w-[3rem] transition-all duration-200 ${
                    valueType === "capital"
                      ? "bg-gradient-to-br from-purple-500 to-purple-600"
                      : "bg-gradient-to-br from-blue-500 to-blue-600"
                  }`}
                >
                  Sub Typ
                </div>
                <Select
                  value={formData.subtype}
                  onValueChange={(value) =>
                    handleFormChange("subtype", value)
                  }
                >
                  <SelectTrigger
                    ref={subTypeRef}
                    onKeyDown={(e) =>
                      handleFormKeyDown(e, "subtype")
                    }
                    className={`h-7 w-20 px-1.5 border rounded-md text-[11px] bg-white/90 backdrop-blur-sm transition-all duration-200 hover:bg-white hover:shadow-sm ${
                      valueType === "capital"
                        ? "border-purple-300 hover:border-purple-500 focus:border-purple-600 focus:ring-1 focus:ring-purple-200"
                        : "border-blue-300 hover:border-blue-500 focus:border-blue-600 focus:ring-1 focus:ring-blue-200"
                    }`}
                  >
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {SUBTYPE_OPTIONS.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {/* Renter Field */}
              {valueType !== "capital" && (
                <div className="flex items-center gap-1 group">
                  <div
                    className={`text-[10px] font-semibold text-white px-1.5 py-0.5 rounded-md shadow-sm text-center whitespace-nowrap h-7 flex items-center justify-center min-w-[2.5rem] transition-all duration-200 ${
                      valueType === "capital"
                        ? "bg-gradient-to-br from-purple-500 to-purple-600"
                        : "bg-gradient-to-br from-blue-500 to-blue-600"
                    }`}
                  >
                    Renter
                  </div>
                  <div
                    ref={renterRef}
                    className="flex items-center"
                    onKeyDown={(e) =>
                      handleFormKeyDown(e, "renter")
                    }
                    tabIndex={0}
                  >
                    {/* Toggle Switch Component */}
                    <button
                      type="button"
                      role="switch"
                      aria-checked={formData.renter === "Yes"}
                      aria-label="Renter toggle"
                      onClick={() =>
                        handleFormChange(
                          "renter",
                          formData.renter === "Yes"
                            ? "No"
                            : "Yes",
                        )
                      }
                      className={`
                                      relative inline-flex h-[28px] w-[52px] items-center rounded-full
                                      transition-all duration-[220ms] ease-[cubic-bezier(0.2,0.7,0.3,1)]
                                      focus:outline-none focus:ring-1 focus:ring-offset-1
                                      hover:shadow-md active:scale-[0.96] shadow-sm
                                      ${
                                        formData.renter ===
                                        "Yes"
                                          ? "bg-gradient-to-r from-green-500 to-emerald-500 focus:ring-green-300"
                                          : "bg-gradient-to-r from-red-500 to-red-600 focus:ring-red-300"
                                      }
                                  `}
                    >
                      {/* Thumb */}
                      <span
                        className={`
                                          inline-block h-[22px] rounded-full bg-white shadow-md
                                          transition-all duration-[220ms] ease-[cubic-bezier(0.2,0.7,0.3,1)]
                                          active:w-[26px]
                                          ${
                                            formData.renter ===
                                            "Yes"
                                              ? "w-[22px] translate-x-[27px]"
                                              : "w-[22px] translate-x-[3px]"
                                          }
                                      `}
                      >
                        {/* Label inside thumb */}
                        <span
                          className={`
                                          absolute inset-0 flex items-center justify-center
                                          text-[8px] font-bold tracking-tight pointer-events-none
                                          transition-opacity duration-[220ms]
                                          ${
                                            formData.renter ===
                                            "Yes"
                                              ? "text-green-600 opacity-100"
                                              : "text-gray-600 opacity-100"
                                          }
                                      `}
                        >
                          {formData.renter === "Yes"
                            ? "YES"
                            : "NO"}
                        </span>
                      </span>

                      {/* Visual Label on Track - Off State */}
                      <span
                        className={`
                                      absolute left-1.5 top-1/2 -translate-y-1/2
                                      text-[8px] font-bold text-gray-700 pointer-events-none
                                      transition-opacity duration-[220ms]
                                      ${formData.renter === "Yes" ? "opacity-0" : "opacity-80"}
                                  `}
                      >
                        NO
                      </span>

                      {/* Visual Label on Track - On State */}
                      <span
                        className={`
                                      absolute right-1.5 top-1/2 -translate-y-1/2
                                      text-[8px] font-bold text-white pointer-events-none
                                      transition-opacity duration-[220ms]
                                      ${formData.renter === "Yes" ? "opacity-95" : "opacity-0"}
                                  `}
                      >
                        YES
                      </span>
                    </button>
                  </div>
                </div>
              )}
              {/* No. of Rooms Field */}
              <div className="flex items-center gap-1 group">
                <div
                  className={`text-[10px] font-semibold text-white px-1.5 py-0.5 rounded-md shadow-sm text-center whitespace-nowrap h-7 flex items-center justify-center min-w-[3rem] transition-all duration-200 ${
                    valueType === "capital"
                      ? "bg-gradient-to-br from-purple-500 to-purple-600"
                      : "bg-gradient-to-br from-blue-500 to-blue-600"
                  }`}
                >
                  Rooms
                </div>
                <div className="relative">
                  <input
                    ref={noOfRoomsRef}
                    type="text"
                    value={formData.noOfRooms}
                    onChange={(e) => {
                      const value = e.target.value;
                      // Only allow positive integers
                      if (
                        value === "" ||
                        /^[1-9]\d*$/.test(value)
                      ) {
                        handleFormChange("noOfRooms", value);
                      }
                    }}
                    onKeyDown={(e) =>
                      handleFormKeyDown(e, "noOfRooms")
                    }
                    className={`h-7 w-14 px-1.5 border rounded-md text-[11px] bg-white/90 backdrop-blur-sm transition-all duration-200 hover:bg-white hover:shadow-sm outline-none text-center ${
                      valueType === "capital"
                        ? "border-purple-300 hover:border-purple-500 focus:border-purple-600 focus:ring-1 focus:ring-purple-200"
                        : "border-blue-300 hover:border-blue-500 focus:border-blue-600 focus:ring-1 focus:ring-blue-200"
                    }`}
                    placeholder="0"
                  />
                </div>
              </div>

              {/* Area Field */}
              <div className="flex items-center gap-1 group">
                <div
                  className={`text-[10px] font-semibold text-white px-1.5 py-0.5 rounded-md shadow-sm text-center whitespace-nowrap h-7 flex items-center justify-center min-w-[3rem] transition-all duration-200 ${
                    valueType === "capital"
                      ? "bg-gradient-to-br from-purple-500 to-purple-600"
                      : "bg-gradient-to-br from-blue-500 to-blue-600"
                  }`}
                >
                  Area
                </div>
                <div className="relative">
                  <input
                    ref={areaRef}
                    type="text"
                    value={
                      formData.carpetAreaSqFt
                        ? `${formData.carpetAreaSqFt}/${formData.carpetAreaSqM}`
                        : ""
                    }
                    onClick={() => setIsRoomModalOpen(true)}
                    onKeyDown={(e) =>
                      handleFormKeyDown(e, "area")
                    }
                    readOnly
                    className="border border-blue-700 hover:bg-blue-50 hover:border-blue-800 hover:shadow-sm h-7 w-20 px-1.5 rounded-md text-[11px] cursor-pointer bg-white/90 backdrop-blur-sm transition-all duration-200 outline-none focus:ring-1 focus:ring-blue-200"
                    placeholder="Add rooms"
                  />
                </div>
                {/* Add Button - Positioned next to Area field */}
                {selectedRowId === null && (
                  <Button
                    ref={addButtonRef}
                    onClick={handleAddToList}
                    className={`text-white font-semibold h-7 px-4 shadow-md rounded-md text-[11px] transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-95 animate-in fade-in slide-in-from-left-2 ${
                      valueType === "capital"
                        ? "bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                        : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                    }`}
                  >
                    Add
                  </Button>
                )}
              </div>
              {/* Action Buttons - Edit mode buttons only */}
              {selectedRowId !== null && (
                <div className="flex items-center gap-1 ml-auto">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        ref={addButtonRef}
                        onClick={handleAddToList}
                        className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white h-7 w-7 p-0 shadow-md rounded-md text-[11px] transition-all duration-200 hover:shadow-lg hover:scale-105 active:scale-95 animate-in fade-in slide-in-from-right-2"
                      >
                        <CheckCircle className="h-3.5 w-3.5" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Update</p>
                    </TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        onClick={handleDeleteRow}
                        className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white h-7 w-7 p-0 shadow-md rounded-md text-[11px] transition-all duration-200 hover:shadow-lg hover:scale-105 active:scale-95 animate-in fade-in slide-in-from-right-2"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Delete</p>
                    </TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        onClick={handleClearSelection}
                        className={`h-7 w-7 p-0 shadow-md rounded-md text-[11px] transition-all duration-200 hover:shadow-lg hover:scale-105 active:scale-95 animate-in fade-in slide-in-from-right-2 bg-white border hover:bg-gray-50 ${
                          valueType === "capital"
                            ? "border-purple-500 text-purple-700 hover:border-purple-600"
                            : "border-blue-500 text-blue-700 hover:border-blue-600"
                        }`}
                      >
                        <X className="h-3.5 w-3.5" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Clear</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              )}
            </div>
          </div>
        )}

      {/* Capital Value Table */}
      <div className="bg-white shadow-sm rounded border border-gray-300">
        <div
          ref={scrollRef}
          className="overflow-x-auto overflow-y-auto scrollbar-visible max-h-[220px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onClick={() => setPaused(true)}
          style={{
            scrollbarWidth: "thin",
            scrollbarColor: "#888 #f1f1f1",
            scrollBehavior: "auto",
            overscrollBehavior: "contain",
          }}
        >
          {/* Tax Popup */}
          {taxPopup?.show && valueType === "rateable" && (
            <div
              ref={taxPopupRef}
              className="fixed z-50 w-[100px] h-[100px] bg-[#F9FAFB] border border-[#E5E7EB] rounded-md shadow-lg overflow-y-auto"
              style={{
                left: `${taxPopup.position.x}px`,
                top: `${taxPopup.position.y}px`,
                scrollbarWidth: "thin",
                scrollbarColor: "#888 #f1f1f1",
              }}
            >
              <div className="p-1 space-y-0.5">
                {[
                  { name: "General Tax", percent: "30%" },
                  { name: "Water Tax", percent: "15%" },
                  { name: "Water Benefit", percent: "10%" },
                  { name: "Sewerage", percent: "8%" },
                  { name: "Sp. Edu.", percent: "5%" },
                  { name: "Employee", percent: "3%" },
                  { name: "Tree", percent: "2%" },
                  { name: "Fire", percent: "5%" },
                  { name: "Light", percent: "4%" },
                  { name: "Drain", percent: "3%" },
                ].map((tax, idx) => (
                  <div
                    key={idx}
                    className="px-1.5 py-0.5 bg-[#F3F4F6] border border-[#E5E7EB] rounded-full text-[10px] text-[#374151] hover:bg-[#E5E7FA] transition-colors cursor-default flex items-center justify-between"
                  >
                    <span className="truncate">{tax.name}</span>
                    <span className="ml-1 font-medium text-[#5A67D8]">
                      {tax.percent}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <table
            className="text-xs"
            style={{
              width: "auto",
              minWidth: "100%",
              borderSpacing: "0",
            }}
          >
            <thead
              style={{
                backgroundColor: "#d9e3ec",
                color: "black",
                position: "sticky",
                top: 0,
                zIndex: 10,
              }}
            >
              <tr>
                {(valueType === "rateable"
                  ? [
                      { label: "ID", key: "id" },
                      { label: "Floor", key: "floor" },
                      {
                        label: "Con Year",
                        key: "constructionYear",
                      },
                      {
                        label: "Asst Year",
                        key: "assessmentYear",
                      },
                      {
                        label: "Con Type",
                        key: "constructionType",
                      },
                      {
                        label: "Use",
                        key: "natureTypeBuilding",
                      },
                      {
                        label: "Sub Type Of Use",
                        key: "subtype",
                      },
                      { label: "NoOfRooms", key: "noOfRooms" },
                      {
                        label: "Carpet A (sq.ft/sq.mtr)",
                        key: "carpetAreaSqFt",
                      },
                      {
                        label: "Built-up A (sq.ft/sq.mtr)",
                        key: "builtUpAreaSqFt",
                      },
                      { label: "OC Number", key: "ocNumber" },
                      { label: "OC Date", key: "ocDate" },
                      {
                        label: "Renter Name",
                        key: "renterName",
                      },
                      {
                        label: " Rent M/Y ",
                        key: "annualRent",
                      },
                      { label: "Rate M/Y", key: "rate" },
                      {
                        label: "Rental Value",
                        key: "yearlyRentalValue",
                      },
                      {
                        label: "Depreciation",
                        key: "depreciation",
                      },
                      { label: "ALV", key: "alv" },
                      {
                        label: "M&R",
                        key: "maintenance",
                      },
                      { label: "RV", key: "rv" },
                    ]
                  : [
                      { label: "ID", key: "id" },
                      { label: "Floor", key: "floor" },
                      {
                        label: "Con Year",
                        key: "constructionYear",
                      },
                      {
                        label: "Asst Year",
                        key: "assessmentYear",
                      },
                      {
                        label: "Con Type",
                        key: "constructionType",
                      },
                      {
                        label: "Use",
                        key: "natureTypeBuilding",
                      },
                      {
                        label: "Sub Type Of Use",
                        key: "subtype",
                      },
                      { label: "NoOfRooms", key: "noOfRooms" },
                      {
                        label: "Carpet Area (sq.ft / sq.m)",
                        key: "carpetAreaSqFt",
                      },
                      {
                        label: "Built-up Area (sq.ft / sq.m)",
                        key: "builtUpAreaSqFt",
                      },
                      { label: "SDRR", key: "sdrrRate" },
                      {
                        label: "Base Value (₹)",
                        key: "baseValue",
                      },
                      {
                        label: "Floor Factor (FF) (₹)",
                        key: "floorFactor",
                      },
                      {
                        label: "Age Factor (AF) (₹)",
                        key: "ageFactor",
                      },
                      {
                        label: "NTB Factor (₹)",
                        key: "conTypeFactor",
                      },
                      {
                        label: "Use Factor (UC) (₹)",
                        key: "useFactor",
                      },
                      {
                        label: "Capital Value (₹)",
                        key: "finalCapitalValue",
                        hasTooltip: true,
                        tooltip:
                          "Calculated as per MCGM Rules (No.AC/NTC/1310/2011-12 dated 20.03.2012) — CV = BV × UC × NTB × AF × FF × BA",
                      },
                    ]
                ).map((col) => (
                  <th
                    key={col.key}
                    className="px-1 py-0.5 text-center whitespace-nowrap align-middle"
                  >
                    <div
                      className="bg-slate-200 rounded px-1.5 py-0.5 border border-slate-300 shadow-sm cursor-pointer hover:bg-slate-300 transition-colors duration-150 flex items-center justify-center gap-1"
                      onClick={() => handleSort(col.key)}
                    >
                      {col.label === "ID" ? (
                        <Home className="w-4 h-4 text-blue-600 hover:scale-110 hover:text-blue-700 transition-all duration-300 animate-pulse hover:drop-shadow-[0_0_8px_rgba(37,99,235,0.6)]" />
                      ) : (
                        <span>{col.label}</span>
                      )}
                      {col.hasTooltip && (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="w-3.5 h-3.5 text-blue-600 cursor-help" />
                          </TooltipTrigger>
                          <TooltipContent className="max-w-xs text-xs">
                            <p>{col.tooltip}</p>
                          </TooltipContent>
                        </Tooltip>
                      )}
                      {!col.hasTooltip && col.label !== "ID" && (
                        <>
                          {sortConfig.key === col.key ? (
                            sortConfig.direction === "asc" ? (
                              <ArrowUp className="w-3 h-3" />
                            ) : (
                              <ArrowDown className="w-3 h-3" />
                            )
                          ) : (
                            <ArrowUpDown className="w-3 h-3 opacity-40" />
                          )}
                        </>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedData.map((row, rowIdx) => {
                // Alternating row colors using standard colors
                const isEven = rowIdx % 2 === 0;
                const isSelected = selectedRowId === row.id;
                const isExpanded = expandedRows.has(row.id);
                const cellBgColor = isSelected
                  ? "bg-blue-100"
                  : isEven
                    ? "bg-gray-50"
                    : "bg-white";

                // Determine text color based on Use type
                const textColor =
                  row.natureTypeBuilding === "Residential"
                    ? "text-green-700"
                    : row.natureTypeBuilding === "Commercial"
                      ? "text-blue-700"
                      : "text-gray-900";

                // Get status badge info if showStatusBadges is true
                const statusInfo = showStatusBadges
                  ? getRecordStatus(row)
                  : null;

                // Calculate column count for colspan
                const columnCount =
                  valueType === "rateable" ? 20 : 17;

                return (
                  <React.Fragment key={row.id}>
                    <ContextMenu>
                      <ContextMenuTrigger asChild>
                        <tr
                          onMouseEnter={() => setPaused(true)}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRowClick(row);
                            setPaused(true);
                          }}
                          className={`transition-colors duration-150 cursor-pointer ${isSelected ? "ring-2 ring-blue-500 bg-blue-100/80 shadow-sm" : "hover:bg-gray-100/50"}`}
                          style={{
                            borderLeft: isSelected
                              ? "3px solid #3B82F6"
                              : "none",
                          }}
                        >
                          {/* ID Column - Now shows chevron expand/collapse icon */}
                          <td className="border-none px-0.5 py-0.5 whitespace-nowrap align-middle">
                            <div
                              className={`${cellBgColor} rounded px-1.5 py-0.5 border border-gray-300 shadow-sm hover:border-blue-500 hover:shadow transition-all duration-150 cursor-pointer text-xs text-center flex items-center justify-center`}
                              onClick={(e) =>
                                toggleRowExpansion(row.id, e)
                              }
                            >
                              {isExpanded ? (
                                <ChevronDown className="w-3.5 h-3.5 text-gray-700" />
                              ) : (
                                <ChevronRight className="w-3.5 h-3.5 text-gray-700" />
                              )}
                            </div>
                          </td>

                          {/* Floor - Dropdown */}
                          <td className="border-none px-0.5 py-0.5 cursor-pointer whitespace-nowrap align-middle">
                            {editingCell.row === rowIdx &&
                            editingCell.col === "floor" ? (
                              <Select
                                value={row.floor}
                                onValueChange={(value) => {
                                  handleCellSave(
                                    rowIdx,
                                    "floor",
                                    value,
                                  );
                                  setEditingCell({
                                    row: null,
                                    col: null,
                                  });
                                  // Restore scroll position after value change
                                  setTimeout(() => {
                                    if (scrollRef.current) {
                                      scrollRef.current.scrollTop =
                                        scrollPositionRef.current.top;
                                    }
                                  }, 0);
                                }}
                                onOpenChange={(open) => {
                                  if (
                                    open &&
                                    scrollRef.current
                                  ) {
                                    // Save scroll position when opening
                                    scrollPositionRef.current.top =
                                      scrollRef.current.scrollTop;
                                    scrollPositionRef.current.left =
                                      scrollRef.current.scrollLeft;
                                  }
                                  if (!open)
                                    setEditingCell({
                                      row: null,
                                      col: null,
                                    });
                                }}
                                open={true}
                              >
                                <SelectTrigger
                                  className="bg-white rounded px-1.5 py-0.5 border-2 border-blue-500 shadow-sm text-xs w-full ring-1 ring-blue-300"
                                  style={{ minWidth: "90px" }}
                                >
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {FLOOR_OPTIONS.map(
                                    (option) => (
                                      <SelectItem
                                        key={option}
                                        value={option}
                                      >
                                        {option}
                                      </SelectItem>
                                    ),
                                  )}
                                </SelectContent>
                              </Select>
                            ) : (
                              <div
                                className={`${cellBgColor} ${textColor} rounded px-1.5 py-0.5 border border-gray-300 shadow-sm hover:border-blue-500 hover:shadow transition-all duration-150 cursor-pointer text-xs text-center`}
                                onClick={() =>
                                  startEditingCell(
                                    rowIdx,
                                    "floor",
                                  )
                                }
                              >
                                {row.floor || "-"}
                              </div>
                            )}
                          </td>

                          {/* Con Year - Text Input */}
                          <td className="border-none px-0.5 py-0.5 cursor-pointer whitespace-nowrap align-middle">
                            {editingCell.row === rowIdx &&
                            editingCell.col ===
                              "constructionYear" ? (
                              <div className="relative">
                                <input
                                  ref={cellInputRef}
                                  type="text"
                                  defaultValue={
                                    row.constructionYear || ""
                                  }
                                  maxLength={4}
                                  onInput={(e) => {
                                    // Only allow numeric input
                                    const input =
                                      e.currentTarget;
                                    input.value =
                                      input.value.replace(
                                        /[^\d]/g,
                                        "",
                                      );
                                  }}
                                  onBlur={(e) =>
                                    handleCellSave(
                                      rowIdx,
                                      "constructionYear",
                                      e.target.value,
                                    )
                                  }
                                  onKeyDown={(e) =>
                                    handleCellKeyDown(
                                      e,
                                      rowIdx,
                                      "constructionYear",
                                      e.target.value,
                                    )
                                  }
                                  className="bg-white rounded px-1.5 py-0.5 border-2 border-blue-500 shadow-sm text-xs w-full outline-none ring-1 ring-blue-300"
                                  style={{ minWidth: "90px" }}
                                  placeholder="YYYY"
                                />
                                {yearValidationErrors[
                                  `${rowIdx}-constructionYear`
                                ] && (
                                  <div className="absolute top-full left-0 mt-1 text-xs text-red-600 bg-red-50 border border-red-300 rounded px-2 py-1 shadow-md whitespace-nowrap z-20">
                                    {
                                      yearValidationErrors[
                                        `${rowIdx}-constructionYear`
                                      ]
                                    }
                                  </div>
                                )}
                              </div>
                            ) : (
                              <div
                                className={`${cellBgColor} ${textColor} rounded px-1.5 py-0.5 border border-gray-300 shadow-sm hover:border-blue-500 hover:shadow transition-all duration-150 cursor-pointer text-xs text-center`}
                                onClick={() =>
                                  startEditingCell(
                                    rowIdx,
                                    "constructionYear",
                                  )
                                }
                              >
                                {row.constructionYear || "-"}
                              </div>
                            )}
                          </td>

                          {/* Asst Year - Text Input */}
                          <td className="border-none px-0.5 py-0.5 cursor-pointer whitespace-nowrap align-middle">
                            {editingCell.row === rowIdx &&
                            editingCell.col ===
                              "assessmentYear" ? (
                              <div className="relative">
                                <input
                                  ref={cellInputRef}
                                  type="text"
                                  defaultValue={
                                    row.assessmentYear || ""
                                  }
                                  maxLength={4}
                                  onInput={(e) => {
                                    // Only allow numeric input
                                    const input =
                                      e.currentTarget;
                                    input.value =
                                      input.value.replace(
                                        /[^\d]/g,
                                        "",
                                      );
                                  }}
                                  onBlur={(e) =>
                                    handleCellSave(
                                      rowIdx,
                                      "assessmentYear",
                                      e.target.value,
                                    )
                                  }
                                  onKeyDown={(e) =>
                                    handleCellKeyDown(
                                      e,
                                      rowIdx,
                                      "assessmentYear",
                                      e.target.value,
                                    )
                                  }
                                  className="bg-white rounded-lg px-3 py-1 border-2 border-blue-500 shadow-sm text-sm w-full outline-none ring-2 ring-blue-300"
                                  style={{ minWidth: "90px" }}
                                  placeholder="YYYY"
                                />
                                {yearValidationErrors[
                                  `${rowIdx}-assessmentYear`
                                ] && (
                                  <div className="absolute top-full left-0 mt-1 text-xs text-red-600 bg-red-50 border border-red-300 rounded px-2 py-1 shadow-md whitespace-nowrap z-20">
                                    {
                                      yearValidationErrors[
                                        `${rowIdx}-assessmentYear`
                                      ]
                                    }
                                  </div>
                                )}
                              </div>
                            ) : (
                              <div
                                className={`${cellBgColor} ${textColor} rounded px-1.5 py-0.5 border border-gray-300 shadow-sm ${!isSelected ? "hover:border-blue-500 hover:shadow" : ""} transition-all duration-150 cursor-pointer text-center`}
                                onClick={() =>
                                  startEditingCell(
                                    rowIdx,
                                    "assessmentYear",
                                  )
                                }
                              >
                                {row.assessmentYear || "-"}
                              </div>
                            )}
                          </td>

                          {/* Con Type - Dropdown */}
                          <td className="border-none px-0.5 py-0.5 cursor-pointer whitespace-nowrap align-middle">
                            {editingCell.row === rowIdx &&
                            editingCell.col ===
                              "constructionType" ? (
                              <Select
                                value={row.constructionType}
                                onValueChange={(value) => {
                                  handleCellSave(
                                    rowIdx,
                                    "constructionType",
                                    value,
                                  );
                                  setEditingCell({
                                    row: null,
                                    col: null,
                                  });
                                  setTimeout(() => {
                                    if (scrollRef.current) {
                                      scrollRef.current.scrollTop =
                                        scrollPositionRef.current.top;
                                    }
                                  }, 0);
                                }}
                                onOpenChange={(open) => {
                                  if (
                                    open &&
                                    scrollRef.current
                                  ) {
                                    scrollPositionRef.current.top =
                                      scrollRef.current.scrollTop;
                                    scrollPositionRef.current.left =
                                      scrollRef.current.scrollLeft;
                                  }
                                  if (!open)
                                    setEditingCell({
                                      row: null,
                                      col: null,
                                    });
                                }}
                                open={true}
                              >
                                <SelectTrigger
                                  className="bg-white rounded px-1.5 py-0.5 border-2 border-blue-500 shadow-sm text-xs w-full ring-1 ring-blue-300"
                                  style={{ minWidth: "120px" }}
                                >
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {CONSTRUCTION_TYPE_OPTIONS.map(
                                    (option) => (
                                      <SelectItem
                                        key={option}
                                        value={option}
                                      >
                                        {option}
                                      </SelectItem>
                                    ),
                                  )}
                                </SelectContent>
                              </Select>
                            ) : (
                              <div
                                className={`${cellBgColor} ${textColor} rounded px-1.5 py-0.5 border border-gray-300 shadow-sm ${!isSelected ? "hover:border-blue-500 hover:shadow" : ""} transition-all duration-150 cursor-pointer text-center`}
                                onClick={() =>
                                  startEditingCell(
                                    rowIdx,
                                    "constructionType",
                                  )
                                }
                              >
                                {row.constructionType || "-"}
                              </div>
                            )}
                          </td>

                          {/* Use (Nature Type Building) - Dropdown */}
                          <td className="border-none px-0.5 py-0.5 cursor-pointer whitespace-nowrap align-middle">
                            {editingCell.row === rowIdx &&
                            editingCell.col ===
                              "natureTypeBuilding" ? (
                              <Select
                                value={row.natureTypeBuilding}
                                onValueChange={(value) => {
                                  handleCellSave(
                                    rowIdx,
                                    "natureTypeBuilding",
                                    value,
                                  );
                                  setEditingCell({
                                    row: null,
                                    col: null,
                                  });
                                  setTimeout(() => {
                                    if (scrollRef.current) {
                                      scrollRef.current.scrollTop =
                                        scrollPositionRef.current.top;
                                    }
                                  }, 0);
                                }}
                                onOpenChange={(open) => {
                                  if (
                                    open &&
                                    scrollRef.current
                                  ) {
                                    scrollPositionRef.current.top =
                                      scrollRef.current.scrollTop;
                                    scrollPositionRef.current.left =
                                      scrollRef.current.scrollLeft;
                                  }
                                  if (!open)
                                    setEditingCell({
                                      row: null,
                                      col: null,
                                    });
                                }}
                                open={true}
                              >
                                <SelectTrigger
                                  className="bg-white rounded px-1.5 py-0.5 border-2 border-blue-500 shadow-sm text-xs w-full ring-1 ring-blue-300"
                                  style={{ minWidth: "120px" }}
                                >
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {USE_OPTIONS.map((option) => (
                                    <SelectItem
                                      key={option}
                                      value={option}
                                    >
                                      {option}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            ) : (
                              <div
                                className={`${cellBgColor} ${textColor} rounded px-1.5 py-0.5 border border-gray-300 shadow-sm ${!isSelected ? "hover:border-blue-500 hover:shadow" : ""} transition-all duration-150 cursor-pointer text-center`}
                                onClick={() =>
                                  startEditingCell(
                                    rowIdx,
                                    "natureTypeBuilding",
                                  )
                                }
                              >
                                {row.natureTypeBuilding || "-"}
                              </div>
                            )}
                          </td>

                          {/* Sub Type Of Use - Dropdown */}
                          <td className="border-none px-0.5 py-0.5 cursor-pointer whitespace-nowrap align-middle">
                            {editingCell.row === rowIdx &&
                            editingCell.col === "subtype" ? (
                              <Select
                                value={row.subtype}
                                onValueChange={(value) => {
                                  handleCellSave(
                                    rowIdx,
                                    "subtype",
                                    value,
                                  );
                                  setEditingCell({
                                    row: null,
                                    col: null,
                                  });
                                  setTimeout(() => {
                                    if (scrollRef.current) {
                                      scrollRef.current.scrollTop =
                                        scrollPositionRef.current.top;
                                    }
                                  }, 0);
                                }}
                                onOpenChange={(open) => {
                                  if (
                                    open &&
                                    scrollRef.current
                                  ) {
                                    scrollPositionRef.current.top =
                                      scrollRef.current.scrollTop;
                                    scrollPositionRef.current.left =
                                      scrollRef.current.scrollLeft;
                                  }
                                  if (!open)
                                    setEditingCell({
                                      row: null,
                                      col: null,
                                    });
                                }}
                                open={true}
                              >
                                <SelectTrigger
                                  className="bg-white rounded px-1.5 py-0.5 border-2 border-blue-500 shadow-sm text-xs w-full ring-1 ring-blue-300"
                                  style={{ minWidth: "120px" }}
                                >
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {SUBTYPE_OPTIONS.map(
                                    (option) => (
                                      <SelectItem
                                        key={option}
                                        value={option}
                                      >
                                        {option}
                                      </SelectItem>
                                    ),
                                  )}
                                </SelectContent>
                              </Select>
                            ) : (
                              <div
                                className={`${cellBgColor} ${textColor} rounded px-1.5 py-0.5 border border-gray-300 shadow-sm ${!isSelected ? "hover:border-blue-500 hover:shadow" : ""} transition-all duration-150 cursor-pointer text-center`}
                                onClick={() =>
                                  startEditingCell(
                                    rowIdx,
                                    "subtype",
                                  )
                                }
                              >
                                {row.subtype || "-"}
                              </div>
                            )}
                          </td>

                          {/* NoOfRooms - Text Input */}
                          <td className="border-none px-0.5 py-0.5 cursor-pointer whitespace-nowrap align-middle">
                            {editingCell.row === rowIdx &&
                            editingCell.col === "noOfRooms" ? (
                              <input
                                ref={cellInputRef}
                                type="text"
                                defaultValue={
                                  row.noOfRooms || ""
                                }
                                onBlur={(e) =>
                                  handleCellSave(
                                    rowIdx,
                                    "noOfRooms",
                                    e.target.value,
                                  )
                                }
                                onKeyDown={(e) =>
                                  handleCellKeyDown(
                                    e,
                                    rowIdx,
                                    "noOfRooms",
                                    e.target.value,
                                  )
                                }
                                className="bg-white rounded px-1.5 py-0.5 border-2 border-blue-500 shadow-sm text-xs w-full outline-none ring-1 ring-blue-300 text-center"
                                style={{ minWidth: "80px" }}
                              />
                            ) : (
                              <div
                                className={`${cellBgColor} ${textColor} rounded px-1.5 py-0.5 border border-gray-300 shadow-sm hover:border-blue-500 hover:shadow transition-all duration-150 cursor-pointer text-xs text-center`}
                                onClick={() =>
                                  startEditingCell(
                                    rowIdx,
                                    "noOfRooms",
                                  )
                                }
                              >
                                {row.noOfRooms || "-"}
                              </div>
                            )}
                          </td>

                          {/* Carpet Area (sq.ft / sq.m) */}
                          <td className="border-none px-0.5 py-0.5 whitespace-nowrap">
                            <div className="text-center">
                              {editingCell.row === rowIdx &&
                              (editingCell.col ===
                                "carpetAreaSqFt" ||
                                editingCell.col ===
                                  "carpetAreaSqM") ? (
                                <div className="bg-white rounded-lg px-0.5 py-0.5 border-2 border-blue-500 shadow-sm flex items-center justify-center gap-1 ring-2 ring-blue-300">
                                  {editingCell.col ===
                                  "carpetAreaSqFt" ? (
                                    <>
                                      <input
                                        ref={cellInputRef}
                                        type="text"
                                        defaultValue={
                                          row.carpetAreaSqFt ||
                                          ""
                                        }
                                        onBlur={(e) =>
                                          handleCellSave(
                                            rowIdx,
                                            "carpetAreaSqFt",
                                            e.target.value,
                                          )
                                        }
                                        onKeyDown={(e) =>
                                          handleCellKeyDown(
                                            e,
                                            rowIdx,
                                            "carpetAreaSqFt",
                                            e.target.value,
                                          )
                                        }
                                        className="border-none bg-transparent p-0 text-sm w-20 text-center outline-none"
                                      />
                                      <span>/</span>
                                      <span className="w-20 text-center">
                                        {row.carpetAreaSqM ||
                                          "-"}
                                      </span>
                                    </>
                                  ) : (
                                    <>
                                      <span className="w-20 text-center">
                                        {row.carpetAreaSqFt ||
                                          "-"}
                                      </span>
                                      <span>/</span>
                                      <input
                                        ref={cellInputRef}
                                        type="text"
                                        defaultValue={
                                          row.carpetAreaSqM ||
                                          ""
                                        }
                                        onBlur={(e) =>
                                          handleCellSave(
                                            rowIdx,
                                            "carpetAreaSqM",
                                            e.target.value,
                                          )
                                        }
                                        onKeyDown={(e) =>
                                          handleCellKeyDown(
                                            e,
                                            rowIdx,
                                            "carpetAreaSqM",
                                            e.target.value,
                                          )
                                        }
                                        className="border-none bg-transparent p-0 text-sm w-20 text-center outline-none"
                                      />
                                    </>
                                  )}
                                </div>
                              ) : (
                                <div
                                  className={`${cellBgColor} ${textColor} rounded px-1.5 py-0.5 border border-gray-300 shadow-sm ${!isSelected ? "hover:border-blue-500 hover:shadow" : ""} transition-all duration-150 cursor-pointer text-center`}
                                >
                                  <span
                                    onClick={() =>
                                      setEditingCell({
                                        row: rowIdx,
                                        col: "carpetAreaSqFt",
                                      })
                                    }
                                  >
                                    {row.carpetAreaSqFt || "-"}
                                  </span>
                                  <span className="mx-1">
                                    /
                                  </span>
                                  <span
                                    onClick={() =>
                                      setEditingCell({
                                        row: rowIdx,
                                        col: "carpetAreaSqM",
                                      })
                                    }
                                  >
                                    {row.carpetAreaSqM || "-"}
                                  </span>
                                </div>
                              )}
                            </div>
                          </td>
                          {/* Built-up Area (sq.ft / sq.m) */}
                          <td className="border-none px-0.5 py-0.5 whitespace-nowrap align-middle">
                            <div className="text-center">
                              {editingCell.row === rowIdx &&
                              (editingCell.col ===
                                "builtUpAreaSqFt" ||
                                editingCell.col ===
                                  "builtUpAreaSqM") ? (
                                <div className="bg-white rounded px-1.5 py-0.5 border-2 border-blue-500 shadow-sm flex items-center justify-center gap-1 ring-2 ring-blue-300">
                                  {editingCell.col ===
                                  "builtUpAreaSqFt" ? (
                                    <>
                                      <input
                                        ref={cellInputRef}
                                        type="text"
                                        defaultValue={
                                          row.builtUpAreaSqFt ||
                                          ""
                                        }
                                        onBlur={(e) =>
                                          handleCellSave(
                                            rowIdx,
                                            "builtUpAreaSqFt",
                                            e.target.value,
                                          )
                                        }
                                        onKeyDown={(e) =>
                                          handleCellKeyDown(
                                            e,
                                            rowIdx,
                                            "builtUpAreaSqFt",
                                            e.target.value,
                                          )
                                        }
                                        className="border-none bg-transparent p-0 text-sm w-20 text-center outline-none"
                                      />
                                      <span>/</span>
                                      <span className="w-20 text-center">
                                        {row.builtUpAreaSqM ||
                                          "-"}
                                      </span>
                                    </>
                                  ) : (
                                    <>
                                      <span className="w-20 text-center">
                                        {row.builtUpAreaSqFt ||
                                          "-"}
                                      </span>
                                      <span>/</span>
                                      <input
                                        ref={cellInputRef}
                                        type="text"
                                        defaultValue={
                                          row.builtUpAreaSqM ||
                                          ""
                                        }
                                        onBlur={(e) =>
                                          handleCellSave(
                                            rowIdx,
                                            "builtUpAreaSqM",
                                            e.target.value,
                                          )
                                        }
                                        onKeyDown={(e) =>
                                          handleCellKeyDown(
                                            e,
                                            rowIdx,
                                            "builtUpAreaSqM",
                                            e.target.value,
                                          )
                                        }
                                        className="border-none bg-transparent p-0 text-sm w-20 text-center outline-none"
                                      />
                                    </>
                                  )}
                                </div>
                              ) : (
                                <div
                                  className={`${cellBgColor} ${textColor} rounded px-1.5 py-0.5 border border-gray-300 shadow-sm ${!isSelected ? "hover:border-blue-500 hover:shadow" : ""} transition-all duration-150 cursor-pointer text-center`}
                                >
                                  <span
                                    onClick={() =>
                                      setEditingCell({
                                        row: rowIdx,
                                        col: "builtUpAreaSqFt",
                                      })
                                    }
                                  >
                                    {row.builtUpAreaSqFt || "-"}
                                  </span>
                                  <span className="mx-1">
                                    /
                                  </span>
                                  <span
                                    onClick={() =>
                                      setEditingCell({
                                        row: rowIdx,
                                        col: "builtUpAreaSqM",
                                      })
                                    }
                                  >
                                    {row.builtUpAreaSqM || "-"}
                                  </span>
                                </div>
                              )}
                            </div>
                          </td>

                          {/* OC Number - Only for Rateable */}
                          {valueType === "rateable" && (
                            <td
                              className="border-none px-0.5 py-0.5 cursor-pointer whitespace-nowrap align-middle"
                              onClick={() =>
                                setEditingCell({
                                  row: rowIdx,
                                  col: "ocNumber",
                                })
                              }
                            >
                              {editingCell.row === rowIdx &&
                              editingCell.col === "ocNumber" ? (
                                <input
                                  ref={cellInputRef}
                                  type="text"
                                  defaultValue={
                                    row.ocNumber || ""
                                  }
                                  onBlur={(e) =>
                                    handleCellSave(
                                      rowIdx,
                                      "ocNumber",
                                      e.target.value,
                                    )
                                  }
                                  onKeyDown={(e) =>
                                    handleCellKeyDown(
                                      e,
                                      rowIdx,
                                      "ocNumber",
                                      e.target.value,
                                    )
                                  }
                                  className="bg-white rounded px-1.5 py-0.5 border-2 border-blue-500 shadow-sm text-sm w-full outline-none ring-2 ring-blue-300 text-center"
                                  style={{ minWidth: "120px" }}
                                  placeholder="OC/YYYY/###"
                                />
                              ) : (
                                <div
                                  className={`${cellBgColor} ${textColor} rounded px-1.5 py-0.5 border border-gray-300 shadow-sm hover:border-blue-500 hover:shadow transition-all duration-150 cursor-pointer text-xs text-center`}
                                >
                                  {row.ocNumber ||
                                    `OC/${2018 + (rowIdx % 5)}/${1000 + ((rowIdx * 123) % 9999)}`}
                                </div>
                              )}
                            </td>
                          )}

                          {/* OC Date - Only for Rateable */}
                          {valueType === "rateable" && (
                            <td
                              className="border-none px-0.5 py-0.5 cursor-pointer whitespace-nowrap align-middle"
                              onClick={() =>
                                setEditingCell({
                                  row: rowIdx,
                                  col: "ocDate",
                                })
                              }
                            >
                              {editingCell.row === rowIdx &&
                              editingCell.col === "ocDate" ? (
                                <input
                                  ref={cellInputRef}
                                  type="text"
                                  defaultValue={
                                    row.ocDate || ""
                                  }
                                  onBlur={(e) =>
                                    handleCellSave(
                                      rowIdx,
                                      "ocDate",
                                      e.target.value,
                                    )
                                  }
                                  onKeyDown={(e) =>
                                    handleCellKeyDown(
                                      e,
                                      rowIdx,
                                      "ocDate",
                                      e.target.value,
                                    )
                                  }
                                  className="bg-white rounded px-1.5 py-0.5 border-2 border-blue-500 shadow-sm text-sm w-full outline-none ring-2 ring-blue-300"
                                  style={{ minWidth: "100px" }}
                                  placeholder="DD/MM/YYYY"
                                />
                              ) : (
                                <div
                                  className={`${cellBgColor} ${textColor} rounded px-1.5 py-0.5 border border-gray-300 shadow-sm hover:border-blue-500 hover:shadow transition-all duration-150 cursor-pointer text-xs text-center`}
                                >
                                  {row.ocDate ||
                                    `${(rowIdx % 28) + 1}/${(rowIdx % 12) + 1}/${2018 + (rowIdx % 5)}`}
                                </div>
                              )}
                            </td>
                          )}

                          {/* Renter Name - Only for Rateable */}
                          {valueType === "rateable" && (
                            <td className="border-none px-0.5 py-0.5 whitespace-nowrap align-middle">
                              <div
                                className={`${cellBgColor} ${textColor} rounded px-1.5 py-0.5 border border-gray-300 shadow-sm text-xs text-left`}
                              >
                                {row.renterName ||
                                  row.renterDetails
                                    ?.renterName ||
                                  (rowIdx % 3 === 0
                                    ? "Rajesh Kumar"
                                    : rowIdx % 3 === 1
                                      ? "ABC Enterprises"
                                      : "Priya Sharma")}
                              </div>
                            </td>
                          )}

                          {/* Annual Rent M/Y - Only for Rateable */}
                          {valueType === "rateable" && (
                            <td className="border-none px-0.5 py-0.5 whitespace-nowrap align-middle">
                              <div
                                className={`${cellBgColor} ${textColor} rounded px-1.5 py-0.5 border border-gray-300 shadow-sm text-xs text-center`}
                              >
                                {(() => {
                                  const monthlyRent = row
                                    .renterDetails
                                    ?.monthlyRentAgreement
                                    ? parseFloat(
                                        row.renterDetails
                                          .monthlyRentAgreement,
                                      )
                                    : row.annualRent
                                      ? parseFloat(
                                          row.annualRent,
                                        ) / 12
                                      : null;
                                  const annualRent =
                                    row.annualRent
                                      ? parseFloat(
                                          row.annualRent,
                                        )
                                      : monthlyRent
                                        ? monthlyRent * 12
                                        : null;

                                  if (
                                    monthlyRent &&
                                    annualRent
                                  ) {
                                    return (
                                      <>
                                        <span>
                                          {monthlyRent.toLocaleString(
                                            "en-IN",
                                            {
                                              maximumFractionDigits: 0,
                                            },
                                          )}
                                        </span>
                                        <span className="mx-1">
                                          /
                                        </span>
                                        <span>
                                          {annualRent.toLocaleString(
                                            "en-IN",
                                            {
                                              maximumFractionDigits: 0,
                                            },
                                          )}
                                        </span>
                                      </>
                                    );
                                  }
                                  // Dummy data
                                  const dummyMonthly =
                                    (15000 + rowIdx * 2000) *
                                    ((rowIdx % 3) + 1);
                                  const dummyAnnual =
                                    dummyMonthly * 12;
                                  return (
                                    <>
                                      <span>
                                        {dummyMonthly.toLocaleString(
                                          "en-IN",
                                        )}
                                      </span>
                                      <span className="mx-1">
                                        /
                                      </span>
                                      <span>
                                        {dummyAnnual.toLocaleString(
                                          "en-IN",
                                        )}
                                      </span>
                                    </>
                                  );
                                })()}
                              </div>
                            </td>
                          )}

                          {/* Rate - Only for Rateable */}
                          {valueType === "rateable" && (
                            <td
                              className="border-none px-0.5 py-0.5 cursor-pointer whitespace-nowrap align-middle"
                              onClick={() =>
                                setEditingCell({
                                  row: rowIdx,
                                  col: "rate",
                                })
                              }
                            >
                              {editingCell.row === rowIdx &&
                              editingCell.col === "rate" ? (
                                <input
                                  ref={cellInputRef}
                                  type="text"
                                  defaultValue={row.rate || ""}
                                  onBlur={(e) =>
                                    handleCellSave(
                                      rowIdx,
                                      "rate",
                                      e.target.value,
                                    )
                                  }
                                  onKeyDown={(e) =>
                                    handleCellKeyDown(
                                      e,
                                      rowIdx,
                                      "rate",
                                      e.target.value,
                                    )
                                  }
                                  className="bg-white rounded px-1.5 py-0.5 border-2 border-blue-500 shadow-sm text-sm w-full outline-none ring-2 ring-blue-300"
                                  style={{ minWidth: "120px" }}
                                  placeholder="150/300"
                                />
                              ) : (
                                <div
                                  className={`${cellBgColor} ${textColor} rounded px-1.5 py-0.5 border border-gray-300 shadow-sm ${!isSelected ? "hover:border-blue-500 hover:shadow" : ""} transition-all duration-150 cursor-pointer text-center`}
                                >
                                  {row.rate ||
                                    `${120 + (rowIdx % 5) * 30}/${240 + (rowIdx % 5) * 60}`}
                                </div>
                              )}
                            </td>
                          )}

                          {/* SDRR Rate - Only for Capital */}
                          {valueType === "capital" && (
                            <td
                              className="border-none px-0.5 py-0.5 cursor-pointer whitespace-nowrap align-middle"
                              onClick={() =>
                                setEditingCell({
                                  row: rowIdx,
                                  col: "sdrrRate",
                                })
                              }
                            >
                              {editingCell.row === rowIdx &&
                              editingCell.col === "sdrrRate" ? (
                                <input
                                  ref={cellInputRef}
                                  type="text"
                                  defaultValue={
                                    row.sdrrRate || ""
                                  }
                                  onBlur={(e) =>
                                    handleCellSave(
                                      rowIdx,
                                      "sdrrRate",
                                      e.target.value,
                                    )
                                  }
                                  onKeyDown={(e) =>
                                    handleCellKeyDown(
                                      e,
                                      rowIdx,
                                      "sdrrRate",
                                      e.target.value,
                                    )
                                  }
                                  className="bg-white rounded px-1.5 py-0.5 border-2 border-blue-500 shadow-sm text-sm w-full outline-none ring-2 ring-blue-300"
                                  style={{ minWidth: "120px" }}
                                />
                              ) : (
                                <div
                                  className={`${cellBgColor} ${textColor} rounded-lg px-3 py-1 border border-gray-300 shadow-sm ${!isSelected ? "hover:border-blue-500 hover:shadow" : ""} transition-all duration-150 cursor-pointer`}
                                >
                                  {row.sdrrRate?.includes("|")
                                    ? row.sdrrRate.split("|")[1]
                                    : row.sdrrRate || "-"}
                                </div>
                              )}
                            </td>
                          )}

                          {valueType === "rateable" && (
                            <>
                              {/* Rental Value - Auto-Calculated (Read-Only) */}
                              <td className="border-none px-0.5 py-0.5 whitespace-nowrap">
                                <div
                                  className={`bg-emerald-50 ${textColor} rounded- px-1.5 py-0.5 border border-emerald-300 shadow-sm italic text-center`}
                                >
                                  {row.yearlyRentalValue?.includes(
                                    "/",
                                  )
                                    ? row.yearlyRentalValue.split(
                                        "/",
                                      )[1]
                                    : row.yearlyRentalValue ||
                                      (
                                        (300000 +
                                          rowIdx * 50000) *
                                        ((rowIdx % 2) + 1)
                                      ).toLocaleString("en-IN")}
                                </div>
                              </td>

                              {/* Depreciation */}
                              <td
                                className="border-none px-0.5 py-0.5 cursor-pointer whitespace-nowrap"
                                onClick={() =>
                                  setEditingCell({
                                    row: rowIdx,
                                    col: "depreciation",
                                  })
                                }
                              >
                                {editingCell.row === rowIdx &&
                                editingCell.col ===
                                  "depreciation" ? (
                                  <input
                                    ref={cellInputRef}
                                    type="text"
                                    defaultValue={
                                      row.depreciation || ""
                                    }
                                    onBlur={(e) =>
                                      handleCellSave(
                                        rowIdx,
                                        "depreciation",
                                        e.target.value,
                                      )
                                    }
                                    onKeyDown={(e) =>
                                      handleCellKeyDown(
                                        e,
                                        rowIdx,
                                        "depreciation",
                                        e.target.value,
                                      )
                                    }
                                    className="bg-white rounded px-1.5 py-0.5 border-2 border-blue-500 shadow-sm text-sm w-full outline-none ring-2 ring-blue-300 text-center"
                                    style={{
                                      minWidth: "120px",
                                    }}
                                    placeholder="50/100"
                                  />
                                ) : (
                                  <div
                                    className={`${cellBgColor} ${textColor} rounded px-1.5 py-0.5 border border-gray-300 shadow-sm ${!isSelected ? "hover:border-blue-500 hover:shadow" : ""} transition-all duration-150 cursor-pointer text-center`}
                                  >
                                    {row.depreciation?.includes(
                                      "/",
                                    )
                                      ? row.depreciation.split(
                                          "/",
                                        )[1]
                                      : row.depreciation ||
                                        `${40 + (rowIdx % 4) * 10}/${(80000 + rowIdx * 20000).toLocaleString("en-IN")}`}
                                  </div>
                                )}
                              </td>

                              {/* ALV - Auto-Calculated (Read-Only) */}
                              <td className="border-none px-0.5 py-0.5 whitespace-nowrap">
                                <div
                                  className={`bg-emerald-50 ${textColor} rounded px-1.5 py-0.5 border border-emerald-300 shadow-sm italic text-center`}
                                >
                                  {row.alv?.includes("/")
                                    ? row.alv.split("/")[1]
                                    : row.alv ||
                                      (
                                        (220000 +
                                          rowIdx * 40000) *
                                        ((rowIdx % 2) + 1)
                                      ).toLocaleString("en-IN")}
                                </div>
                              </td>

                              {/* Maintenance */}
                              <td
                                className="border-none px-0.5 py-0.5 cursor-pointer whitespace-nowrap"
                                onClick={() =>
                                  setEditingCell({
                                    row: rowIdx,
                                    col: "maintenance",
                                  })
                                }
                              >
                                {editingCell.row === rowIdx &&
                                editingCell.col ===
                                  "maintenance" ? (
                                  <input
                                    ref={cellInputRef}
                                    type="text"
                                    defaultValue={
                                      row.maintenance || ""
                                    }
                                    onBlur={(e) =>
                                      handleCellSave(
                                        rowIdx,
                                        "maintenance",
                                        e.target.value,
                                      )
                                    }
                                    onKeyDown={(e) =>
                                      handleCellKeyDown(
                                        e,
                                        rowIdx,
                                        "maintenance",
                                        e.target.value,
                                      )
                                    }
                                    className="bg-white rounded px-1.5 py-0.5 border-2 border-blue-500 shadow-sm text-sm w-full outline-none ring-2 ring-blue-300 text-center"
                                    style={{
                                      minWidth: "120px",
                                    }}
                                    placeholder="25/50"
                                  />
                                ) : (
                                  <div
                                    className={`${cellBgColor} ${textColor} rounded px-1.5 py-0.5 border border-gray-300 shadow-sm ${!isSelected ? "hover:border-blue-500 hover:shadow" : ""} transition-all duration-150 cursor-pointer text-center`}
                                  >
                                    {row.maintenance?.includes(
                                      "/",
                                    )
                                      ? row.maintenance.split(
                                          "/",
                                        )[1]
                                      : row.maintenance ||
                                        `${20 + (rowIdx % 3) * 5}/${(40000 + rowIdx * 10000).toLocaleString("en-IN")}`}
                                  </div>
                                )}
                              </td>

                              {/* RV - Auto-Calculated (Read-Only) */}
                              <td className="border-none px-2 py-0.5 whitespace-nowrap">
                                <div
                                  className={`bg-amber-50 ${textColor} rounded px-3 py-1 border border-amber-300 shadow-sm italic text-center font-semibold`}
                                >
                                  {row.rv?.includes("/")
                                    ? row.rv.split("/")[1]
                                    : row.rv ||
                                      (
                                        (180000 +
                                          rowIdx * 35000) *
                                        ((rowIdx % 2) + 1)
                                      ).toLocaleString("en-IN")}
                                </div>
                              </td>
                            </>
                          )}

                          {valueType === "capital" && (
                            <>
                              {/* Base Value - Auto-Calculated (Read-Only) */}
                              <td className="border-none px-0.5 py-0.5 whitespace-nowrap">
                                <div
                                  className={`bg-emerald-50 ${textColor} rounded px-1.5 py-0.5 border border-emerald-300 shadow-sm italic text-right`}
                                >
                                  {row.baseValue
                                    ? `${parseFloat(row.baseValue.toString().replace(/,/g, "")).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`
                                    : "-"}
                                </div>
                              </td>

                              {/* Floor Factor (FF) - Highlighted */}
                              <td className="border-none px-0.5 py-0.5 whitespace-nowrap">
                                <div
                                  className={`bg-emerald-50 ${textColor} rounded px-1.5 py-0.5 border border-emerald-300 shadow-sm italic text-right`}
                                >
                                  {row.floorFactor &&
                                  row.floorFactorValue ? (
                                    <>
                                      <span className="font-bold text-[#004AAD]">
                                        {row.floorFactor}
                                      </span>
                                      <span className="text-[#777]">
                                        {" "}
                                        /{" "}
                                        {parseFloat(
                                          row.floorFactorValue
                                            .toString()
                                            .replace(/,/g, ""),
                                        ).toLocaleString(
                                          "en-IN",
                                          {
                                            maximumFractionDigits: 0,
                                          },
                                        )}
                                      </span>
                                    </>
                                  ) : (
                                    "-"
                                  )}
                                </div>
                              </td>
                            </>
                          )}

                          {valueType === "capital" && (
                            <>
                              {/* Age Factor (AF) - Highlighted */}
                              <td className="border-none px-0.5 py-0.5 whitespace-nowrap">
                                <div
                                  className={`bg-emerald-50 ${textColor} rounded px-1.5 py-0.5 border border-emerald-300 shadow-sm italic text-right`}
                                >
                                  {row.ageFactor &&
                                  row.ageValue ? (
                                    <>
                                      <span className="font-bold text-[#004AAD]">
                                        {row.ageFactor}
                                      </span>
                                      <span className="text-[#777]">
                                        {" "}
                                        /{" "}
                                        {parseFloat(
                                          row.ageValue
                                            .toString()
                                            .replace(/,/g, ""),
                                        ).toLocaleString(
                                          "en-IN",
                                          {
                                            maximumFractionDigits: 0,
                                          },
                                        )}
                                      </span>
                                    </>
                                  ) : (
                                    "-"
                                  )}
                                </div>
                              </td>

                              {/* NTB Factor - Highlighted */}
                              <td className="border-none px-0.5 py-0.5 whitespace-nowrap">
                                <div
                                  className={`bg-emerald-50 ${textColor} rounded px-1.5 py-0.5 border border-emerald-300 shadow-sm italic text-right`}
                                >
                                  {row.conTypeFactor &&
                                  row.conTypeValue ? (
                                    <>
                                      <span className="font-bold text-[#004AAD]">
                                        {row.conTypeFactor}
                                      </span>
                                      <span className="text-[#777]">
                                        {" "}
                                        /{" "}
                                        {parseFloat(
                                          row.conTypeValue
                                            .toString()
                                            .replace(/,/g, ""),
                                        ).toLocaleString(
                                          "en-IN",
                                          {
                                            maximumFractionDigits: 0,
                                          },
                                        )}
                                      </span>
                                    </>
                                  ) : (
                                    "-"
                                  )}
                                </div>
                              </td>

                              {/* Use Factor (UC) - Highlighted */}
                              <td className="border-none px-0.5 py-0.5 whitespace-nowrap">
                                <div
                                  className={`bg-emerald-50 ${textColor} rounded px-1.5 py-0.5 border border-emerald-300 shadow-sm italic text-right`}
                                >
                                  {row.useFactor &&
                                  row.useValue ? (
                                    <>
                                      <span className="font-bold text-[#004AAD]">
                                        {row.useFactor}
                                      </span>
                                      <span className="text-[#777]">
                                        {" "}
                                        /{" "}
                                        {parseFloat(
                                          row.useValue
                                            .toString()
                                            .replace(/,/g, ""),
                                        ).toLocaleString(
                                          "en-IN",
                                          {
                                            maximumFractionDigits: 0,
                                          },
                                        )}
                                      </span>
                                    </>
                                  ) : (
                                    "-"
                                  )}
                                </div>
                              </td>

                              {/* Final Capital Value - Auto-Calculated (Read-Only) */}
                              <td className="border-none px-2 py-0.5 whitespace-nowrap">
                                <div
                                  className={`bg-emerald-100 ${textColor} rounded px-1.5 py-0.5 border border-emerald-300 shadow-sm font-bold text-right`}
                                >
                                  {row.finalCapitalValue
                                    ? `${parseFloat(row.finalCapitalValue.toString().replace(/,/g, "")).toLocaleString("en-IN")}`
                                    : "-"}
                                </div>
                              </td>
                            </>
                          )}
                        </tr>
                      </ContextMenuTrigger>
                      <ContextMenuContent className="w-48">
                        <ContextMenuItem
                          onClick={() =>
                            handleMenuClick("Edit", rowIdx)
                          }
                        >
                          Edit
                        </ContextMenuItem>
                        <ContextMenuItem
                          onClick={() =>
                            handleMenuClick("New", rowIdx)
                          }
                        >
                          New
                        </ContextMenuItem>
                        <ContextMenuItem
                          onClick={() =>
                            handleMenuClick("Delete", rowIdx)
                          }
                          className="text-red-600"
                        >
                          Delete
                        </ContextMenuItem>
                        <ContextMenuItem
                          onClick={() =>
                            handleMenuClick("Copy", rowIdx)
                          }
                        >
                          Copy
                        </ContextMenuItem>
                      </ContextMenuContent>
                    </ContextMenu>

                    {/* Expandable Tax Details Row */}
                    {isExpanded && (
                      <tr
                        className={`${cellBgColor} transition-all duration-200`}
                      >
                        <td
                          colSpan={columnCount}
                          className="border-none px-0 py-0"
                        >
                          <div className="px-0.5 py-0.5">
                            <div
                              className={`${cellBgColor} rounded border border-gray-300 shadow-sm px-1.5 py-0.5 sm:px-2 md:px-2.5 lg:px-3`}
                            >
                              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-0.5 sm:gap-1 md:gap-1.5">
                                {[
                                  {
                                    label: "Property Tax",
                                    value: "₹0.00",
                                    color: "text-blue-600",
                                  },
                                  {
                                    label: "General Tax",
                                    value: "₹0.00",
                                    color: "text-indigo-600",
                                  },
                                  {
                                    label: "Water Tax",
                                    value: "₹0.00",
                                    color: "text-teal-600",
                                  },
                                  {
                                    label: "Education Cess",
                                    value: "₹0.00",
                                    color: "text-green-600",
                                  },
                                  {
                                    label: "Drainage Tax",
                                    value: "₹0.00",
                                    color: "text-amber-700",
                                  },
                                  {
                                    label: "Fire Tax",
                                    value: "₹0.00",
                                    color: "text-red-600",
                                  },
                                  {
                                    label: "Light Tax",
                                    value: "₹0.00",
                                    color: "text-yellow-600",
                                  },
                                  {
                                    label: "Cleaning Tax",
                                    value: "₹0.00",
                                    color: "text-orange-600",
                                  },
                                  {
                                    label: "Sewerage Tax",
                                    value: "₹0.00",
                                    color: "text-purple-600",
                                  },
                                  {
                                    label: "Tree Tax",
                                    value: "₹0.00",
                                    color: "text-green-800",
                                  },
                                ].map((tax, idx) => (
                                  <div
                                    key={idx}
                                    className="px-0.5 py-0 sm:px-1 md:px-1.5"
                                  >
                                    <div
                                      className="bg-white rounded px-1 py-0.5 sm:px-1.5 sm:py-1 md:px-2 md:py-1 border border-gray-300 shadow-sm text-xs sm:text-sm md:text-xs lg:text-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-0.5 sm:gap-1 text-[12px] font-normal not-italic text-[rgb(35,50,75)] text-left font-bold"
                                    >
                                      <span className={`text-left font-semibold w-full sm:w-auto ${tax.color}`}>
                                        {tax.label}
                                      </span>
                                      <span className="text-right font-bold text-slate-800 w-full sm:w-auto">
                                        {tax.value}
                                      </span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Floor Info modal */}
      <EditFloorInformation
        open={isModalOpen}
        editData={editData}
        setEditData={setEditData}
        editModal={editModal}
        setEditModal={setEditModal}
        inputRefs={inputRefs}
        handleKeyDown={() => {}}
        handleOpenSubmission={handleOpen}
        handleSave={handleSave}
        handleClose={() => setIsModalOpen(false)}
      />

      {/* Room Submission Modal */}
      <Dialog open={openModal} onOpenChange={(open) => !open && handleClose()}>
        <DialogContent className="max-w-[70%]">
          <DialogTitle className="sr-only">
            Room Submission Form
          </DialogTitle>
          <DialogDescription className="sr-only">
            Add and configure room details for area calculation
          </DialogDescription>
          <RoomSubmissionForm onClose={handleClose} />
        </DialogContent>
      </Dialog>

      {/* Room Wise Submission Modal */}
      <RoomWiseSubmission
        isOpen={isRoomModalOpen}
        onClose={() => setIsRoomModalOpen(false)}
        maxRooms={
          formData.noOfRooms
            ? parseInt(formData.noOfRooms)
            : undefined
        }
        sharedLanguage={sharedLanguage}
        onUpdate={(totalAreaSqM) => {
          // Convert sq.m to sq.ft (1 sq.m = 10.764 sq.ft)
          const totalAreaSqFt = (totalAreaSqM * 10.764).toFixed(
            2,
          );

          // Update the form data with the calculated areas
          setFormData((prev) => ({
            ...prev,
            carpetAreaSqM: totalAreaSqM.toFixed(2),
            carpetAreaSqFt: totalAreaSqFt,
          }));

          // Show success message
          Swal.fire({
            icon: "success",
            title:
              sharedLanguage === "marathi"
                ? "यशस्वी!"
                : "Success!",
            text:
              sharedLanguage === "marathi"
                ? `एकूण क्षेत्रफळ: ${totalAreaSqM.toFixed(2)} चौ.मी. (${totalAreaSqFt} चौ.फूट)`
                : `Total Area: ${totalAreaSqM.toFixed(2)} sq.m (${totalAreaSqFt} sq.ft)`,
            timer: 2000,
            showConfirmButton: false,
          });
        }}
      />

      {/* Renter Management Dialog - New Comprehensive Interface */}
      <RenterManagementDialog
        isOpen={isRenterDialogOpen}
        onClose={() => setIsRenterDialogOpen(false)}
        formData={formData}
        setFormData={setFormData}
        propertyInfo={{
          propertyName: "Sunrise Tower, Plot 156",
          floorNumber: formData.floor || "3rd Floor – Shop A3",
          zone: "Central Ward No.15",
        }}
        onRenterAdd={(renterName, annualRent) => {
          // Update the form data with the renter details
          setFormData((prev: any) => ({
            ...prev,
            renterName: renterName,
            annualRent: annualRent.toString(),
            renter: "Yes",
          }));
        }}
      />
    </div>
  );
};

export default React.memo(FloorDetails);