import React, { useState, useEffect, useRef } from "react";
import { ArrowUpDown, ArrowUp, ArrowDown, ExternalLink } from "lucide-react";

interface CommercialDetailsTableProps {
    filterLimit?: number | null;
    searchTerm?: string;
    isExpanded?: boolean;
    onRowClick?: (propertyData: any, index: number) => void;
    viewType?: "rateable" | "capital" | "dualmethod";
}

const CommercialDetailsTable = ({
    filterLimit,
    searchTerm = "",
    isExpanded = true,
    onRowClick,
    viewType = "rateable",
}: CommercialDetailsTableProps) => {
    const [sortConfig, setSortConfig] = useState<{ key: string | null; direction: 'asc' | 'desc' | null }>({
        key: null,
        direction: null,
    });

    // Auto scroll animation refs and state
    const scrollRef = useRef<HTMLDivElement>(null);
    const [paused, setPaused] = useState(false); // Start with animation running
    const containerRef = useRef<HTMLDivElement>(null);

    // Intersection Observer for auto-scroll optimization
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    setPaused(!entry.isIntersecting);
                });
            },
            { threshold: 0.1 }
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
    
    // Auto-scroll animation logic
    useEffect(() => {
        if (paused) return;
        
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

    const tableData = [
        {
            partitionNo: "CP001",
            oldPropertyNo: "OLD-A-101",
            wingName: "A",
            shopNo: "101",
            ownerName: "Ramesh Kumar",
            occupierName: "Ramesh Kumar",
            shopName: "Kumar Electronics",
            rent: "Self",
            description: "Electronics Shop",
            type: "Commercial",
            floor: "G",
            assessmentYear: "2023",
            surveyConstructionYear: "2015",
            constructionType: "RCC",
            toiletCount: "1",
            carpetArea: "450 / 418",
            builtupArea: "550 / 511",
            oldConstructionArea: "450",
            oldRV: "24500",
            newRV: "25750",
            oldTax: "5100",
            newTax: "5334",
            capitalValue: "1250000",
            totalTaxCV: "18750",
            mobileNo: "9876543210",
            emailId: "ramesh@gmail.com",
            ocDate: "15/03/2015"
        },
        {
            partitionNo: "CP002",
            oldPropertyNo: "OLD-A-102",
            wingName: "A",
            shopNo: "102",
            ownerName: "Suresh Patel",
            occupierName: "Vijay Traders",
            shopName: "Vijay General Store",
            rent: "12000",
            description: "General Store",
            type: "Commercial",
            floor: "G",
            assessmentYear: "2023",
            surveyConstructionYear: "2015",
            constructionType: "RCC",
            toiletCount: "1",
            carpetArea: "650 / 604",
            builtupArea: "800 / 743",
            oldConstructionArea: "650",
            oldRV: "37200",
            newRV: "38600",
            oldTax: "7692",
            newTax: "7999",
            capitalValue: "1800000",
            totalTaxCV: "27000",
            mobileNo: "9876543211",
            emailId: "suresh@gmail.com",
            ocDate: "15/03/2015"
        },
        {
            partitionNo: "CP003",
            oldPropertyNo: "OLD-B-201",
            wingName: "B",
            shopNo: "201",
            ownerName: "Mahesh Shah",
            occupierName: "Mahesh Shah",
            shopName: "Shah Cloth Store",
            rent: "Self",
            description: "Textile Shop",
            type: "Commercial",
            floor: "1",
            assessmentYear: "2023",
            surveyConstructionYear: "2016",
            constructionType: "RCC",
            toiletCount: "1",
            carpetArea: "500 / 464",
            builtupArea: "625 / 581",
            oldConstructionArea: "500",
            oldRV: "29500",
            newRV: "30125",
            oldTax: "6111",
            newTax: "6241",
            capitalValue: "1450000",
            totalTaxCV: "21750",
            mobileNo: "9876543212",
            emailId: "mahesh@gmail.com",
            ocDate: "20/05/2016"
        },
        {
            partitionNo: "CP004",
            oldPropertyNo: "OLD-B-202",
            wingName: "B",
            shopNo: "202",
            ownerName: "Rajesh Gupta",
            occupierName: "Food Paradise",
            shopName: "Food Paradise Restaurant",
            rent: "25000",
            description: "Restaurant",
            type: "Commercial",
            floor: "1",
            assessmentYear: "2023",
            surveyConstructionYear: "2016",
            constructionType: "RCC",
            toiletCount: "2",
            carpetArea: "850 / 790",
            builtupArea: "1050 / 976",
            oldConstructionArea: "850",
            oldRV: "49000",
            newRV: "50750",
            oldTax: "10140",
            newTax: "10516",
            capitalValue: "2450000",
            totalTaxCV: "36750",
            mobileNo: "9876543213",
            emailId: "rajesh@gmail.com",
            ocDate: "20/05/2016"
        },
        {
            partitionNo: "CP005",
            oldPropertyNo: "OLD-C-301",
            wingName: "C",
            shopNo: "301",
            ownerName: "Amit Sharma",
            occupierName: "Amit Sharma",
            shopName: "Sharma Showroom",
            rent: "Self",
            description: "Car Showroom",
            type: "Commercial",
            floor: "2",
            assessmentYear: "2023",
            surveyConstructionYear: "2017",
            constructionType: "RCC",
            toiletCount: "2",
            carpetArea: "1200 / 1115",
            builtupArea: "1500 / 1394",
            oldConstructionArea: "1200",
            oldRV: "70000",
            newRV: "72500",
            oldTax: "14490",
            newTax: "15025",
            capitalValue: "3500000",
            totalTaxCV: "52500",
            mobileNo: "9876543214",
            emailId: "amit@gmail.com",
            ocDate: "10/08/2017"
        },
        {
            partitionNo: "CP006",
            oldPropertyNo: "OLD-C-302",
            wingName: "C",
            shopNo: "302",
            ownerName: "Priya Desai",
            occupierName: "Tech Solutions",
            shopName: "Tech Solutions Office",
            rent: "18000",
            description: "IT Office",
            type: "Commercial",
            floor: "2",
            assessmentYear: "2023",
            surveyConstructionYear: "2017",
            constructionType: "RCC",
            toiletCount: "2",
            carpetArea: "700 / 651",
            builtupArea: "875 / 813",
            oldConstructionArea: "700",
            oldRV: "40800",
            newRV: "42250",
            oldTax: "8445",
            newTax: "8755",
            capitalValue: "2050000",
            totalTaxCV: "30750",
            mobileNo: "9876543215",
            emailId: "priya@gmail.com",
            ocDate: "10/08/2017"
        },
        {
            partitionNo: "CP007",
            oldPropertyNo: "OLD-D-401",
            wingName: "D",
            shopNo: "401",
            ownerName: "Sanjay Verma",
            occupierName: "Sanjay Verma",
            shopName: "Verma Medical Store",
            rent: "Self",
            description: "Pharmacy",
            type: "Commercial",
            floor: "3",
            assessmentYear: "2023",
            surveyConstructionYear: "2018",
            constructionType: "RCC",
            toiletCount: "1",
            carpetArea: "400 / 372",
            builtupArea: "500 / 465",
            oldConstructionArea: "400",
            oldRV: "23200",
            newRV: "24000",
            oldTax: "4802",
            newTax: "4972",
            capitalValue: "1150000",
            totalTaxCV: "17250",
            mobileNo: "9876543216",
            emailId: "sanjay@gmail.com",
            ocDate: "12/11/2018"
        },
        {
            partitionNo: "CP008",
            oldPropertyNo: "OLD-D-402",
            wingName: "D",
            shopNo: "402",
            ownerName: "Dr. Neha Joshi",
            occupierName: "Dr. Neha Joshi",
            shopName: "Joshi Dental Clinic",
            rent: "Self",
            description: "Dental Clinic",
            type: "Commercial",
            floor: "3",
            assessmentYear: "2023",
            surveyConstructionYear: "2018",
            constructionType: "RCC",
            toiletCount: "2",
            carpetArea: "750 / 697",
            builtupArea: "938 / 871",
            oldConstructionArea: "750",
            oldRV: "43800",
            newRV: "45350",
            oldTax: "9066",
            newTax: "9397",
            capitalValue: "2200000",
            totalTaxCV: "33000",
            mobileNo: "9876543217",
            emailId: "neha@gmail.com",
            ocDate: "12/11/2018"
        },
    ];

    // Filter data based on search term
    const filteredData = tableData.filter(row =>
        Object.values(row).some(value =>
            value.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    // Sort data
    const getSortedData = () => {
        if (!sortConfig.key) return filteredData;

        const sorted = [...filteredData].sort((a, b) => {
            const aVal = a[sortConfig.key as keyof typeof a];
            const bVal = b[sortConfig.key as keyof typeof b];

            // Handle numeric values
            const aNum = parseFloat(aVal?.toString().replace(/[^0-9.-]/g, '') || '0');
            const bNum = parseFloat(bVal?.toString().replace(/[^0-9.-]/g, '') || '0');

            if (!isNaN(aNum) && !isNaN(bNum)) {
                return sortConfig.direction === 'asc' ? aNum - bNum : bNum - aNum;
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

    // Apply filter limit
    let limitedData = sortedData;
    if (filterLimit !== null && filterLimit !== undefined) {
        limitedData = sortedData.slice(0, filterLimit);
    }

    // Show only first 4 rows when collapsed
    const displayedData = isExpanded ? limitedData : limitedData.slice(0, 4);

    // Sorting function
    const handleSort = (key: string) => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    // Define columns based on viewType
    const getDualMethodColumns = () => [
        { label: "Partition No.", key: "partitionNo" },
        { label: "Old Property No.", key: "oldPropertyNo" },
        { label: "Wing", key: "wingName" },
        { label: "Shop No.", key: "shopNo" },
        { label: "Owner Name", key: "ownerName" },
        { label: "Occupier Name", key: "occupierName" },
        { label: "Shop Name", key: "shopName" },
        { label: "Rent", key: "rent" },
        { label: "Description", key: "description" },
        { label: "Type", key: "type" },
        { label: "Floor", key: "floor" },
        { label: "Assessment Year", key: "assessmentYear" },
        { label: "Survey Con Year", key: "surveyConstructionYear" },
        { label: "Con Type", key: "constructionType" },
        { label: "Toilet Count", key: "toiletCount" },
        { label: "Carpet A (sqFt/sqMtr)", key: "carpetArea" },
        { label: "Builtup A (sqFt/sqMtr)", key: "builtupArea" },
        { label: "Old Con Area", key: "oldConstructionArea" },
        { label: "Old RV", key: "oldRV" },
        { label: "Old Tax", key: "oldTax" },
        { label: "New RV", key: "newRV" },
        { label: "New Tax(RV)", key: "newTax" },
        { label: "Capital value", key: "capitalValue" },
        { label: "Total Tax(CV)", key: "totalTaxCV" },
        { label: "Mobile No.", key: "mobileNo" },
        { label: "Email ID", key: "emailId" },
        { label: "OC Date", key: "ocDate" },
    ];

    const getRateableCapitalColumns = () => [
        { label: "Partition No.", key: "partitionNo" },
        { label: "Old Property No.", key: "oldPropertyNo" },
        { label: "Wing", key: "wingName" },
        { label: "Shop No.", key: "shopNo" },
        { label: "Owner Name", key: "ownerName" },
        { label: "Occupier Name", key: "occupierName" },
        { label: "Shop Name", key: "shopName" },
        { label: "Rent", key: "rent" },
        { label: "Description", key: "description" },
        { label: "Type", key: "type" },
        { label: "Floor", key: "floor" },
        { label: "Assessment Year", key: "assessmentYear" },
        { label: "Survey Con Year", key: "surveyConstructionYear" },
        { label: "Con Type", key: "constructionType" },
        { label: "Toilet Count", key: "toiletCount" },
        { label: "Carpet A (sqFt/sqMtr)", key: "carpetArea" },
        { label: "Builtup A (sqFt/sqMtr)", key: "builtupArea" },
        { label: "Old Con Area", key: "oldConstructionArea" },
        { label: "Old RV (CV)", key: "oldRV" },
        { label: "New RV (CV)", key: "newRV" },
        { label: "Old Tax", key: "oldTax" },
        { label: "New Tax", key: "newTax" },
        { label: "Mobile No.", key: "mobileNo" },
        { label: "Email ID", key: "emailId" },
        { label: "OC Date", key: "ocDate" },
    ];

    const columns = viewType === "dualmethod" ? getDualMethodColumns() : getRateableCapitalColumns();

    return (
        <div ref={containerRef} className="bg-white shadow-sm rounded border border-gray-300">
            <div 
                ref={scrollRef}
                className="overflow-x-auto scrollbar-visible"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                style={{
                    scrollbarWidth: 'thin',
                    scrollbarColor: '#888 #f1f1f1'
                }}
            >
                <div className={isExpanded ? "max-h-[280px] overflow-y-auto scrollbar-visible" : ""}>
                    <table className="text-xs w-full border-collapse">
                        <thead style={{ backgroundColor: "#d9e3ec", color: "black" }}>
                            <tr>
                                {columns.map((col) => (
                                    <th 
                                        key={col.key} 
                                        className="px-2 py-1.5 text-left whitespace-nowrap border border-gray-300 align-top"
                                    >
                                        <div 
                                            className="bg-slate-200 rounded px-1.5 py-0.5 border border-slate-300 shadow-sm cursor-pointer hover:bg-slate-300 transition-colors flex items-center justify-between gap-1 min-w-0"
                                            onClick={() => handleSort(col.key)}
                                        >
                                            <span className="truncate text-xs font-medium">{col.label}</span>
                                            {sortConfig.key === col.key ? (
                                                sortConfig.direction === 'asc' ? (
                                                    <ArrowUp className="w-3 h-3 flex-shrink-0" />
                                                ) : (
                                                    <ArrowDown className="w-3 h-3 flex-shrink-0" />
                                                )
                                            ) : (
                                                <ArrowUpDown className="w-3 h-3 opacity-40 flex-shrink-0" />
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
                                    const cellBgColor = isEven ? "bg-blue-50" : "bg-blue-25";
                                    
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
                                                    className="border-none px-1.5 py-0.5 whitespace-nowrap align-top"
                                                >
                                                    <div className={`${cellBgColor} rounded-lg px-0.5 py-0.5 border border-blue-200 shadow-sm hover:border-blue-400 transition-colors text-blue-700 min-h-[24px] flex items-center ${col.key === 'partitionNo' ? 'gap-1' : ''}`}>
                                                        {col.key === 'partitionNo' && <ExternalLink className="w-3 h-3 text-blue-600 flex-shrink-0" />}
                                                        <span className="truncate">{row[col.key as keyof typeof row]}</span>
                                                    </div>
                                                </td>
                                            ))}
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan={columns.length} className="px-4 py-8 text-center text-gray-600 bg-gray-50 border border-gray-300">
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

export default CommercialDetailsTable;