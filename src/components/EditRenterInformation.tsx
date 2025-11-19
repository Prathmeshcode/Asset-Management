import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Upload, X } from "lucide-react";

interface EditRenterInformationProps {
    open: boolean;
    editData: any;
    setEditData: (data: any) => void;
    handleSave: () => void;
    handleClose: () => void;
}

const EditRenterInformation = ({
    open,
    editData,
    setEditData,
    handleSave,
    handleClose,
}: EditRenterInformationProps) => {
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);

    if (!editData) return null;

    const handleChange = (field: string, value: string | number) => {
        setEditData({ ...editData, [field]: value });
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setUploadedFile(file);
            // In real implementation, you would upload to server and get URL
            handleChange("documentUrl", file.name);
        }
    };

    const removeFile = () => {
        setUploadedFile(null);
        handleChange("documentUrl", "");
    };

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>
                        {editData?.id ? "Edit Renter Information" : "Add New Renter"}
                    </DialogTitle>
                    <DialogDescription>
                        {editData?.id ? "Edit renter details and property information" : "Add new renter information"}
                    </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
                    {/* Renter Name */}
                    <div className="space-y-2">
                        <Label htmlFor="renterName">Renter Name</Label>
                        <Input
                            id="renterName"
                            type="text"
                            value={editData.renterName || ""}
                            onChange={(e) => handleChange("renterName", e.target.value)}
                            placeholder="Enter renter name"
                        />
                    </div>

                    {/* Agreement Date */}
                    <div className="space-y-2">
                        <Label htmlFor="agreementDate">Agreement Date</Label>
                        <Input
                            id="agreementDate"
                            type="date"
                            value={editData.agreementDate || ""}
                            onChange={(e) => handleChange("agreementDate", e.target.value)}
                        />
                    </div>

                    {/* Rent as per Survey */}
                    <div className="space-y-2">
                        <Label htmlFor="rentSurvey">Rent as per Survey</Label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                            <Input
                                id="rentSurvey"
                                type="number"
                                value={editData.rentSurvey || ""}
                                onChange={(e) => handleChange("rentSurvey", e.target.value)}
                                placeholder="e.g., 25000"
                                className="pl-7"
                            />
                        </div>
                    </div>

                    {/* Rent as per Agreement */}
                    <div className="space-y-2">
                        <Label htmlFor="rentAgreement">Rent as per Agreement</Label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                            <Input
                                id="rentAgreement"
                                type="number"
                                value={editData.rentAgreement || ""}
                                onChange={(e) => handleChange("rentAgreement", e.target.value)}
                                placeholder="e.g., 24000"
                                className="pl-7"
                            />
                        </div>
                    </div>

                    {/* Document Upload */}
                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="documentUpload">Attach Document</Label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-gray-400 transition-colors">
                            {editData.documentUrl || uploadedFile ? (
                                <div className="flex items-center justify-between bg-gray-50 rounded-md p-3">
                                    <div className="flex items-center gap-2">
                                        <Upload className="w-5 h-5 text-blue-600" />
                                        <span className="text-sm">
                                            {uploadedFile?.name || editData.documentUrl}
                                        </span>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={removeFile}
                                        className="h-8 w-8 p-0"
                                    >
                                        <X className="w-4 h-4" />
                                    </Button>
                                </div>
                            ) : (
                                <div className="text-center">
                                    <Upload className="w-10 h-10 mx-auto text-gray-400 mb-2" />
                                    <div className="text-sm text-gray-600 mb-2">
                                        Click to upload or drag and drop
                                    </div>
                                    <div className="text-xs text-gray-500">
                                        PDF, DOC, DOCX up to 10MB
                                    </div>
                                    <Input
                                        id="documentUpload"
                                        type="file"
                                        onChange={handleFileUpload}
                                        accept=".pdf,.doc,.docx"
                                        className="hidden"
                                    />
                                    <label htmlFor="documentUpload">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            className="mt-3"
                                            onClick={() => document.getElementById('documentUpload')?.click()}
                                        >
                                            Select File
                                        </Button>
                                    </label>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <DialogFooter className="gap-2">
                    <Button variant="outline" onClick={handleClose}>
                        Cancel
                    </Button>
                    <Button onClick={handleSave}>
                        Save Changes
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default EditRenterInformation;
