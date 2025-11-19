import React, { useState, useRef } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "./ui/dialog";
import { Calculator, Layers } from "lucide-react";

interface RoomSubmissionFormProps {
    onClose: () => void;
}

export default function RoomSubmissionForm({ onClose }: RoomSubmissionFormProps) {
    const [entries, setEntries] = useState([
        { id: "1", roomNo: "2", length: 2, width: 5, area: 10, roomCount: 1, isMinus: false, isOuter: false, total: 10, remark: "" },
        { id: "2", roomNo: "3", length: 3, width: 5, area: 15, roomCount: 1, isMinus: false, isOuter: false, total: 15, remark: "" },
        { id: "3", roomNo: "4", length: 6, width: 4, area: 24, roomCount: 1, isMinus: false, isOuter: false, total: 24, remark: "" },
        { id: "4", roomNo: "5", length: 2, width: 1, area: 2, roomCount: 1, isMinus: false, isOuter: false, total: 2, remark: "" },
        { id: "5", roomNo: "6", length: 6, width: 3, area: 18, roomCount: 1, isMinus: false, isOuter: false, total: 18, remark: "" },
    ]);

    const [formData, setFormData] = useState({
        roomNo: "100",
        length: "",
        width: "",
        roomCount: "1",
        isMinus: "No",
        isOuter: "No",
        remark: "-Select-",
    });

    const [showOffsetPopup, setShowOffsetPopup] = useState(false);
    const [offsetData, setOffsetData] = useState({ length: "", width: "", area: "" });
    const [offsetEntries, setOffsetEntries] = useState<Array<{ length: string; width: string; area: string }>>([]);

    // Refs for navigation
    const roomNoRef = useRef<HTMLInputElement>(null);
    const lengthRef = useRef<HTMLInputElement>(null);
    const widthRef = useRef<HTMLInputElement>(null);
    const areaRef = useRef<HTMLInputElement>(null);
    const roomCountRef = useRef<HTMLInputElement>(null);
    const isMinusRef = useRef<HTMLButtonElement>(null);
    const isOuterRef = useRef<HTMLButtonElement>(null);
    const totalRef = useRef<HTMLInputElement>(null);
    const remarkRef = useRef<HTMLButtonElement>(null);

    const fieldRefs = [
        roomNoRef,
        lengthRef,
        widthRef,
        areaRef,
        roomCountRef,
        isMinusRef,
        isOuterRef,
        totalRef,
        remarkRef,
    ];

    const calculateArea = (length: number, width: number, roomCount: number) => length * width * roomCount;

    const handleInputChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (field === "isMinus" && value === "Yes") {
            setShowOffsetPopup(true);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent, currentIndex: number) => {
        if (e.key === "Enter") {
            e.preventDefault();
            if (currentIndex === fieldRefs.length - 1) {
                handleAdd();
            } else if (fieldRefs[currentIndex + 1]?.current) {
                fieldRefs[currentIndex + 1].current?.focus();
            }
        } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            if (currentIndex > 0 && fieldRefs[currentIndex - 1]?.current) {
                fieldRefs[currentIndex - 1].current?.focus();
            }
        }
    };

    // Offset handling
    const handleOffsetInputChange = (field: string, value: string) => {
        setOffsetData((prev) => {
            const updated = { ...prev, [field]: value };
            if (field === "length" || field === "width") {
                const length = parseFloat(field === "length" ? value : updated.length);
                const width = parseFloat(field === "width" ? value : updated.width);
                if (!isNaN(length) && !isNaN(width)) {
                    updated.area = (length * width).toString();
                }
            }
            return updated;
        });
    };

    const handleOffsetAdd = () => {
        if (!offsetData.length || !offsetData.width) return;
        setOffsetEntries((prev) => [...prev, offsetData]);
        setOffsetData({ length: "", width: "", area: "" });
    };

    const handleOffsetOK = () => {
        console.log("Offset entries saved:", offsetEntries);
        setShowOffsetPopup(false);
    };

    const handleOffsetClose = () => {
        setOffsetData({ length: "", width: "", area: "" });
        setOffsetEntries([]);
        setShowOffsetPopup(false);
        setFormData((prev) => ({ ...prev, isMinus: "No" }));
    };

    const handleAdd = () => {
        const length = parseFloat(formData.length);
        const width = parseFloat(formData.width);
        const roomCount = parseInt(formData.roomCount);

        if (isNaN(length) || isNaN(width) || isNaN(roomCount)) {
            alert("Please enter valid numeric values for length, width, and room count");
            return;
        }

        const area = calculateArea(length, width, roomCount);
        const isMinus = formData.isMinus === "Yes";
        const total = isMinus ? -area : area;

        const newEntry = {
            id: Date.now().toString(),
            roomNo: formData.roomNo,
            length,
            width,
            area,
            roomCount,
            isMinus,
            isOuter: formData.isOuter === "Yes",
            total,
            remark: formData.remark === "-Select-" ? "" : formData.remark,
        };

        setEntries((prev) => [...prev, newEntry]);
        setFormData({
            roomNo: (parseInt(formData.roomNo) + 1).toString(),
            length: "",
            width: "",
            roomCount: "1",
            isMinus: "No",
            isOuter: "No",
            remark: "-Select-",
        });
    };

    const handleClear = () => setEntries([]);
    const handleShow = () => console.log("Show entries:", entries);

    return (
        <div className="w-full">
            {/* Sticky Header with Icon */}
            <div className="sticky top-0 z-50 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 shadow-lg w-full flex justify-center items-center gap-2">
                <Layers size={24} />
                <h1 className="text-xl">ROOM WISE SUBMISSION IN SQUARE METER</h1>
            </div>

            {/* Input Form Section */}
            <div className="sticky top-14 z-40 bg-white shadow-md border-t border-gray-200 w-full mb-3">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="bg-gradient-to-r from-blue-50 to-indigo-50">
                                <th className="px-2 py-2 text-center text-xs border border-gray-200">Room No</th>
                                <th className="px-2 py-2 text-center text-xs border border-gray-200">Length</th>
                                <th className="px-2 py-2 text-center text-xs border border-gray-200">Width</th>
                                <th className="px-2 py-2 text-center text-xs border border-gray-200">Area</th>
                                <th className="px-2 py-2 text-center text-xs border border-gray-200">RoomCount</th>
                                <th className="px-2 py-2 text-center text-xs border border-gray-200">Offset</th>
                                <th className="px-2 py-2 text-center text-xs border border-gray-200">Outer</th>
                                <th className="px-2 py-2 text-center text-xs border border-gray-200">Total</th>
                                <th className="px-2 py-2 text-center text-xs border border-gray-200">Remark</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="bg-white">
                                <td className="px-2 py-2 border border-gray-200">
                                    <Input
                                        ref={roomNoRef}
                                        value={formData.roomNo}
                                        onChange={(e) => handleInputChange("roomNo", e.target.value)}
                                        onKeyDown={(e) => handleKeyDown(e, 0)}
                                        className="h-8 text-sm"
                                    />
                                </td>
                                <td className="px-2 py-2 border border-gray-200">
                                    <Input
                                        ref={lengthRef}
                                        type="number"
                                        value={formData.length}
                                        onChange={(e) => handleInputChange("length", e.target.value)}
                                        onKeyDown={(e) => handleKeyDown(e, 1)}
                                        placeholder="0"
                                        className="h-8 text-sm"
                                    />
                                </td>
                                <td className="px-2 py-2 border border-gray-200">
                                    <Input
                                        ref={widthRef}
                                        type="number"
                                        value={formData.width}
                                        onChange={(e) => handleInputChange("width", e.target.value)}
                                        onKeyDown={(e) => handleKeyDown(e, 2)}
                                        placeholder="0"
                                        className="h-8 text-sm"
                                    />
                                </td>
                                <td className="px-2 py-2 border border-gray-200">
                                    <Input
                                        ref={areaRef}
                                        type="number"
                                        value={
                                            formData.length && formData.width
                                                ? (parseFloat(formData.length) * parseFloat(formData.width) || 0).toString()
                                                : ""
                                        }
                                        onKeyDown={(e) => handleKeyDown(e, 3)}
                                        readOnly
                                        className="h-8 text-sm bg-gray-50"
                                    />
                                </td>
                                <td className="px-2 py-2 border border-gray-200">
                                    <Input
                                        ref={roomCountRef}
                                        type="number"
                                        value={formData.roomCount}
                                        onChange={(e) => handleInputChange("roomCount", e.target.value)}
                                        onKeyDown={(e) => handleKeyDown(e, 4)}
                                        className="h-8 text-sm"
                                    />
                                </td>
                                <td className="px-2 py-2 border border-gray-200">
                                    <Select
                                        value={formData.isMinus}
                                        onValueChange={(value) => handleInputChange("isMinus", value)}
                                    >
                                        <SelectTrigger ref={isMinusRef} className="h-8 text-sm" onKeyDown={(e) => handleKeyDown(e, 5)}>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="No">No</SelectItem>
                                            <SelectItem value="Yes">Yes</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </td>
                                <td className="px-2 py-2 border border-gray-200">
                                    <Select
                                        value={formData.isOuter}
                                        onValueChange={(value) => handleInputChange("isOuter", value)}
                                    >
                                        <SelectTrigger ref={isOuterRef} className="h-8 text-sm" onKeyDown={(e) => handleKeyDown(e, 6)}>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="No">No</SelectItem>
                                            <SelectItem value="Yes">Yes</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </td>
                                <td className="px-2 py-2 border border-gray-200">
                                    <Input
                                        ref={totalRef}
                                        value={
                                            formData.length && formData.width && formData.roomCount
                                                ? (
                                                    calculateArea(
                                                        parseFloat(formData.length) || 0,
                                                        parseFloat(formData.width) || 0,
                                                        parseInt(formData.roomCount) || 1
                                                    ) * (formData.isMinus === "Yes" ? -1 : 1)
                                                ).toString()
                                                : ""
                                        }
                                        onKeyDown={(e) => handleKeyDown(e, 7)}
                                        readOnly
                                        className="h-8 text-sm bg-gray-50"
                                    />
                                </td>
                                <td className="px-2 py-2 border border-gray-200">
                                    <Select
                                        value={formData.remark}
                                        onValueChange={(value) => handleInputChange("remark", value)}
                                    >
                                        <SelectTrigger ref={remarkRef} className="h-8 text-sm" onKeyDown={(e) => handleKeyDown(e, 8)}>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="-Select-">-Select-</SelectItem>
                                            <SelectItem value="Living Room">Living Room</SelectItem>
                                            <SelectItem value="Bedroom">Bedroom</SelectItem>
                                            <SelectItem value="Kitchen">Kitchen</SelectItem>
                                            <SelectItem value="Bathroom">Bathroom</SelectItem>
                                            <SelectItem value="Office">Office</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Buttons */}
            <div className="p-3 bg-white border-t border-gray-200 shadow-md w-full">
                <div className="flex gap-3 mb-3">
                    <Button 
                        onClick={handleAdd}
                        className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    >
                        Add Room
                    </Button>
                    <Button 
                        variant="outline" 
                        onClick={handleClear}
                        className="border-red-300 text-red-600 hover:bg-red-50"
                    >
                        Clear All
                    </Button>
                    <Button 
                        variant="outline" 
                        onClick={handleShow}
                        className="border-blue-300 text-blue-600 hover:bg-blue-50"
                    >
                        Show Data
                    </Button>
                </div>

                {/* Data Table */}
                <div className="border border-gray-200 shadow-md w-full mb-3 rounded-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                                    <th className="px-3 py-2 text-center text-xs border-r border-indigo-500">RoomNo</th>
                                    <th className="px-3 py-2 text-center text-xs border-r border-indigo-500">Length</th>
                                    <th className="px-3 py-2 text-center text-xs border-r border-indigo-500">Width</th>
                                    <th className="px-3 py-2 text-center text-xs border-r border-indigo-500">Area</th>
                                    <th className="px-3 py-2 text-center text-xs border-r border-indigo-500">RoomCount</th>
                                    <th className="px-3 py-2 text-center text-xs border-r border-indigo-500">Offset</th>
                                    <th className="px-3 py-2 text-center text-xs border-r border-indigo-500">Outer</th>
                                    <th className="px-3 py-2 text-center text-xs border-r border-indigo-500">Total</th>
                                    <th className="px-3 py-2 text-center text-xs">Remark</th>
                                </tr>
                            </thead>
                            <tbody>
                                {entries.map((entry, index) => (
                                    <tr
                                        key={entry.id}
                                        className={index % 2 === 0 ? "bg-blue-50" : "bg-white"}
                                    >
                                        <td className="px-3 py-1.5 text-center border border-gray-200">{entry.roomNo}</td>
                                        <td className="px-3 py-1.5 text-center border border-gray-200">{entry.length}</td>
                                        <td className="px-3 py-1.5 text-center border border-gray-200">{entry.width}</td>
                                        <td className="px-3 py-1.5 text-center border border-gray-200">{entry.area}</td>
                                        <td className="px-3 py-1.5 text-center border border-gray-200">{entry.roomCount}</td>
                                        <td className="px-3 py-1.5 text-center border border-gray-200">{entry.isMinus ? "Yes" : "No"}</td>
                                        <td className="px-3 py-1.5 text-center border border-gray-200">{entry.isOuter ? "Yes" : "No"}</td>
                                        <td className="px-3 py-1.5 text-center border border-gray-200">{entry.total}</td>
                                        <td className="px-3 py-1.5 text-center border border-gray-200">{entry.remark}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Close Button */}
                <div className="flex justify-center mt-4">
                    <Button variant="outline" onClick={onClose}>
                        Close
                    </Button>
                </div>
            </div>

            {/* Offset Dialog */}
            <Dialog open={showOffsetPopup} onOpenChange={setShowOffsetPopup}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 text-indigo-700">
                            <Calculator size={20} />
                            Offset Configuration
                        </DialogTitle>
                        <DialogDescription>
                            Configure room dimensions and offset calculations for accurate area measurements.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                        <div className="flex gap-2 items-end">
                            <div className="flex-1 space-y-1">
                                <label className="text-xs text-gray-600">Length</label>
                                <Input
                                    type="number"
                                    value={offsetData.length}
                                    onChange={(e) => handleOffsetInputChange("length", e.target.value)}
                                    className="h-9"
                                />
                            </div>
                            <div className="flex-1 space-y-1">
                                <label className="text-xs text-gray-600">Width</label>
                                <Input
                                    type="number"
                                    value={offsetData.width}
                                    onChange={(e) => handleOffsetInputChange("width", e.target.value)}
                                    className="h-9"
                                />
                            </div>
                            <div className="flex-1 space-y-1">
                                <label className="text-xs text-gray-600">Area</label>
                                <Input
                                    type="number"
                                    value={offsetData.area}
                                    readOnly
                                    className="h-9 bg-gray-50"
                                />
                            </div>
                            <Button
                                onClick={handleOffsetAdd}
                                className="h-9 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                            >
                                Add
                            </Button>
                        </div>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 min-h-[120px] bg-gray-50 flex items-center justify-center">
                            {offsetEntries.length === 0 ? (
                                <p className="text-sm text-gray-500">Offset entries will appear here</p>
                            ) : (
                                <div className="w-full space-y-1">
                                    {offsetEntries.map((entry, i) => (
                                        <p key={i} className="text-sm text-gray-700">
                                            {`Length: ${entry.length}, Width: ${entry.width}, Area: ${entry.area}`}
                                        </p>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                    <DialogFooter>
                        <Button
                            onClick={handleOffsetOK}
                            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                        >
                            OK
                        </Button>
                        <Button variant="outline" onClick={handleOffsetClose}>
                            Close
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
