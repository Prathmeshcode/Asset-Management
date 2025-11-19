import React, { useEffect, useRef, useState } from "react";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "./ui/context-menu";
import EditRenterInformation from "./EditRenterInformation";

interface RenterDetailsReassessmentProps {
    filterWardNo?: string;
    filterPropertyNo?: string;
}

const RenterDetailsReassessment: React.FC<RenterDetailsReassessmentProps> = ({ 
    filterWardNo = "", 
    filterPropertyNo = "" 
}) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editData, setEditData] = useState<any>(null);
    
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
        "renterName", "floorNo", "agreementDate",
        "rentSurvey", "rentAgreement", "documentUrl", "status"
    ];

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

    const [renterDetailsData, setRenterDetailsData] = useState([
        {
            id: 1,
            wardNo: "15",
            propertyNo: "2024/1234",
            renterName: "John Smith",
            agreementDate: "2023-01-15",
            rentSurvey: "25000",
            rentAgreement: "24000",
            documentUrl: "agreement_001.pdf",
            status: "Active",
            floorNo: "3rd Floor",
        },
        {
            id: 2,
            wardNo: "15",
            propertyNo: "2024/1234",
            renterName: "Sarah Johnson",
            agreementDate: "2023-02-10",
            rentSurvey: "18000",
            rentAgreement: "17500",
            documentUrl: "agreement_002.pdf",
            status: "Active",
            floorNo: "2nd Floor",
        },
        {
            id: 3,
            wardNo: "16",
            propertyNo: "2024/5678",
            renterName: "Michael Brown",
            agreementDate: "2023-03-05",
            rentSurvey: "32000",
            rentAgreement: "31000",
            documentUrl: "agreement_003.pdf",
            status: "Expired",
            floorNo: "5th Floor",
        },
        {
            id: 4,
            wardNo: "16",
            propertyNo: "2024/1235",
            renterName: "Emily Davis",
            agreementDate: "2023-04-20",
            rentSurvey: "22000",
            rentAgreement: "21500",
            documentUrl: "agreement_004.pdf",
            status: "Active",
            floorNo: "1st Floor",
        },
        {
            id: 5,
            wardNo: "17",
            propertyNo: "2024/3456",
            renterName: "David Wilson",
            agreementDate: "2023-05-12",
            rentSurvey: "28000",
            rentAgreement: "27500",
            documentUrl: "agreement_005.pdf",
            status: "Active",
            floorNo: "4th Floor",
        },
        {
            id: 6,
            wardNo: "18",
            propertyNo: "2024/7890",
            renterName: "Jessica Martinez",
            agreementDate: "2023-06-08",
            rentSurvey: "35000",
            rentAgreement: "34000",
            documentUrl: "agreement_006.pdf",
            status: "Pending",
            floorNo: "6th Floor",
        },
        {
            id: 7,
            wardNo: "18",
            propertyNo: "2024/7890",
            renterName: "Robert Taylor",
            agreementDate: "2023-07-15",
            rentSurvey: "40000",
            rentAgreement: "39000",
            documentUrl: "agreement_007.pdf",
            status: "Active",
            floorNo: "7th Floor",
        },
    ]);
    
    // Apply filtering based on wardNo and propertyNo
    const filteredRenterData = React.useMemo(() => {
        if (!filterWardNo && !filterPropertyNo) {
            return renterDetailsData;
        }
        
        return renterDetailsData.filter((row: any) => {
            const matchesWard = !filterWardNo || row.wardNo === filterWardNo;
            const matchesProperty = !filterPropertyNo || row.propertyNo === filterPropertyNo;
            return matchesWard && matchesProperty;
        });
    }, [renterDetailsData, filterWardNo, filterPropertyNo]);

    const handleCellSave = (rowIdx: number, field: string, value: string) => {
        setRenterDetailsData((prev) =>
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
            setRenterDetailsData((prev) =>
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
            setEditData(renterDetailsData[rowIdx]);
            setIsModalOpen(true);
        } else if (option === "New") {
            setEditData({
                id: null,
                renterName: "",
                agreementDate: "",
                rentSurvey: "",
                rentAgreement: "",
                documentUrl: "",
                status: "Active",
                floorNo: "",
            });
            setIsModalOpen(true);
        } else if (option === "Delete") {
            setRenterDetailsData((prev) => prev.filter((_, idx) => idx !== rowIdx));
        }
    };

    const handleSave = () => {
        if (editData?.id) {
            setRenterDetailsData((prev) =>
                prev.map((row) => (row.id === editData.id ? editData : row))
            );
        } else {
            setRenterDetailsData((prev) => [
                ...prev,
                { ...editData, id: prev.length + 1 },
            ]);
        }
        setIsModalOpen(false);
    };

    // Sorting function
    const handleSort = (key: string) => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    // Get sorted data (now uses filtered data)
    const getSortedData = () => {
        if (!sortConfig.key) return filteredRenterData;

        const sorted = [...filteredRenterData].sort((a, b) => {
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

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
    };

    return (
        <div>
            {/* Table */}
            <div className="bg-white shadow-md rounded-md p-0 border border-cyan-200">
                <div
                    ref={scrollRef}
                    className="overflow-x-auto scrollbar-visible"
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                    style={{
                        scrollbarWidth: 'thin',
                        scrollbarColor: '#06b6d4 #f1f1f1'
                    }}
                >
                    <table className="text-sm" style={{ width: 'auto', minWidth: '100%', borderSpacing: '0' }}>
                        <thead className="bg-gradient-to-r from-cyan-600 to-blue-600">
                            <tr>
                                {[
                                    { label: "ID", key: "id" },
                                    { label: "Renter Name", key: "renterName" },
                                    { label: "Floor", key: "floorNo" },
                                    { label: "Status", key: "status" },
                                    { label: "Agreement Date", key: "agreementDate" },
                                    { label: "Monthly Rent (Survey)", key: "rentSurvey" },
                                    { label: "Monthly Rent (Agreement)", key: "rentAgreement" },
                                    { label: "Attached Document", key: "documentUrl" },
                                ].map((col) => (
                                    <th key={col.key} className="px-2 py-2 text-left whitespace-nowrap">
                                        <div 
                                            className="bg-cyan-700 hover:bg-cyan-800 text-white rounded-lg px-3 py-1 border border-cyan-500 shadow-sm cursor-pointer transition-colors flex items-center gap-2"
                                            onClick={() => handleSort(col.key)}
                                        >
                                            <span>{col.label}</span>
                                            {sortConfig.key === col.key ? (
                                                sortConfig.direction === 'asc' ? (
                                                    <ArrowUp className="w-4 h-4" />
                                                ) : (
                                                    <ArrowDown className="w-4 h-4" />
                                                )
                                            ) : (
                                                <ArrowUpDown className="w-4 h-4 opacity-40" />
                                            )}
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {sortedData.map((row, rowIdx) => {
                                // Determine cell background color based on status and alternating rows
                                const isEven = rowIdx % 2 === 0;
                                const cellBgColor = row.status === "Active" 
                                    ? (isEven ? "bg-green-50" : "bg-green-25")
                                    : row.status === "Expired"
                                    ? (isEven ? "bg-red-50" : "bg-red-25")
                                    : row.status === "Pending"
                                    ? (isEven ? "bg-amber-50" : "bg-amber-25")
                                    : (isEven ? "bg-gray-50" : "bg-white");
                                
                                return (
                                <ContextMenu key={row.id}>
                                    <ContextMenuTrigger asChild>
                                        <tr>
                                            {/* ID Column - Non-editable */}
                                            <td className="border-none px-2 py-0.5 whitespace-nowrap">
                                                <div className={`${cellBgColor} rounded-lg px-3 py-1 border border-sky-200 shadow-sm`}>
                                                    {row.id}
                                                </div>
                                            </td>

                                            {/* Renter Name */}
                                            <td
                                                className="border-none px-2 py-0.5 cursor-pointer whitespace-nowrap"
                                                onClick={() => setEditingCell({ row: rowIdx, col: "renterName" })}
                                            >
                                                {editingCell.row === rowIdx && editingCell.col === "renterName" ? (
                                                    <input
                                                        ref={cellInputRef}
                                                        type="text"
                                                        defaultValue={row.renterName}
                                                        onBlur={(e) => handleCellSave(rowIdx, "renterName", e.target.value)}
                                                        onKeyDown={(e) => handleCellKeyDown(e, rowIdx, "renterName", (e.target as HTMLInputElement).value)}
                                                        className="bg-white rounded-lg px-3 py-1 border-2 border-sky-400 shadow-sm text-sm w-full outline-none ring-2 ring-sky-200"
                                                        style={{ minWidth: '150px' }}
                                                    />
                                                ) : (
                                                    <div className={`${cellBgColor} rounded-lg px-3 py-1 border border-sky-200 shadow-sm hover:border-sky-400 transition-colors`}>
                                                        {row.renterName || "-"}
                                                    </div>
                                                )}
                                            </td>

                                            {/* Floor */}
                                            <td
                                                className="border-none px-2 py-0.5 cursor-pointer whitespace-nowrap"
                                                onClick={() => setEditingCell({ row: rowIdx, col: "floorNo" })}
                                            >
                                                {editingCell.row === rowIdx && editingCell.col === "floorNo" ? (
                                                    <input
                                                        ref={cellInputRef}
                                                        type="text"
                                                        defaultValue={row.floorNo}
                                                        onBlur={(e) => handleCellSave(rowIdx, "floorNo", e.target.value)}
                                                        onKeyDown={(e) => handleCellKeyDown(e, rowIdx, "floorNo", (e.target as HTMLInputElement).value)}
                                                        className="bg-white rounded-lg px-3 py-1 border-2 border-sky-400 shadow-sm text-sm w-full outline-none ring-2 ring-sky-200"
                                                        style={{ minWidth: '120px' }}
                                                    />
                                                ) : (
                                                    <div className={`${cellBgColor} rounded-lg px-3 py-1 border border-sky-200 shadow-sm hover:border-sky-400 transition-colors`}>
                                                        {row.floorNo || "-"}
                                                    </div>
                                                )}
                                            </td>

                                            {/* Status */}
                                            <td
                                                className="border-none px-2 py-0.5 cursor-pointer whitespace-nowrap"
                                                onClick={() => setEditingCell({ row: rowIdx, col: "status" })}
                                            >
                                                {editingCell.row === rowIdx && editingCell.col === "status" ? (
                                                    <input
                                                        ref={cellInputRef}
                                                        type="text"
                                                        defaultValue={row.status}
                                                        onBlur={(e) => handleCellSave(rowIdx, "status", e.target.value)}
                                                        onKeyDown={(e) => handleCellKeyDown(e, rowIdx, "status", (e.target as HTMLInputElement).value)}
                                                        className="bg-white rounded-lg px-3 py-1 border-2 border-sky-400 shadow-sm text-sm w-full outline-none ring-2 ring-sky-200"
                                                        style={{ minWidth: '100px' }}
                                                    />
                                                ) : (
                                                    <div className={`${cellBgColor} rounded-lg px-3 py-1 border border-sky-200 shadow-sm hover:border-sky-400 transition-colors`}>
                                                        {row.status || "-"}
                                                    </div>
                                                )}
                                            </td>

                                            {/* Agreement Date */}
                                            <td
                                                className="border-none px-2 py-0.5 cursor-pointer whitespace-nowrap"
                                                onClick={() => setEditingCell({ row: rowIdx, col: "agreementDate" })}
                                            >
                                                {editingCell.row === rowIdx && editingCell.col === "agreementDate" ? (
                                                    <input
                                                        ref={cellInputRef}
                                                        type="date"
                                                        defaultValue={row.agreementDate}
                                                        onBlur={(e) => handleCellSave(rowIdx, "agreementDate", e.target.value)}
                                                        onKeyDown={(e) => handleCellKeyDown(e, rowIdx, "agreementDate", (e.target as HTMLInputElement).value)}
                                                        className="bg-white rounded-lg px-3 py-1 border-2 border-sky-400 shadow-sm text-sm w-full outline-none ring-2 ring-sky-200"
                                                        style={{ minWidth: '150px' }}
                                                    />
                                                ) : (
                                                    <div className={`${cellBgColor} rounded-lg px-3 py-1 border border-sky-200 shadow-sm hover:border-sky-400 transition-colors`}>
                                                        {row.agreementDate ? formatDate(row.agreementDate) : "-"}
                                                    </div>
                                                )}
                                            </td>

                                            {/* Rent Survey */}
                                            <td
                                                className="border-none px-2 py-0.5 cursor-pointer whitespace-nowrap"
                                                onClick={() => setEditingCell({ row: rowIdx, col: "rentSurvey" })}
                                            >
                                                {editingCell.row === rowIdx && editingCell.col === "rentSurvey" ? (
                                                    <input
                                                        ref={cellInputRef}
                                                        type="text"
                                                        defaultValue={row.rentSurvey}
                                                        onBlur={(e) => handleCellSave(rowIdx, "rentSurvey", e.target.value)}
                                                        onKeyDown={(e) => handleCellKeyDown(e, rowIdx, "rentSurvey", (e.target as HTMLInputElement).value)}
                                                        className="bg-white rounded-lg px-3 py-1 border-2 border-sky-400 shadow-sm text-sm w-full outline-none ring-2 ring-sky-200"
                                                        style={{ minWidth: '120px' }}
                                                    />
                                                ) : (
                                                    <div className={`${cellBgColor} rounded-lg px-3 py-1 border border-sky-200 shadow-sm hover:border-sky-400 transition-colors`}>
                                                        ₹{parseInt(row.rentSurvey || "0").toLocaleString('en-IN')}
                                                    </div>
                                                )}
                                            </td>

                                            {/* Rent Agreement */}
                                            <td
                                                className="border-none px-2 py-0.5 cursor-pointer whitespace-nowrap"
                                                onClick={() => setEditingCell({ row: rowIdx, col: "rentAgreement" })}
                                            >
                                                {editingCell.row === rowIdx && editingCell.col === "rentAgreement" ? (
                                                    <input
                                                        ref={cellInputRef}
                                                        type="text"
                                                        defaultValue={row.rentAgreement}
                                                        onBlur={(e) => handleCellSave(rowIdx, "rentAgreement", e.target.value)}
                                                        onKeyDown={(e) => handleCellKeyDown(e, rowIdx, "rentAgreement", (e.target as HTMLInputElement).value)}
                                                        className="bg-white rounded-lg px-3 py-1 border-2 border-sky-400 shadow-sm text-sm w-full outline-none ring-2 ring-sky-200"
                                                        style={{ minWidth: '120px' }}
                                                    />
                                                ) : (
                                                    <div className={`${cellBgColor} rounded-lg px-3 py-1 border border-sky-200 shadow-sm hover:border-sky-400 transition-colors`}>
                                                        ₹{parseInt(row.rentAgreement || "0").toLocaleString('en-IN')}
                                                    </div>
                                                )}
                                            </td>

                                            {/* Document */}
                                            <td
                                                className="border-none px-2 py-0.5 cursor-pointer whitespace-nowrap"
                                                onClick={() => setEditingCell({ row: rowIdx, col: "documentUrl" })}
                                            >
                                                {editingCell.row === rowIdx && editingCell.col === "documentUrl" ? (
                                                    <input
                                                        ref={cellInputRef}
                                                        type="text"
                                                        defaultValue={row.documentUrl}
                                                        onBlur={(e) => handleCellSave(rowIdx, "documentUrl", e.target.value)}
                                                        onKeyDown={(e) => handleCellKeyDown(e, rowIdx, "documentUrl", (e.target as HTMLInputElement).value)}
                                                        className="bg-white rounded-lg px-3 py-1 border-2 border-sky-400 shadow-sm text-sm w-full outline-none ring-2 ring-sky-200"
                                                        style={{ minWidth: '150px' }}
                                                    />
                                                ) : (
                                                    <div className={`${cellBgColor} rounded-lg px-3 py-1 border border-sky-200 shadow-sm hover:border-sky-400 transition-colors`}>
                                                        {row.documentUrl || "-"}
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    </ContextMenuTrigger>
                                    <ContextMenuContent className="w-48">
                                        <ContextMenuItem onClick={() => handleMenuClick("Edit", rowIdx)}>
                                            Edit
                                        </ContextMenuItem>
                                        <ContextMenuItem onClick={() => handleMenuClick("New", rowIdx)}>
                                            New
                                        </ContextMenuItem>
                                        <ContextMenuItem onClick={() => handleMenuClick("Delete", rowIdx)}>
                                            Delete
                                        </ContextMenuItem>
                                        <ContextMenuItem onClick={() => handleMenuClick("Copy", rowIdx)}>
                                            Copy
                                        </ContextMenuItem>
                                    </ContextMenuContent>
                                </ContextMenu>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Edit Modal */}
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent className="max-w-2xl">
                    <DialogTitle>Edit Renter Information</DialogTitle>
                    <DialogDescription>
                        Update renter details below
                    </DialogDescription>
                    <EditRenterInformation
                        data={editData}
                        onSave={handleSave}
                        onCancel={() => setIsModalOpen(false)}
                    />
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default RenterDetailsReassessment;
