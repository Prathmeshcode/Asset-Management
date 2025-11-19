import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, ExternalLink } from 'lucide-react';

interface ResidentialDetailsTableProps {
    filterLimit?: number | null;
    searchTerm?: string;
    isExpanded?: boolean;
    onRowClick?: (propertyData: any, index: number) => void;
    viewType?: "rateable" | "capital" | "dualmethod";
}

const ResidentialDetailsTable = ({ filterLimit, searchTerm = '', isExpanded = true, onRowClick, viewType = "rateable" }: ResidentialDetailsTableProps) => {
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

    // Sample data for Residential Details
    const tableData = [
        {
            partitionNo: "RP001",
            oldPropertyNo: "OLD-A-101",
            wingName: "A",
            flatNo: "101",
            ownerName: "Rajesh Sharma",
            occupierName: "Rajesh Sharma",
            rent: "Self",
            description: "Residential Flat",
            type: "Residential",
            floor: "1",
            assessmentYear: "2023",
            surveyConstructionYear: "2015",
            constructionType: "RCC",
            bhk: "2BHK",
            toiletCount: "2",
            carpetArea: "850 / 789",
            builtupArea: "950 / 882",
            oldConstructionArea: "850",
            oldRV: "47000",
            newRV: "48750",
            oldTax: "9729",
            newTax: "10095",
            capitalValue: "2350000",
            totalTaxCV: "35250",
            mobileNo: "9876543210",
            emailId: "rajesh@gmail.com",
            ocDate: "15/03/2015"
        },
        {
            partitionNo: "RP002",
            oldPropertyNo: "OLD-A-102",
            wingName: "A",
            flatNo: "102",
            ownerName: "Priya Patel",
            occupierName: "Priya Patel",
            rent: "Self",
            description: "Residential Flat",
            type: "Residential",
            floor: "1",
            assessmentYear: "2023",
            surveyConstructionYear: "2015",
            constructionType: "RCC",
            bhk: "3BHK",
            toiletCount: "3",
            carpetArea: "1200 / 1115",
            builtupArea: "1350 / 1254",
            oldConstructionArea: "1200",
            oldRV: "66900",
            newRV: "69300",
            oldTax: "13851",
            newTax: "14366",
            capitalValue: "3350000",
            totalTaxCV: "50250",
            mobileNo: "9876543211",
            emailId: "priya@gmail.com",
            ocDate: "15/03/2015"
        },
        {
            partitionNo: "RP003",
            oldPropertyNo: "OLD-A-103",
            wingName: "A",
            flatNo: "103",
            ownerName: "Amit Desai",
            occupierName: "Tenant Name",
            rent: "8000",
            description: "Residential Flat",
            type: "Residential",
            floor: "1",
            assessmentYear: "2023",
            surveyConstructionYear: "2015",
            constructionType: "RCC",
            bhk: "1BHK",
            toiletCount: "1",
            carpetArea: "550 / 511",
            builtupArea: "625 / 581",
            oldConstructionArea: "550",
            oldRV: "30938",
            newRV: "32063",
            oldTax: "6404",
            newTax: "6643",
            capitalValue: "1550000",
            totalTaxCV: "23250",
            mobileNo: "9876543212",
            emailId: "amit@gmail.com",
            ocDate: "15/03/2015"
        },
        {
            partitionNo: "RP004",
            oldPropertyNo: "OLD-B-201",
            wingName: "B",
            flatNo: "201",
            ownerName: "Sunita Joshi",
            occupierName: "Sunita Joshi",
            rent: "Self",
            description: "Residential Flat",
            type: "Residential",
            floor: "2",
            assessmentYear: "2023",
            surveyConstructionYear: "2016",
            constructionType: "RCC",
            bhk: "2BHK",
            toiletCount: "2",
            carpetArea: "900 / 836",
            builtupArea: "1000 / 929",
            oldConstructionArea: "900",
            oldRV: "49725",
            newRV: "51500",
            oldTax: "10288",
            newTax: "10666",
            capitalValue: "2485000",
            totalTaxCV: "37275",
            mobileNo: "9876543213",
            emailId: "sunita@gmail.com",
            ocDate: "20/05/2016"
        },
        {
            partitionNo: "RP005",
            oldPropertyNo: "OLD-B-202",
            wingName: "B",
            flatNo: "202",
            ownerName: "Vikram Singh",
            occupierName: "Vikram Singh",
            rent: "Self",
            description: "Residential Flat",
            type: "Residential",
            floor: "2",
            assessmentYear: "2023",
            surveyConstructionYear: "2016",
            constructionType: "RCC",
            bhk: "3BHK",
            toiletCount: "3",
            carpetArea: "1250 / 1161",
            builtupArea: "1400 / 1301",
            oldConstructionArea: "1250",
            oldRV: "69575",
            newRV: "72100",
            oldTax: "14405",
            newTax: "14941",
            capitalValue: "3485000",
            totalTaxCV: "52275",
            mobileNo: "9876543214",
            emailId: "vikram@gmail.com",
            ocDate: "20/05/2016"
        },
        {
            partitionNo: "RP006",
            oldPropertyNo: "OLD-B-203",
            wingName: "B",
            flatNo: "203",
            ownerName: "Kavita Mehta",
            occupierName: "Renter Family",
            rent: "15000",
            description: "Residential Flat",
            type: "Residential",
            floor: "2",
            assessmentYear: "2023",
            surveyConstructionYear: "2016",
            constructionType: "RCC",
            bhk: "4BHK",
            toiletCount: "4",
            carpetArea: "1600 / 1487",
            builtupArea: "1800 / 1672",
            oldConstructionArea: "1600",
            oldRV: "89480",
            newRV: "92700",
            oldTax: "18519",
            newTax: "19209",
            capitalValue: "4485000",
            totalTaxCV: "67275",
            mobileNo: "9876543215",
            emailId: "kavita@gmail.com",
            ocDate: "20/05/2016"
        },
        {
            partitionNo: "RP007",
            oldPropertyNo: "OLD-C-301",
            wingName: "C",
            flatNo: "301",
            ownerName: "Anil Kumar",
            occupierName: "Anil Kumar",
            rent: "Self",
            description: "Residential Flat",
            type: "Residential",
            floor: "3",
            assessmentYear: "2023",
            surveyConstructionYear: "2017",
            constructionType: "RCC",
            bhk: "1BHK",
            toiletCount: "1",
            carpetArea: "600 / 557",
            builtupArea: "675 / 627",
            oldConstructionArea: "600",
            oldRV: "33550",
            newRV: "34763",
            oldTax: "6945",
            newTax: "7202",
            capitalValue: "1685000",
            totalTaxCV: "25275",
            mobileNo: "9876543216",
            emailId: "anil@gmail.com",
            ocDate: "10/08/2017"
        },
        {
            partitionNo: "RP008",
            oldPropertyNo: "OLD-C-302",
            wingName: "C",
            flatNo: "302",
            ownerName: "Meera Reddy",
            occupierName: "Meera Reddy",
            rent: "Self",
            description: "Residential Flat",
            type: "Residential",
            floor: "3",
            assessmentYear: "2023",
            surveyConstructionYear: "2017",
            constructionType: "RCC",
            bhk: "2BHK",
            toiletCount: "2",
            carpetArea: "875 / 813",
            builtupArea: "975 / 906",
            oldConstructionArea: "875",
            oldRV: "48463",
            newRV: "50213",
            oldTax: "10032",
            newTax: "10400",
            capitalValue: "2435000",
            totalTaxCV: "36525",
            mobileNo: "9876543217",
            emailId: "meera@gmail.com",
            ocDate: "10/08/2017"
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
        { label: "Flat No.", key: "flatNo" },
        { label: "Owner Name", key: "ownerName" },
        { label: "Occupier Name", key: "occupierName" },
        { label: "Rent", key: "rent" },
        { label: "Description", key: "description" },
        { label: "Type", key: "type" },
        { label: "Floor", key: "floor" },
        { label: "Assessment Year", key: "assessmentYear" },
        { label: "Survey Con Year", key: "surveyConstructionYear" },
        { label: "Con Type", key: "constructionType" },
        { label: "BHK", key: "bhk" },
        { label: "Toilet Count", key: "toiletCount" },
        { label: "Carpet A(sqFt/sqMtr)", key: "carpetArea" },
        { label: "Builtup A(sqFt/sqMtr)", key: "builtupArea" },
        { label: "Old Con Area", key: "oldConstructionArea" },
        { label: "Old RV", key: "oldRV" },
        { label: "Old Tax", key: "oldTax" },
        { label: "New RV", key: "newRV" },
        { label: "New Tax(RV)", key: "newTax" },
        { label: "Capital value", key: "capitalValue" },
        { label: "Total Tax(CV)", key: "totalTaxCV" },
        { label: "Mobile No", key: "mobileNo" },
        { label: "Email ID", key: "emailId" },
        { label: "OC Date", key: "ocDate" },
    ];

    const getRateableCapitalColumns = () => [
        { label: "Partition No.", key: "partitionNo" },
        { label: "Old Property No.", key: "oldPropertyNo" },
        { label: "Wing", key: "wingName" },
        { label: "Flat No.", key: "flatNo" },
        { label: "Owner Name", key: "ownerName" },
        { label: "Occupier Name", key: "occupierName" },
        { label: "Rent", key: "rent" },
        { label: "Description", key: "description" },
        { label: "Type", key: "type" },
        { label: "Floor", key: "floor" },
        { label: "Assessment Year", key: "assessmentYear" },
        { label: "Survey Con Year", key: "surveyConstructionYear" },
        { label: "Con Type", key: "constructionType" },
        { label: "BHK", key: "bhk" },
        { label: "Toilet Count", key: "toiletCount" },
        { label: "Carpet A(sqFt/sqMtr)", key: "carpetArea" },
        { label: "Builtup A(sqFt/sqMtr)", key: "builtupArea" },
        { label: "Old Con Area", key: "oldConstructionArea" },
        { label: "Old RV (CV)", key: "oldRV" },
        { label: "New RV (CV)", key: "newRV" },
        { label: "Old Tax", key: "oldTax" },
        { label: "New Tax", key: "newTax" },
        { label: "Mobile No", key: "mobileNo" },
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
                                    const cellBgColor = isEven ? "bg-green-50" : "bg-green-25";
                                    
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
                                                    className="border-none px-2 py-0.5 whitespace-nowrap align-top"
                                                >
                                                    <div className={`${cellBgColor} rounded-lg px-3 py-1 border border-green-200 shadow-sm hover:border-green-400 transition-colors text-green-700 min-h-[24px] flex items-center ${col.key === 'partitionNo' ? 'gap-1' : ''}`}>
                                                        {col.key === 'partitionNo' && <ExternalLink className="w-3 h-3 text-green-600 flex-shrink-0" />}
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

export default ResidentialDetailsTable;