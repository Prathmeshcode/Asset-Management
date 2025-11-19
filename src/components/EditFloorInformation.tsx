import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface EditFloorInformationProps {
    open: boolean;
    editData: any;
    setEditData: (data: any) => void;
    editModal: any;
    setEditModal: (modal: any) => void;
    inputRefs: any;
    handleKeyDown: () => void;
    handleOpenSubmission: () => void;
    handleSave: () => void;
    handleClose: () => void;
}

const EditFloorInformation = ({
    open,
    editData,
    setEditData,
    handleOpenSubmission,
    handleSave,
    handleClose,
}: EditFloorInformationProps) => {
    if (!editData) return null;

    const handleChange = (field: string, value: string | number) => {
        setEditData({ ...editData, [field]: value });
    };

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>
                        {editData?.id ? "Edit Floor Information" : "Add New Floor"}
                    </DialogTitle>
                    <DialogDescription>
                        {editData?.id ? "Edit floor details and measurements" : "Add new floor information"}
                    </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 py-2">
                    {/* Floor */}
                    <div className="space-y-1">
                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded px-1.5 py-0.5">
                            <Label htmlFor="floor" className="text-indigo-900">Floor</Label>
                        </div>
                        <Select
                            value={editData.floor || ""}
                            onValueChange={(value) => handleChange("floor", value)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select floor" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Basement">Basement</SelectItem>
                                <SelectItem value="Ground Floor">Ground Floor</SelectItem>
                                <SelectItem value="First Floor">First Floor</SelectItem>
                                <SelectItem value="Second Floor">Second Floor</SelectItem>
                                <SelectItem value="Third Floor">Third Floor</SelectItem>
                                <SelectItem value="Fourth Floor">Fourth Floor</SelectItem>
                                <SelectItem value="Fifth Floor">Fifth Floor</SelectItem>
                                <SelectItem value="Sixth Floor">Sixth Floor</SelectItem>
                                <SelectItem value="Seventh Floor">Seventh Floor</SelectItem>
                                <SelectItem value="Eighth Floor">Eighth Floor</SelectItem>
                                <SelectItem value="Ninth Floor">Ninth Floor</SelectItem>
                                <SelectItem value="Tenth Floor">Tenth Floor</SelectItem>
                                <SelectItem value="Terrace">Terrace</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Con Year */}
                    <div className="space-y-1">
                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded px-1.5 py-0.5">
                            <Label htmlFor="constructionYear" className="text-indigo-900">Con Year</Label>
                        </div>
                        <Input
                            id="constructionYear"
                            type="number"
                            value={editData.constructionYear || ""}
                            onChange={(e) => handleChange("constructionYear", e.target.value)}
                            placeholder="e.g., 2012"
                        />
                    </div>

                    {/* Asst Year */}
                    <div className="space-y-1">
                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded px-1.5 py-0.5">
                            <Label htmlFor="assessmentYear" className="text-indigo-900">Asst Year</Label>
                        </div>
                        <Input
                            id="assessmentYear"
                            type="number"
                            value={editData.assessmentYear || ""}
                            onChange={(e) => handleChange("assessmentYear", e.target.value)}
                            placeholder="e.g., 2023"
                        />
                    </div>

                    {/* Con Type */}
                    <div className="space-y-1">
                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded px-1.5 py-0.5">
                            <Label htmlFor="constructionType" className="text-indigo-900">Con Type</Label>
                        </div>
                        <Select
                            value={editData.constructionType || ""}
                            onValueChange={(value) => handleChange("constructionType", value)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="RCC">RCC</SelectItem>
                                <SelectItem value="PCC">PCC</SelectItem>
                                <SelectItem value="Steel">Steel</SelectItem>
                                <SelectItem value="Wood">Wood</SelectItem>
                                <SelectItem value="Brick">Brick</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Use */}
                    <div className="space-y-1">
                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded px-1.5 py-0.5">
                            <Label htmlFor="natureTypeBuilding" className="text-indigo-900">Use</Label>
                        </div>
                        <Select
                            value={editData.natureTypeBuilding || ""}
                            onValueChange={(value) => handleChange("natureTypeBuilding", value)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select use" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Residential">Residential</SelectItem>
                                <SelectItem value="Commercial">Commercial</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Sub Type Of Use */}
                    <div className="space-y-1">
                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded px-1.5 py-0.5">
                            <Label htmlFor="subtype" className="text-indigo-900">Sub Type Of Use</Label>
                        </div>
                        <Select
                            value={editData.subtype || ""}
                            onValueChange={(value) => handleChange("subtype", value)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select sub type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Bungalow">Bungalow</SelectItem>
                                <SelectItem value="Duplex">Duplex</SelectItem>
                                <SelectItem value="Row House">Row House</SelectItem>
                                <SelectItem value="Apartment">Apartment</SelectItem>
                                <SelectItem value="Flat">Flat</SelectItem>
                                <SelectItem value="Penthouse">Penthouse</SelectItem>
                                <SelectItem value="Shop">Shop</SelectItem>
                                <SelectItem value="Office">Office</SelectItem>
                                <SelectItem value="Showroom">Showroom</SelectItem>
                                <SelectItem value="Warehouse">Warehouse</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Carpet Area Sq Ft */}
                    <div className="space-y-1">
                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded px-1.5 py-0.5">
                            <Label htmlFor="carpetAreaSqFt" className="text-indigo-900">Carpet Area (sq.ft)</Label>
                        </div>
                        <Input
                            id="carpetAreaSqFt"
                            value={editData.carpetAreaSqFt || ""}
                            onChange={(e) => handleChange("carpetAreaSqFt", e.target.value)}
                            placeholder="e.g., 121.37"
                        />
                    </div>

                    {/* Carpet Area Sq M */}
                    <div className="space-y-1">
                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded px-1.5 py-0.5">
                            <Label htmlFor="carpetAreaSqM" className="text-indigo-900">Carpet Area (sq.m)</Label>
                        </div>
                        <Input
                            id="carpetAreaSqM"
                            value={editData.carpetAreaSqM || ""}
                            onChange={(e) => handleChange("carpetAreaSqM", e.target.value)}
                            placeholder="e.g., 11.28"
                        />
                    </div>

                    {/* Built-up Area Sq Ft */}
                    <div className="space-y-1">
                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded px-1.5 py-0.5">
                            <Label htmlFor="builtUpAreaSqFt" className="text-indigo-900">Built-up Area (sq.ft)</Label>
                        </div>
                        <Input
                            id="builtUpAreaSqFt"
                            value={editData.builtUpAreaSqFt || ""}
                            onChange={(e) => handleChange("builtUpAreaSqFt", e.target.value)}
                            placeholder="e.g., 145.64"
                        />
                    </div>

                    {/* Built-up Area Sq M */}
                    <div className="space-y-1">
                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded px-1.5 py-0.5">
                            <Label htmlFor="builtUpAreaSqM" className="text-indigo-900">Built-up Area (sq.m)</Label>
                        </div>
                        <Input
                            id="builtUpAreaSqM"
                            value={editData.builtUpAreaSqM || ""}
                            onChange={(e) => handleChange("builtUpAreaSqM", e.target.value)}
                            placeholder="e.g., 13.53"
                        />
                    </div>

                    {/* SDRR Rate */}
                    <div className="space-y-1">
                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded px-1.5 py-0.5">
                            <Label htmlFor="sdrrRate" className="text-indigo-900">SDRR Rate</Label>
                        </div>
                        <Input
                            id="sdrrRate"
                            value={editData.sdrrRate || ""}
                            onChange={(e) => handleChange("sdrrRate", e.target.value)}
                            placeholder="e.g., 15.5"
                        />
                    </div>
                </div>

                <DialogFooter className="gap-2">
                    <Button variant="outline" onClick={handleClose}>
                        Cancel
                    </Button>
                    <Button variant="secondary" onClick={handleOpenSubmission}>
                        Open Room Submission
                    </Button>
                    <Button onClick={handleSave}>
                        Save Changes
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default EditFloorInformation;
