import React, { useEffect, useRef, useState } from "react";
import { Plus, ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "./ui/context-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import RoomSubmissionForm from "./RoomSubmissionForm";
import EditFloorInformation from "./EditFloorInformation";
import RoomWiseSubmission from "./RoomWiseSubmission";

// Dropdown options
const FLOOR_OPTIONS = ["Ground Floor", "1st Floor", "2nd Floor", "3rd Floor", "4th Floor", "5th Floor", "6th Floor", "7th Floor", "8th Floor", "9th Floor", "10th Floor"];
const CONSTRUCTION_TYPE_OPTIONS = ["RCC", "Load Bearing", "Steel Frame", "Wooden", "Mixed"];
const USE_OPTIONS = ["Residential", "Commercial", "Industrial", "Mixed Use"];
const SUBTYPE_OPTIONS = ["Apartment", "Office", "Shop", "Warehouse", "Restaurant", "Hotel", "Factory", "Showroom"];

const RateableFloorDetails = () => {
    const [menuRow, setMenuRow] = useState<number | null>(null);
    const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);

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
        carpetAreaSqFt: "",
        carpetAreaSqM: "",
        monthlyRent: "",
        fairRent: "",
        standardRent: "",
        rateableValue: "",
    });
    const [selectedRowId, setSelectedRowId] = useState<number | null>(null);

    // Inline editing
    const [editingCell, setEditingCell] = useState<{ row: number | null; col: string | null }>({ row: null, col: null });
    const cellInputRef = useRef<HTMLInputElement>(null);

    // Sorting state
    const [sortConfig, setSortConfig] = useState<{ key: string | null; direction: 'asc' | 'desc' | null }>({
        key: null,
        direction: null,
    });

    // Define editable fields in order for navigation (excluding ID)
    const editableFields = [
        "floor", "constructionYear", "assessmentYear",
        "constructionType", "natureTypeBuilding", "subtype",
        "carpetAreaSqFt", "carpetAreaSqM",
        "builtUpAreaSqFt", "builtUpAreaSqM",
        "monthlyRent", "fairRent", "standardRent", "rateableValue"
    ];

    // Room submission modal
    const [openModal, setOpenModal] = useState(false);
    const handleOpen = () => setOpenModal(true);
    const handleClose = () => setOpenModal(false);

    // auto scroll
    const scrollRef = useRef<HTMLDivElement>(null);
    const [paused, setPaused] = useState(false);
    useEffect(() => {
        let rafId: number;
        let dir = 1;
        const speed = 0.6;
        const step = () => {
            const el = scrollRef.current;
            if (el && !paused) {
                const max = el.scrollWidth - el.clientWidth;
                el.scrollLeft += dir * speed;
                if (el.scrollLeft <= 0) dir = 1;
                if (el.scrollLeft >= max) dir = -1;
            }
            rafId = requestAnimationFrame(step);
        };
        rafId = requestAnimationFrame(step);
        return () => cancelAnimationFrame(rafId);
    }, [paused]);



    // ✅ Dataset with sample records for Rateable Value
    const [floorDetailsData, setFloorDetailsData] = useState([
        {
            id: 1,
            floor: "Ground Floor",
            constructionYear: 2012,
            assessmentYear: 2023,
            constructionType: "RCC",
            natureTypeBuilding: "Residential",
            subtype: "Apartment",
            carpetAreaSqFt: "1200.00",
            carpetAreaSqM: "111.48",
            builtUpAreaSqFt: "1450.00",
            builtUpAreaSqM: "134.71",
            monthlyRent: "25,000",
            fairRent: "30,000",
            standardRent: "28,000",
            rateableValue: "3,36,000",
        },
        {
            id: 2,
            floor: "First Floor",
            constructionYear: 2012,
            assessmentYear: 2023,
            constructionType: "RCC",
            natureTypeBuilding: "Residential",
            subtype: "Apartment",
            carpetAreaSqFt: "950.00",
            carpetAreaSqM: "88.26",
            builtUpAreaSqFt: "1140.00",
            builtUpAreaSqM: "105.91",
            monthlyRent: "20,000",
            fairRent: "24,000",
            standardRent: "22,000",
            rateableValue: "2,64,000",
        },
        {
            id: 3,
            floor: "Second Floor",
            constructionYear: 2013,
            assessmentYear: 2023,
            constructionType: "RCC",
            natureTypeBuilding: "Commercial",
            subtype: "Shop",
            carpetAreaSqFt: "650.00",
            carpetAreaSqM: "60.39",
            builtUpAreaSqFt: "780.00",
            builtUpAreaSqM: "72.46",
            monthlyRent: "35,000",
            fairRent: "40,000",
            standardRent: "38,000",
            rateableValue: "4,56,000",
        },
        {
            id: 4,
            floor: "Third Floor",
            constructionYear: 2014,
            assessmentYear: 2023,
            constructionType: "RCC",
            natureTypeBuilding: "Residential",
            subtype: "Apartment",
            carpetAreaSqFt: "850.00",
            carpetAreaSqM: "78.97",
            builtUpAreaSqFt: "1020.00",
            builtUpAreaSqM: "94.76",
            monthlyRent: "18,000",
            fairRent: "21,000",
            standardRent: "19,500",
            rateableValue: "2,34,000",
        },
        {
            id: 5,
            floor: "Fourth Floor",
            constructionYear: 2015,
            assessmentYear: 2023,
            constructionType: "RCC",
            natureTypeBuilding: "Residential",
            subtype: "Apartment",
            carpetAreaSqFt: "750.00",
            carpetAreaSqM: "69.68",
            builtUpAreaSqFt: "900.00",
            builtUpAreaSqM: "83.61",
            monthlyRent: "22,000",
            fairRent: "26,000",
            standardRent: "24,000",
            rateableValue: "2,88,000",
        },
        {
            id: 6,
            floor: "Fifth Floor",
            constructionYear: 2016,
            assessmentYear: 2023,
            constructionType: "RCC",
            natureTypeBuilding: "Commercial",
            subtype: "Office",
            carpetAreaSqFt: "1100.00",
            carpetAreaSqM: "102.19",
            builtUpAreaSqFt: "1320.00",
            builtUpAreaSqM: "122.63",
            monthlyRent: "45,000",
            fairRent: "50,000",
            standardRent: "48,000",
            rateableValue: "5,76,000",
        },
    ]);

    const handleCellSave = (rowIdx: number, field: string, value: string) => {
        setFloorDetailsData((prev) =>
            prev.map((row, idx) => (idx === rowIdx ? { ...row, [field]: value } : row))
        );
        setEditingCell({ row: null, col: null });
    };

    const moveToNextCell = (rowIdx: number, currentField: string) => {
        const currentIndex = editableFields.indexOf(currentField);
        if (currentIndex < editableFields.length - 1) {
            const nextField = editableFields[currentIndex + 1];
            setEditingCell({ row: rowIdx, col: nextField });
        } else {
            // Last column, exit edit mode
            setEditingCell({ row: null, col: null });
        }
    };

    const handleCellKeyDown = (e: React.KeyboardEvent, rowIdx: number, field: string, value: string) => {
        if (e.key === "Enter") {
            e.preventDefault();
            // Save current value
            setFloorDetailsData((prev) =>
                prev.map((row, idx) => (idx === rowIdx ? { ...row, [field]: value } : row))
            );
            // Move to next cell
            moveToNextCell(rowIdx, field);
        } else if (e.key === "Escape") {
            e.preventDefault();
            // Cancel editing without saving
            setEditingCell({ row: null, col: null });
        }
    };

    // Focus the input when editing cell changes
    useEffect(() => {
        if (cellInputRef.current) {
            cellInputRef.current.focus();
            cellInputRef.current.select();
        }
    }, [editingCell]);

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
            });
            setIsModalOpen(true);
        } else if (option === "Delete") {
            setFloorDetailsData((prev) => prev.filter((_, idx) => idx !== rowIdx));
        }
    };

    const handleSave = () => {
        if (editData?.id) {
            setFloorDetailsData((prev) =>
                prev.map((row) => (row.id === editData.id ? editData : row))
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
        setFormData(prev => ({ ...prev, [field]: value }));
        
        // Auto-calculate area conversion
        if (field === "carpetAreaSqFt") {
            const sqM = (parseFloat(value) * 0.092903).toFixed(2);
            setFormData(prev => ({ ...prev, carpetAreaSqM: isNaN(parseFloat(sqM)) ? "" : sqM }));
        } else if (field === "carpetAreaSqM") {
            const sqFt = (parseFloat(value) / 0.092903).toFixed(2);
            setFormData(prev => ({ ...prev, carpetAreaSqFt: isNaN(parseFloat(sqFt)) ? "" : sqFt }));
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
                            constructionYear: formData.constructionYear ? parseInt(formData.constructionYear) : row.constructionYear,
                            assessmentYear: formData.assessmentYear ? parseInt(formData.assessmentYear) : row.assessmentYear,
                            constructionType: formData.constructionType || row.constructionType,
                            natureTypeBuilding: formData.natureTypeBuilding || row.natureTypeBuilding,
                            subtype: formData.subtype || row.subtype,
                            carpetAreaSqFt: formData.carpetAreaSqFt || row.carpetAreaSqFt,
                            carpetAreaSqM: formData.carpetAreaSqM || row.carpetAreaSqM,
                            monthlyRent: formData.monthlyRent || row.monthlyRent,
                            fairRent: formData.fairRent || row.fairRent,
                            standardRent: formData.standardRent || row.standardRent,
                            rateableValue: formData.rateableValue || row.rateableValue,
                        }
                        : row
                )
            );
        } else {
            // Add new row
            const newId = floorDetailsData.length > 0 ? Math.max(...floorDetailsData.map(d => d.id)) + 1 : 1;
            setFloorDetailsData((prev) => [
                ...prev,
                {
                    id: newId,
                    floor: formData.floor,
                    constructionYear: formData.constructionYear ? parseInt(formData.constructionYear) : 2023,
                    assessmentYear: formData.assessmentYear ? parseInt(formData.assessmentYear) : 2023,
                    constructionType: formData.constructionType || "RCC",
                    natureTypeBuilding: formData.natureTypeBuilding || "Residential",
                    subtype: formData.subtype || "",
                    carpetAreaSqFt: formData.carpetAreaSqFt || "0.00",
                    carpetAreaSqM: formData.carpetAreaSqM || "0.00",
                    builtUpAreaSqFt: "0.00",
                    builtUpAreaSqM: "0.00",
                    monthlyRent: formData.monthlyRent || "0",
                    fairRent: formData.fairRent || "0",
                    standardRent: formData.standardRent || "0",
                    rateableValue: formData.rateableValue || "0",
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
            carpetAreaSqFt: "",
            carpetAreaSqM: "",
            monthlyRent: "",
            fairRent: "",
            standardRent: "",
            rateableValue: "",
        });
        setSelectedRowId(null);
    };

    // Handle row click to populate form
    const handleRowClick = (row: any) => {
        setFormData({
            id: row.id.toString(),
            floor: row.floor,
            constructionYear: row.constructionYear.toString(),
            assessmentYear: row.assessmentYear.toString(),
            constructionType: row.constructionType,
            natureTypeBuilding: row.natureTypeBuilding,
            subtype: row.subtype,
            carpetAreaSqFt: row.carpetAreaSqFt,
            carpetAreaSqM: row.carpetAreaSqM,
            monthlyRent: row.monthlyRent || "",
            fairRent: row.fairRent || "",
            standardRent: row.standardRent || "",
            rateableValue: row.rateableValue || "",
        });
        setSelectedRowId(row.id);
    };

    // Sorting function
    const handleSort = (key: string) => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    // Get sorted data
    const getSortedData = () => {
        if (!sortConfig.key) return floorDetailsData;

        const sorted = [...floorDetailsData].sort((a, b) => {
            const aVal = a[sortConfig.key as keyof typeof a];
            const bVal = b[sortConfig.key as keyof typeof b];

            // Handle numeric values
            if (typeof aVal === 'number' && typeof bVal === 'number') {
                return sortConfig.direction === 'asc' ? aVal - bVal : bVal - aVal;
            }

            // Handle string values
            const aStr = String(aVal || '').toLowerCase();
            const bStr = String(bVal || '').toLowerCase();

            if (aStr < bStr) return sortConfig.direction === 'asc' ? -1 : 1;
            if (aStr > bStr) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });

        return sorted;
    };

    const sortedData = getSortedData();

    // Get text color based on use type
    const getRowTextColor = (use: string) => {
        if (use === "Residential") return "text-green-700";
        if (use === "Commercial") return "text-blue-700";
        return "text-gray-900";
    };

    return (
        <div className="space-y-3">
            {/* Top Input Row */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 shadow-sm rounded-lg border border-blue-200 p-3">
                <div className="flex items-end gap-2">
                    <div className="flex-none" style={{ width: '120px' }}>
                        <label className="block text-xs text-blue-800 mb-1 h-4">ID</label>
                        <input
                            type="text"
                            value={formData.id}
                            disabled
                            className="w-full h-8 px-2 border border-blue-200 rounded text-sm bg-blue-50 text-gray-500"
                            placeholder=""
                        />
                    </div>
                    <div className="flex-none" style={{ width: '120px' }}>
                        <label className="block text-xs text-blue-800 mb-1 h-4">Floor</label>
                        <Select
                            value={formData.floor}
                            onValueChange={(value) => handleFormChange("floor", value)}
                        >
                            <SelectTrigger className="w-full h-8 px-2 border border-blue-300 rounded text-sm bg-white hover:border-blue-400 transition-colors">
                                <SelectValue placeholder="Select" />
                            </SelectTrigger>
                            <SelectContent>
                                {FLOOR_OPTIONS.map((option) => (
                                    <SelectItem key={option} value={option}>{option}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="flex-none" style={{ width: '120px' }}>
                        <label className="block text-xs text-blue-800 mb-1 h-4">Const. Year</label>
                        <input
                            type="text"
                            value={formData.constructionYear}
                            onChange={(e) => handleFormChange("constructionYear", e.target.value)}
                            className="w-full h-8 px-2 border border-blue-300 rounded text-sm bg-white hover:border-blue-400 transition-colors focus:ring-2 focus:ring-blue-200 outline-none"
                            placeholder=""
                        />
                    </div>
                    <div className="flex-none" style={{ width: '120px' }}>
                        <label className="block text-xs text-blue-800 mb-1 h-4">Assess. Year</label>
                        <input
                            type="text"
                            value={formData.assessmentYear}
                            onChange={(e) => handleFormChange("assessmentYear", e.target.value)}
                            className="w-full h-8 px-2 border border-blue-300 rounded text-sm bg-white hover:border-blue-400 transition-colors focus:ring-2 focus:ring-blue-200 outline-none"
                            placeholder=""
                        />
                    </div>
                    <div className="flex-none" style={{ width: '120px' }}>
                        <label className="block text-xs text-blue-800 mb-1 h-4">Const. Type</label>
                        <Select
                            value={formData.constructionType}
                            onValueChange={(value) => handleFormChange("constructionType", value)}
                        >
                            <SelectTrigger className="w-full h-8 px-2 border border-blue-300 rounded text-sm bg-white hover:border-blue-400 transition-colors">
                                <SelectValue placeholder="Select" />
                            </SelectTrigger>
                            <SelectContent>
                                {CONSTRUCTION_TYPE_OPTIONS.map((option) => (
                                    <SelectItem key={option} value={option}>{option}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="flex-none" style={{ width: '120px' }}>
                        <label className="block text-xs text-blue-800 mb-1 h-4">Use</label>
                        <Select
                            value={formData.natureTypeBuilding}
                            onValueChange={(value) => handleFormChange("natureTypeBuilding", value)}
                        >
                            <SelectTrigger className="w-full h-8 px-2 border border-blue-300 rounded text-sm bg-white hover:border-blue-400 transition-colors">
                                <SelectValue placeholder="Select" />
                            </SelectTrigger>
                            <SelectContent>
                                {USE_OPTIONS.map((option) => (
                                    <SelectItem key={option} value={option}>{option}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="flex-none" style={{ width: '120px' }}>
                        <label className="block text-xs text-blue-800 mb-1 h-4">Sub Type</label>
                        <Select
                            value={formData.subtype}
                            onValueChange={(value) => handleFormChange("subtype", value)}
                        >
                            <SelectTrigger className="w-full h-8 px-2 border border-blue-300 rounded text-sm bg-white hover:border-blue-400 transition-colors">
                                <SelectValue placeholder="Select" />
                            </SelectTrigger>
                            <SelectContent>
                                {SUBTYPE_OPTIONS.map((option) => (
                                    <SelectItem key={option} value={option}>{option}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="flex-none" style={{ width: '120px' }}>
                        <label className="block text-xs text-blue-800 mb-1 h-4">Area</label>
                        <div className="relative">
                            <input
                                type="text"
                                value={formData.carpetAreaSqFt ? `${formData.carpetAreaSqFt}/${formData.carpetAreaSqM}` : ""}
                                onClick={() => setIsRoomModalOpen(true)}
                                readOnly
                                className="w-full h-8 px-2 border border-blue-300 rounded text-sm cursor-pointer bg-white hover:bg-blue-50 hover:border-blue-400 transition-colors"
                                placeholder="Add rooms"
                            />
                        </div>
                    </div>
                    <Button
                        onClick={handleAddToList}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 h-8 shadow-sm rounded"
                    >
                        Add
                    </Button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white shadow-md rounded-md p-0 border border-gray-300">
                <div
                    ref={scrollRef}
                    className="overflow-x-auto scrollbar-visible"
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                >
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-slate-600">
                                <th className="px-3 py-2 text-left text-xs text-white border-r border-slate-500 cursor-pointer hover:bg-slate-700" onClick={() => handleSort("id")}>
                                    <div className="flex items-center justify-between">
                                        <span>ID</span>
                                        {sortConfig.key === "id" ? (
                                            sortConfig.direction === "asc" ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />
                                        ) : (
                                            <ArrowUpDown className="h-3 w-3" />
                                        )}
                                    </div>
                                </th>
                                <th className="px-3 py-2 text-left text-xs text-white border-r border-slate-500 cursor-pointer hover:bg-slate-700" onClick={() => handleSort("floor")}>
                                    <div className="flex items-center justify-between">
                                        <span>Floor</span>
                                        {sortConfig.key === "floor" ? (
                                            sortConfig.direction === "asc" ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />
                                        ) : (
                                            <ArrowUpDown className="h-3 w-3" />
                                        )}
                                    </div>
                                </th>
                                <th className="px-3 py-2 text-left text-xs text-white border-r border-slate-500">Con Year</th>
                                <th className="px-3 py-2 text-left text-xs text-white border-r border-slate-500">Asst Year</th>
                                <th className="px-3 py-2 text-left text-xs text-white border-r border-slate-500">Con Type</th>
                                <th className="px-3 py-2 text-left text-xs text-white border-r border-slate-500">Use</th>
                                <th className="px-3 py-2 text-left text-xs text-white border-r border-slate-500">Sub Type Of Use</th>
                                <th className="px-3 py-2 text-left text-xs text-white border-r border-slate-500">Carpet Area (sqft)</th>
                                <th className="px-3 py-2 text-left text-xs text-white border-r border-slate-500">Carpet Area (sqm)</th>
                                <th className="px-3 py-2 text-left text-xs text-white border-r border-slate-500">Built-Up Area (sqft)</th>
                                <th className="px-3 py-2 text-left text-xs text-white border-r border-slate-500">Built-Up Area (sqm)</th>
                                <th className="px-3 py-2 text-left text-xs text-white border-r border-slate-500">Monthly Rent</th>
                                <th className="px-3 py-2 text-left text-xs text-white border-r border-slate-500">Fair Rent</th>
                                <th className="px-3 py-2 text-left text-xs text-white border-r border-slate-500">Standard Rent</th>
                                <th className="px-3 py-2 text-left text-xs text-white">Rateable Value</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedData.map((row, rowIdx) => {
                                const isSelected = selectedRowId === row.id;
                                const rowColor = getRowTextColor(row.natureTypeBuilding);
                                return (
                                    <ContextMenu key={row.id}>
                                        <ContextMenuTrigger asChild>
                                            <tr
                                                className={`${rowIdx % 2 === 0 ? "bg-gray-50" : "bg-white"} ${isSelected ? "ring-2 ring-blue-500" : ""} hover:bg-blue-50 cursor-pointer ${rowColor}`}
                                                onClick={() => handleRowClick(row)}
                                            >
                                                <td className="px-3 py-2 text-xs border-r border-gray-200">{row.id}</td>
                                                <td className="px-3 py-2 text-xs border-r border-gray-200">{row.floor}</td>
                                                <td className="px-3 py-2 text-xs border-r border-gray-200">{row.constructionYear}</td>
                                                <td className="px-3 py-2 text-xs border-r border-gray-200">{row.assessmentYear}</td>
                                                <td className="px-3 py-2 text-xs border-r border-gray-200">{row.constructionType}</td>
                                                <td className="px-3 py-2 text-xs border-r border-gray-200">{row.natureTypeBuilding}</td>
                                                <td className="px-3 py-2 text-xs border-r border-gray-200">{row.subtype}</td>
                                                <td className="px-3 py-2 text-xs border-r border-gray-200">{row.carpetAreaSqFt}</td>
                                                <td className="px-3 py-2 text-xs border-r border-gray-200">{row.carpetAreaSqM}</td>
                                                <td className="px-3 py-2 text-xs border-r border-gray-200">{row.builtUpAreaSqFt}</td>
                                                <td className="px-3 py-2 text-xs border-r border-gray-200">{row.builtUpAreaSqM}</td>
                                                <td className="px-3 py-2 text-xs border-r border-gray-200">{row.monthlyRent}</td>
                                                <td className="px-3 py-2 text-xs border-r border-gray-200">{row.fairRent}</td>
                                                <td className="px-3 py-2 text-xs border-r border-gray-200">{row.standardRent}</td>
                                                <td className="px-3 py-2 text-xs">{row.rateableValue}</td>
                                            </tr>
                                        </ContextMenuTrigger>
                                        <ContextMenuContent>
                                            <ContextMenuItem onClick={() => handleMenuClick("Edit", rowIdx)}>Edit</ContextMenuItem>
                                            <ContextMenuItem onClick={() => handleMenuClick("New", rowIdx)}>New</ContextMenuItem>
                                            <ContextMenuItem onClick={() => handleMenuClick("Delete", rowIdx)}>Delete</ContextMenuItem>
                                            <ContextMenuItem onClick={() => handleMenuClick("Copy", rowIdx)}>Copy</ContextMenuItem>
                                        </ContextMenuContent>
                                    </ContextMenu>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Room Modal */}
            <Dialog open={isRoomModalOpen} onOpenChange={setIsRoomModalOpen}>
                <DialogContent className="max-w-4xl">
                    <DialogTitle className="sr-only">Room Submission Form</DialogTitle>
                    <DialogDescription className="sr-only">Add and configure room details for area calculation</DialogDescription>
                    <RoomSubmissionForm
                        onClose={() => setIsRoomModalOpen(false)}
                        onSubmit={(data) => {
                            handleFormChange("carpetAreaSqFt", data.totalSqFt);
                            handleFormChange("carpetAreaSqM", data.totalSqM);
                            setIsRoomModalOpen(false);
                        }}
                    />
                </DialogContent>
            </Dialog>

            {/* Edit Modal */}
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
                    <DialogTitle className="sr-only">Edit Floor Information</DialogTitle>
                    <DialogDescription className="sr-only">Edit detailed floor information and measurements</DialogDescription>
                    <EditFloorInformation
                        data={editData}
                        onClose={() => setIsModalOpen(false)}
                        onSave={handleSave}
                        onChange={setEditData}
                    />
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default RateableFloorDetails;
